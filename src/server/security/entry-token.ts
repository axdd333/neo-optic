import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes for Step-2 enrichment
const UNSUB_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days for unsubscribe link

function getSecret(): string {
  const secret = process.env.WAITLIST_TOKEN_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "WAITLIST_TOKEN_SECRET must be configured in production (min 16 chars)."
    );
  }
  return "optic-dev-waitlist-secret-change-in-prod";
}

function signPayload(payloadB64: string): string {
  return createHmac("sha256", getSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createEntryToken(
  entryId: string,
  purpose: "enrich" | "unsubscribe" = "enrich"
): string {
  const exp = Date.now() + (purpose === "unsubscribe" ? UNSUB_TTL_MS : TOKEN_TTL_MS);
  const payloadB64 = Buffer.from(
    JSON.stringify({ id: entryId, p: purpose, exp }),
    "utf8"
  ).toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyEntryToken(
  token: string,
  expectedPurpose: "enrich" | "unsubscribe" = "enrich"
): string | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { id?: string; p?: string; exp?: number };

    if (!parsed.id || parsed.p !== expectedPurpose || !parsed.exp) {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    return parsed.id;
  } catch {
    return null;
  }
}
