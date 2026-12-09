import type { ContextLens } from "@/lib/schemas/report";
import type {
  WaitlistAccountType,
  WaitlistCountry,
} from "@/lib/schemas/waitlist";

export type OpticAnalyticsEvent =
  | { name: "sandbox_lens_switched"; props: { lens: ContextLens } }
  | {
      name: "waitlist_step1_submitted";
      props: { location: "hero" | "bottom"; has_ref: boolean };
    }
  | {
      name: "waitlist_step2_completed";
      props: {
        lens?: ContextLens;
        region?: WaitlistCountry;
        account_type: WaitlistAccountType;
      };
    }
  | { name: "referral_link_copied"; props?: undefined }
  | { name: "partner_pilot_opened"; props?: undefined }
  | { name: "partner_pilot_submitted"; props: { has_ref: boolean } };

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string | boolean | undefined> }
    ) => void;
    posthog?: {
      capture?: (
        event: string,
        props?: Record<string, string | boolean | undefined>
      ) => void;
    };
    va?: (
      type: "event",
      payload: { name: string; data?: Record<string, string | boolean | undefined> }
    ) => void;
  }
}

/**
 * Cookie-less, zero-PII funnel event tracker.
 * Never accepts or forwards emails, tokens, or free-text intendedSignal.
 */
export function trackEvent(event: OpticAnalyticsEvent): void {
  if (typeof window === "undefined") return;

  try {
    const cleanProps = event.props
      ? (Object.fromEntries(
          Object.entries(event.props).filter(([, v]) => v !== undefined)
        ) as Record<string, string | boolean>)
      : undefined;

    window.plausible?.(event.name, cleanProps ? { props: cleanProps } : undefined);
    window.posthog?.capture?.(event.name, cleanProps);
    window.va?.("event", { name: event.name, data: cleanProps });

    window.dispatchEvent(
      new CustomEvent("optic:analytics", {
        detail: { name: event.name, props: cleanProps },
      })
    );
  } catch {
    // Analytics must never interrupt user interactions
  }
}
