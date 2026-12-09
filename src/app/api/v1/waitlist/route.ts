import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";
import { getDb } from "@/server/db";
import { waitlistEntries } from "@/server/db/schema";
import {
  WaitlistStep1Schema,
  WaitlistStep2Schema,
  type WaitlistStep1Response,
} from "@/lib/schemas/waitlist";
import { createEntryToken, verifyEntryToken } from "@/server/security/entry-token";
import { verifyTurnstileToken } from "@/server/security/turnstile";
import { checkWaitlistRateLimit } from "@/server/security/rate-limit";
import { sendWaitlistConfirmationEmail } from "@/server/email/waitlist-confirmation";

// Dev-only fallback store when DATABASE_URL is not configured locally
const devWaitlistStore = new Map<
  string,
  {
    id: string;
    email: string;
    referralCode: string;
    contextLens: string | null;
    countryCode: string | null;
    accountType: string | null;
    intendedSignal: string | null;
  }
>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "127.0.0.1";
  }
  return req.headers.get("x-real-ip") ?? "127.0.0.1";
}

function logWaitlistEvent(meta: {
  requestId: string;
  method: "POST" | "PATCH";
  status: number;
  isDuplicate?: boolean;
  countryHeader: string | null;
  latencyMs: number;
}) {
  // Zero-PII structured log: never log email, intendedSignal, or tokens
  console.info(JSON.stringify({ event: "waitlist_api", ...meta }));
}

