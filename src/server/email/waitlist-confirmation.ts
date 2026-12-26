import "server-only";
import { Resend } from "resend";

interface ConfirmationEmailInput {
  to: string;
  referralCode: string;
  unsubscribeToken: string;
}

export async function sendWaitlistConfirmationEmail({
  to,
  referralCode,
  unsubscribeToken,
}: ConfirmationEmailInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Graceful no-op in local development when RESEND_API_KEY is unset
    return;
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tryoptic.cc";
  const from = process.env.RESEND_FROM_EMAIL ?? "Optic <hello@tryoptic.cc>";
  const inviteUrl = `${baseUrl}/?ref=${encodeURIComponent(referralCode)}`;
  const unsubscribeUrl = `${baseUrl}/api/v1/waitlist/unsubscribe?token=${encodeURIComponent(unsubscribeToken)}`;

  const resend = new Resend(apiKey);

  await resend.emails.send({
    from,
    to,
    subject: "You're on the Optic early access list",
    text: [
      "OPTIC — PERSONAL INFERENCE INTELLIGENCE",
      "",
      "You are registered for the Optic early access cohort.",
      "",
      "What happens next:",
      "- We send staged invites by context lens (Career, Founder, Visa, Shadow).",
      "- Optic will never ask for your social media passwords or session cookies.",
      "- Your raw social files stay on your device; only the cleaned excerpts you approve are checked.",
      "",
      `Share your private invite link: ${inviteUrl}`,
      "",
      `Unsubscribe or delete your email: ${unsubscribeUrl}`,
    ].join("\n"),
    html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <style>
      @media (prefers-color-scheme: light) {
        .optic-mail-bg { background:#F7F6F2 !important; color:#171719 !important; }
        .optic-mail-card { background:#FFFFFF !important; border-color:rgba(23,23,25,0.12) !important; color:#171719 !important; }
        .optic-mail-title { color:#171719 !important; }
        .optic-mail-body { color:#4A4A48 !important; }
        .optic-mail-box { background:#F2F1EC !important; border-color:rgba(23,23,25,0.1) !important; }
        .optic-mail-muted { color:#62625F !important; }
      }
    </style>
  </head>
  <body class="optic-mail-bg" style="margin:0;padding:32px 16px;background:#0E0E0F;color:#F7F6F2;font-family:Inter,Arial,sans-serif;line-height:1.6;">
    <div class="optic-mail-card" style="max-width:560px;margin:0 auto;border:1px solid rgba(231,230,225,0.14);border-radius:14px;padding:32px;background:#151517;">
      <p style="font-family:monospace;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#6F8F7F;margin:0 0 12px;">
        [ REGISTERED · EARLY ACCESS COHORT ]
      </p>
      <h1 class="optic-mail-title" style="font-size:24px;font-weight:500;margin:0 0 16px;color:#F7F6F2;">
        You're on the Optic early access list.
      </h1>
      <p class="optic-mail-body" style="font-size:15px;color:#C7C7C2;margin:0 0 20px;">
        We send staged cohort invites by lens (Career, Founder, Visa, and Digital Shadow).
        Your raw social files stay on your device; only the cleaned excerpts you approve are checked.
        Optic will never ask for your social media passwords.
      </p>
      <div class="optic-mail-box" style="border:1px solid rgba(231,230,225,0.1);border-radius:10px;padding:16px;background:#0E0E0F;margin:0 0 24px;">
        <p class="optic-mail-muted" style="font-family:monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#9A9A95;margin:0 0 6px;">
          YOUR INVITE LINK
        </p>
        <a href="${inviteUrl}" style="color:#6F8F7F;font-size:14px;word-break:break-all;">${inviteUrl}</a>
      </div>
      <p class="optic-mail-muted" style="font-size:12px;color:#9A9A95;margin:0;">
        18+ first-party self-audit tool.
        <a href="${unsubscribeUrl}" style="color:#6F8F7F;text-decoration:underline;">Unsubscribe or delete my email</a>.
      </p>
    </div>
  </body>
</html>`,
  });
}
