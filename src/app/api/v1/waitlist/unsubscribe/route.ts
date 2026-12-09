import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/server/db";
import { waitlistEntries } from "@/server/db/schema";
import { verifyEntryToken } from "@/server/security/entry-token";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json({ error: "Missing token." }, { status: 400 });
  }

  const entryId = verifyEntryToken(token, "unsubscribe");
  if (!entryId) {
    return NextResponse.json(
      { error: "Invalid or expired unsubscribe link." },
      { status: 400 }
    );
  }

  if (!process.env.DATABASE_URL) {
    if (process.env.NODE_ENV === "production") {
      console.error(
        JSON.stringify({
          event: "unsubscribe_config_error",
          message: "DATABASE_URL is not configured in production.",
        })
      );
      return NextResponse.json(
        { error: "Service temporarily unavailable." },
        { status: 503 }
      );
    }
  } else {
    const db = getDb();
    await db.delete(waitlistEntries).where(eq(waitlistEntries.id, entryId));
  }

  return new NextResponse(
    `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Unsubscribed — Optic</title>
    <style>
      body{background:#0E0E0F;color:#F7F6F2;font-family:Inter,Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;}
      .card{max-width:460px;background:#151517;border:1px solid rgba(231,230,225,0.12);border-radius:14px;padding:32px;}
      .meta{font-family:monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6F8F7F;margin:0 0 12px;}
      h1{font-size:22px;font-weight:500;margin:0 0 12px;}
      p{font-size:14px;color:rgba(247,246,242,0.72);line-height:1.6;margin:0;}
    </style>
  </head>
  <body>
    <div class="card">
      <p class="meta">[ DATA REMOVED · WAITLIST ]</p>
      <h1>Your email has been removed.</h1>
      <p>You will not receive further early-access updates from Optic, and your waitlist record has been deleted.</p>
    </div>
  </body>
</html>`,
    {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    }
  );
}