export async function POST(req: NextRequest) {
  const start = Date.now();
  const requestId = nanoid(10);
  const clientIp = getClientIp(req);
  const countryHeader = req.headers.get("x-vercel-ip-country");

  const rateLimit = await checkWaitlistRateLimit(clientIp);
  if (!rateLimit.allowed) {
    logWaitlistEvent({
      requestId,
      method: "POST",
      status: 429,
      countryHeader,
      latencyMs: Date.now() - start,
    });
    return NextResponse.json(
      {
        error:
          "Too many requests from this network. Please try again in a few minutes.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = WaitlistStep1Schema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid email address and confirm you are 18 or older." },
      { status: 400 }
    );
  }

  const { email, turnstileToken, referredByCode, utm } = parsed.data;

  const turnstileOk = await verifyTurnstileToken(turnstileToken, clientIp);
  if (!turnstileOk) {
    logWaitlistEvent({
      requestId,
      method: "POST",
      status: 403,
      countryHeader,
      latencyMs: Date.now() - start,
    });
    return NextResponse.json(
      { error: "Bot verification failed. Please retry." },
      { status: 403 }
    );
  }

  if (!process.env.DATABASE_URL) {
    if (process.env.NODE_ENV === "production") {
      console.error(
        JSON.stringify({
          event: "waitlist_config_error",
          requestId,
          method: "POST",
          message: "DATABASE_URL is not configured in production.",
        })
      );
      return NextResponse.json(
        { error: "Service temporarily unavailable." },
        { status: 503 }
      );
    }

    const existing = devWaitlistStore.get(email);
    if (existing) {
      const payload: WaitlistStep1Response = {
        status: "registered",
        alreadyRegistered: true,
        entryToken: createEntryToken(existing.id, "enrich"),
        referralCode: existing.referralCode,
        preferences: {
          contextLens:
            (existing.contextLens as WaitlistStep1Response["preferences"] extends infer P
              ? P extends { contextLens: infer L }
                ? L
                : never
              : never) ?? null,
          countryCode:
            (existing.countryCode as NonNullable<
              WaitlistStep1Response["preferences"]
            >["countryCode"]) ?? null,
          accountType:
            (existing.accountType as NonNullable<
              WaitlistStep1Response["preferences"]
            >["accountType"]) ?? "individual",
          intendedSignal: existing.intendedSignal ?? null,
        },
      };
      logWaitlistEvent({
        requestId,
        method: "POST",
        status: 200,
        isDuplicate: true,
        countryHeader,
        latencyMs: Date.now() - start,
      });
      return NextResponse.json(payload, { status: 200 });
    }

    const id = crypto.randomUUID();
    const referralCode = nanoid(8);
    devWaitlistStore.set(email, {
      id,
      email,
      referralCode,
      contextLens: null,
      countryCode: null,
      accountType: "individual",
      intendedSignal: null,
    });

    const payload: WaitlistStep1Response = {
      status: "registered",
      alreadyRegistered: false,
      entryToken: createEntryToken(id, "enrich"),
      referralCode,
    };
    logWaitlistEvent({
      requestId,
      method: "POST",
      status: 201,
      isDuplicate: false,
      countryHeader,
      latencyMs: Date.now() - start,
    });
    return NextResponse.json(payload, { status: 201 });
  }

  try {
    const db = getDb();
    const existingRows = await db
      .select({
        id: waitlistEntries.id,
        referralCode: waitlistEntries.referralCode,
        contextLens: waitlistEntries.contextLens,
        countryCode: waitlistEntries.countryCode,
        accountType: waitlistEntries.accountType,
        intendedSignal: waitlistEntries.intendedSignal,
      })
      .from(waitlistEntries)
      .where(eq(waitlistEntries.email, email))
      .limit(1);

    const existing = existingRows[0];
    if (existing) {
      const payload: WaitlistStep1Response = {
        status: "registered",
        alreadyRegistered: true,
        entryToken: createEntryToken(existing.id, "enrich"),
        referralCode: existing.referralCode,
        preferences: {
          contextLens:
            (existing.contextLens as NonNullable<
              WaitlistStep1Response["preferences"]
            >["contextLens"]) ?? null,
          countryCode:
            (existing.countryCode as NonNullable<
              WaitlistStep1Response["preferences"]
            >["countryCode"]) ?? null,
          accountType:
            (existing.accountType as NonNullable<
              WaitlistStep1Response["preferences"]
            >["accountType"]) ?? "individual",
          intendedSignal: existing.intendedSignal ?? null,
        },
      };
      logWaitlistEvent({
        requestId,
        method: "POST",
        status: 200,
        isDuplicate: true,
        countryHeader,
        latencyMs: Date.now() - start,
      });
      return NextResponse.json(payload, { status: 200 });
    }

    const referralCode = nanoid(8);
    const inserted = await db
      .insert(waitlistEntries)
      .values({
        email,
        age18AffirmedAt: new Date(),
        consentVersion: "waitlist-v1.0",
        referralCode,
        referredByCode: referredByCode || null,
        utmSource: utm?.source || null,
        utmMedium: utm?.medium || null,
        utmCampaign: utm?.campaign || null,
        status: "pending",
      })
      .returning({
        id: waitlistEntries.id,
        referralCode: waitlistEntries.referralCode,
      });

    const created = inserted[0];
    if (!created) {
      throw new Error("Failed to insert waitlist entry.");
    }

    // Fire-and-forget confirmation email; never fail registration on email transport hiccup
    const unsubToken = createEntryToken(created.id, "unsubscribe");
    void sendWaitlistConfirmationEmail({
      to: email,
      referralCode: created.referralCode,
      unsubscribeToken: unsubToken,
    }).catch(() => undefined);

    const payload: WaitlistStep1Response = {
      status: "registered",
      alreadyRegistered: false,
      entryToken: createEntryToken(created.id, "enrich"),
      referralCode: created.referralCode,
    };

    logWaitlistEvent({
      requestId,
      method: "POST",
      status: 201,
      isDuplicate: false,
      countryHeader,
      latencyMs: Date.now() - start,
    });
    return NextResponse.json(payload, { status: 201 });
  } catch {
    logWaitlistEvent({
      requestId,
      method: "POST",
      status: 500,
      countryHeader,
      latencyMs: Date.now() - start,
    });
    return NextResponse.json(
      { error: "Unable to process registration right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const start = Date.now();
  const requestId = nanoid(10);
  const countryHeader = req.headers.get("x-vercel-ip-country");

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = WaitlistStep2Schema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid preference payload." },
      { status: 400 }
    );
  }

  const { entryToken, contextLens, countryCode, accountType, intendedSignal } =
    parsed.data;

  const entryId = verifyEntryToken(entryToken, "enrich");
  if (!entryId) {
    return NextResponse.json(
      { error: "Session token expired. Please re-enter your email." },
      { status: 401 }
    );
  }

  if (!process.env.DATABASE_URL) {
    if (process.env.NODE_ENV === "production") {
      console.error(
        JSON.stringify({
          event: "waitlist_config_error",
          requestId,
          method: "PATCH",
          message: "DATABASE_URL is not configured in production.",
        })
      );
      return NextResponse.json(
        { error: "Service temporarily unavailable." },
        { status: 503 }
      );
    }

    for (const entry of devWaitlistStore.values()) {
      if (entry.id === entryId) {
        if (contextLens !== undefined) entry.contextLens = contextLens;
        if (countryCode !== undefined) entry.countryCode = countryCode;
        if (accountType !== undefined) entry.accountType = accountType;
        if (intendedSignal !== undefined) entry.intendedSignal = intendedSignal;
        logWaitlistEvent({
          requestId,
          method: "PATCH",
          status: 200,
          countryHeader,
          latencyMs: Date.now() - start,
        });
        return NextResponse.json({ status: "updated" }, { status: 200 });
      }
    }
    return NextResponse.json({ error: "Entry not found." }, { status: 404 });
  }

  try {
    const db = getDb();
    await db
      .update(waitlistEntries)
      .set({
        ...(contextLens !== undefined ? { contextLens } : {}),
        ...(countryCode !== undefined ? { countryCode } : {}),
        ...(accountType !== undefined ? { accountType } : {}),
        ...(intendedSignal !== undefined ? { intendedSignal } : {}),
        updatedAt: new Date(),
      })
      .where(eq(waitlistEntries.id, entryId));

    logWaitlistEvent({
      requestId,
      method: "PATCH",
      status: 200,
      countryHeader,
      latencyMs: Date.now() - start,
    });
    return NextResponse.json({ status: "updated" }, { status: 200 });
  } catch {
    logWaitlistEvent({
      requestId,
      method: "PATCH",
      status: 500,
      countryHeader,
      latencyMs: Date.now() - start,
    });
    return NextResponse.json(
      { error: "Could not save preferences. Please retry." },
      { status: 500 }
    );
  }
}
