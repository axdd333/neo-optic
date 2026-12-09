"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { trackEvent } from "@/lib/analytics";
import {
  captureAttribution,
  getStoredAttribution,
} from "@/lib/attribution";
import { Button, OpticSelect } from "@/components/ui";
import { AnimatedHeight } from "@/components/motion/AnimatedHeight";
import type { ContextLens } from "@/lib/schemas/report";
import type {
  WaitlistAccountType,
  WaitlistCountry,
  WaitlistStep1Response,
} from "@/lib/schemas/waitlist";

interface WaitlistFormProps {
  id?: string;
  inputId?: string;
  buttonVariant?: "primary" | "primary-inverse";
  defaultAccountType?: WaitlistAccountType;
  compact?: boolean;
  /** Where the form sits on the page; reported to analytics only. */
  location?: "hero" | "bottom";
  submitLabel?: string;
  /** Tags signups from this form (e.g. "hermes-plugin"), overriding any UTM campaign. */
  utmCampaign?: string;
}

const LENS_OPTIONS: Array<{ id: ContextLens; label: string }> = [
  { id: "career", label: "Career" },
  { id: "founder", label: "Founder" },
  { id: "visa", label: "Visa" },
  { id: "shadow", label: "Privacy" },
];

const REGION_OPTIONS: Array<{ id: WaitlistCountry; label: string }> = [
  { id: "IN", label: "India" },
  { id: "US", label: "United States" },
  { id: "GB", label: "United Kingdom" },
  { id: "EU", label: "European Union" },
  { id: "OTHER", label: "Other" },
];

