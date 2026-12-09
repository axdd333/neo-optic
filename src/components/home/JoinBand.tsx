import { CTABand } from "@/components/site";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { ctaNotes } from "@/content";

interface JoinBandProps {
  title: string;
  body?: string;
  /** Tags signups from this band, e.g. "hermes-plugin". */
  utmCampaign?: string;
  footer?: React.ReactNode;
}

/** Closing window with the waitlist form inline, so joining never needs another page load. */
export function JoinBand({ title, body, utmCampaign, footer }: JoinBandProps) {
  return (
    <CTABand id="join" windowTitle="Early access" title={title} body={body} note={ctaNotes.join} footer={footer}>
      <WaitlistForm
        id="waitlist-form-join"
        inputId="waitlist-email-join"
        location="bottom"
        buttonVariant="primary"
        submitLabel="Join the waitlist"
        utmCampaign={utmCampaign}
      />
    </CTABand>
  );
}
