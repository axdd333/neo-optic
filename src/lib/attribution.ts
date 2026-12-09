const ATTRIBUTION_KEY = "optic_attribution_v1";

export interface WaitlistAttribution {
  referredByCode?: string;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
  };
}

export function captureAttribution(): WaitlistAttribution {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const fromUrl: WaitlistAttribution = {
    referredByCode: params.get("ref")?.trim() || undefined,
    utm: {
      source: params.get("utm_source")?.trim() || undefined,
      medium: params.get("utm_medium")?.trim() || undefined,
      campaign: params.get("utm_campaign")?.trim() || undefined,
    },
  };

  const hasUrlValues = Boolean(
    fromUrl.referredByCode ||
      fromUrl.utm?.source ||
      fromUrl.utm?.medium ||
      fromUrl.utm?.campaign
  );

  if (hasUrlValues) {
    try {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(fromUrl));
    } catch {
      // Ignore private-mode storage restrictions
    }
    return fromUrl;
  }

  return getStoredAttribution();
}

export function getStoredAttribution(): WaitlistAttribution {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const urlRef = params.get("ref")?.trim() || undefined;
  const urlUtmSource = params.get("utm_source")?.trim() || undefined;
  const urlUtmMedium = params.get("utm_medium")?.trim() || undefined;
  const urlUtmCampaign = params.get("utm_campaign")?.trim() || undefined;

  let stored: WaitlistAttribution = {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (raw) {
      stored = JSON.parse(raw) as WaitlistAttribution;
    }
  } catch {
    stored = {};
  }

  const referredByCode = urlRef ?? stored.referredByCode;
  const source = urlUtmSource ?? stored.utm?.source;
  const medium = urlUtmMedium ?? stored.utm?.medium;
  const campaign = urlUtmCampaign ?? stored.utm?.campaign;

  return {
    ...(referredByCode ? { referredByCode } : {}),
    ...(source || medium || campaign
      ? {
          utm: {
            ...(source ? { source } : {}),
            ...(medium ? { medium } : {}),
            ...(campaign ? { campaign } : {}),
          },
        }
      : {}),
  };
}
