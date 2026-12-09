"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { trackEvent } from "@/lib/analytics";
import { WaitlistForm } from "./WaitlistForm";

interface PartnerPilotDialogProps {
  trigger?: React.ReactNode;
}

export function PartnerPilotDialog({ trigger }: PartnerPilotDialogProps) {
  const [open, setOpen] = React.useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      trackEvent({ name: "partner_pilot_opened" });
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>
        {trigger ?? (
          <button type="button" className="btn btn--ghost !px-0">
            Request a group access pilot <span aria-hidden="true">→</span>
          </button>
        )}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgba(0,0,40,0.45)]" />
        <Dialog.Content className="win tone-grey fixed left-1/2 top-1/2 z-50 w-[calc(100%-30px)] max-w-[560px] -translate-x-1/2 -translate-y-1/2 focus:outline-none">
          <Dialog.Close asChild>
            <button type="button" aria-label="Close" className="win__close">
              [■]
            </button>
          </Dialog.Close>
          <div className="win__legend" aria-hidden="true">
            For organizations
          </div>
          <div className="win__body stack-3 max-h-[78dvh] overflow-y-auto">
            <div className="stack-1">
              <Dialog.Title className="text-[20px] font-semibold">
                Group access pilots
              </Dialog.Title>
              <Dialog.Description className="measure">
                For university career centers, accelerators, and advising
                practices. Members run audits in their own browser — your
                organization never handles credentials or raw data.
              </Dialog.Description>
            </div>
            <WaitlistForm
              id="partner-waitlist-form"
              inputId="partner-waitlist-email"
              buttonVariant="primary"
              defaultAccountType="organization"
              compact
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