export function WaitlistForm({
  id = "waitlist-form",
  inputId = "waitlist-email",
  buttonVariant = "primary-inverse",
  defaultAccountType = "individual",
  location = "bottom",
  submitLabel = "Request early access",
  utmCampaign,
}: WaitlistFormProps) {
  const [step, setStep] = React.useState<"capture" | "enrich" | "done">(
    "capture"
  );
  const [email, setEmail] = React.useState("");
  const [age18Affirmed, setAge18Affirmed] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [fieldError, setFieldError] = React.useState<string | null>(null);
  const [bannerNotice, setBannerNotice] = React.useState<{
    tone: "amber" | "crimson" | "sage";
    message: string;
  } | null>(null);

  // Step 2 enrichment state
  const [entryToken, setEntryToken] = React.useState<string>("");
  const [referralCode, setReferralCode] = React.useState<string>("");
  const [alreadyRegistered, setAlreadyRegistered] = React.useState(false);
  const [contextLens, setContextLens] = React.useState<ContextLens | undefined>(
    undefined
  );
  const [countryCode, setCountryCode] = React.useState<
    WaitlistCountry | undefined
  >(undefined);
  const [accountType, setAccountType] =
    React.useState<WaitlistAccountType>(defaultAccountType);
  const [intendedSignal, setIntendedSignal] = React.useState("");
  const [savingPrefs, setSavingPrefs] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const emailInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    captureAttribution();
  }, []);

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldError(null);
    setBannerNotice(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFieldError("Enter a valid email address.");
      emailInputRef.current?.focus();
      return;
    }

    if (!age18Affirmed) {
      setFieldError("Confirm you are 18 or older to join.");
      return;
    }

    setSubmitting(true);
    try {
      const stored = getStoredAttribution();
      const referredByCode = stored.referredByCode;
      const utm = utmCampaign ? { ...stored.utm, campaign: utmCampaign } : stored.utm;
      const res = await fetch("/api/v1/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          age18Affirmed: true,
          turnstileToken: "",
          referredByCode,
          utm,
        }),
      });

      if (res.status === 429) {
        setBannerNotice({
          tone: "amber",
          message:
            "Too many requests from this network. Please try again in a few minutes.",
        });
        return;
      }

      const data = (await res.json()) as
        | WaitlistStep1Response
        | { error?: string };

      if (!res.ok || !("entryToken" in data)) {
        setBannerNotice({
          tone: "crimson",
          message:
            ("error" in data && data.error) ||
            "Could not complete registration. Please try again.",
        });
        return;
      }

      setEntryToken(data.entryToken);
      setReferralCode(data.referralCode);
      setAlreadyRegistered(data.alreadyRegistered);

      if (defaultAccountType === "organization") {
        trackEvent({
          name: "partner_pilot_submitted",
          props: { has_ref: Boolean(referredByCode) },
        });
      } else {
        trackEvent({
          name: "waitlist_step1_submitted",
          props: {
            location,
            has_ref: Boolean(referredByCode),
          },
        });
      }

      if (data.preferences) {
        if (data.preferences.contextLens)
          setContextLens(data.preferences.contextLens);
        if (data.preferences.countryCode)
          setCountryCode(data.preferences.countryCode);
        if (data.preferences.accountType)
          setAccountType(data.preferences.accountType);
        if (data.preferences.intendedSignal)
          setIntendedSignal(data.preferences.intendedSignal);
      }

      setStep("enrich");
    } catch {
      setBannerNotice({
        tone: "crimson",
        message:
          "Could not reach Optic servers. Your email was not submitted—check your connection and retry.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBannerNotice(null);
    setSavingPrefs(true);

    try {
      const res = await fetch("/api/v1/waitlist", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entryToken,
          ...(contextLens ? { contextLens } : {}),
          ...(countryCode ? { countryCode } : {}),
          accountType,
          ...(intendedSignal.trim()
            ? { intendedSignal: intendedSignal.trim() }
            : {}),
        }),
      });

      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setBannerNotice({
          tone: "crimson",
          message: err.error || "Could not save preferences. Please retry.",
        });
        return;
      }

      trackEvent({
        name: "waitlist_step2_completed",
        props: {
          lens: contextLens,
          region: countryCode,
          account_type: accountType,
        },
      });

      setStep("done");
    } catch {
      setBannerNotice({
        tone: "crimson",
        message: "Connection interrupted. Your spot is still saved.",
      });
    } finally {
      setSavingPrefs(false);
    }
  };

  const inviteLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/?ref=${referralCode}`
      : `https://tryoptic.cc/?ref=${referralCode}`;

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      trackEvent({ name: "referral_link_copied" });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback not critical
    }
  };

  return (
    <div id={id} className="w-full max-w-[520px]">
      <AnimatedHeight stateKey={step}>
        {step === "capture" && (
          <form onSubmit={handleStep1Submit} noValidate className="stack-2">
            <div>
              <label htmlFor={inputId} className="field-label">
                Email address <span aria-hidden="true">*</span>
              </label>
              <div className="flex flex-col gap-4">
                <input
                  ref={emailInputRef}
                  id={inputId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={submitting}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldError) setFieldError(null);
                  }}
                  placeholder="name@domain.com"
                  aria-invalid={Boolean(fieldError) || undefined}
                  aria-describedby={
                    fieldError ? `${inputId}-error` : undefined
                  }
                  className="field-input flex-1"
                />
              </div>
            </div>

            {/* 18+ age and privacy consent */}
            <label className="check relative">
              <input
                type="checkbox"
                checked={age18Affirmed}
                disabled={submitting}
                onChange={(e) => {
                  setAge18Affirmed(e.target.checked);
                  if (fieldError) setFieldError(null);
                }}
                className="check__input"
              />
              <span aria-hidden="true" className="check__box">
                {age18Affirmed ? "[x]" : "[ ]"}
              </span>
              <span>
                I confirm I am 18 or older and agree to receive early-access
                updates under Optic&apos;s{" "}
                <Link href="/legal/privacy">Privacy Notice</Link>.
              </span>
            </label>

            <div>
                <Button
                  type="submit"
                  variant={buttonVariant}
                  loading={submitting}
                  loadingLabel="Registering"
                  className="shrink-0"
                >
                  {submitLabel}
                </Button>
            </div>

            {fieldError && (
              <p id={`${inputId}-error`} role="alert" className="field-error">
                <span aria-hidden="true">[!] </span>
                {fieldError}
              </p>
            )}

            {bannerNotice && (
              <p
                role="alert"
                className={cn(
                  "notice",
                  bannerNotice.tone === "amber" ? "notice--warn" : "notice--danger"
                )}
              >
                <span aria-hidden="true">[!] </span>
                {bannerNotice.message}
              </p>
            )}
          </form>
        )}

        {step === "enrich" && (
          <form onSubmit={handleStep2Submit} className="panel stack-3">
            <div className="stack-1">
              <p className="eyebrow">Early access · Spot reserved</p>
              <h3 className="text-[17px] font-semibold">
                {alreadyRegistered
                  ? "This email is already on the early-access list."
                  : "You’re on the list. Help us tailor your invite."}
              </h3>
              <p className="meta">
                {alreadyRegistered
                  ? "You can update your preferences below anytime."
                  : "Optional — your spot is already saved."}
              </p>
            </div>

            {/* Use-case selector */}
            <fieldset>
              <legend className="field-label">What are you preparing for?</legend>
              <div className="tabs">
                {LENS_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={contextLens === opt.id}
                    onClick={() => setContextLens(opt.id)}
                    className="tab"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Region & Account Type */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-region`} className="field-label">
                  Region
                </label>
                <OpticSelect
                  id={`${id}-region`}
                  value={countryCode}
                  onChange={setCountryCode}
                  options={REGION_OPTIONS}
                  placeholder="Select region…"
                />
              </div>

              <fieldset>
                <legend className="field-label">Account type</legend>
                <div className="tabs">
                  {(["individual", "organization"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={accountType === t}
                      onClick={() => setAccountType(t)}
                      className="tab capitalize"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            {/* Optional 1-line Prompt */}
            <div>
              <label htmlFor={`${id}-signal`} className="field-label">
                What role or goal are you optimizing for? (optional)
              </label>
              <input
                id={`${id}-signal`}
                type="text"
                maxLength={160}
                value={intendedSignal}
                onChange={(e) => setIntendedSignal(e.target.value)}
                placeholder="e.g. Senior product roles"
                className="field-input"
              />
            </div>

            {bannerNotice && (
              <p role="alert" className="notice notice--danger">
                <span aria-hidden="true">[!] </span>
                {bannerNotice.message}
              </p>
            )}

            <div className="btn-row">
              <Button
                type="submit"
                variant="primary"
                loading={savingPrefs}
                loadingLabel="Saving"
              >
                Save preferences
              </Button>
              <Button type="button" variant="tertiary" onClick={() => setStep("done")}>
                Skip for now
              </Button>
            </div>
          </form>
        )}

        {step === "done" && (
          <div className="panel stack-3">
            <div className="stack-1">
              <p className="eyebrow">
                <span aria-hidden="true">[x] </span>Early access · Confirmed
              </p>
              <h3 className="text-[17px] font-semibold">
                Your early-access spot is confirmed.
              </h3>
              <p>
                We send invites in small groups by use case. Optic will never
                ask for your social media passwords.
              </p>
            </div>

            <div className="stack-1 border-t border-dashed border-rule pt-4">
              <p className="field-label">Invite a colleague or friend</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <code className="field-input truncate">{inviteLink}</code>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyInvite}
                  className="shrink-0"
                >
                  {copied ? "[x] Copied" : "Copy invite link"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </AnimatedHeight>
    </div>
  );
}
