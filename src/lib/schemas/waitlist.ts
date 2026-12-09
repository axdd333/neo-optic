import { z } from "zod";
import { ContextLensSchema } from "./report";

export const WaitlistCountrySchema = z.enum(["IN", "US", "GB", "EU", "OTHER"]);
export type WaitlistCountry = z.infer<typeof WaitlistCountrySchema>;

export const WaitlistAccountTypeSchema = z.enum([
  "individual",
  "organization",
]);
export type WaitlistAccountType = z.infer<typeof WaitlistAccountTypeSchema>;

export const WaitlistStep1Schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  age18Affirmed: z.literal(true),
  turnstileToken: z.string().max(2048).optional().default(""),
  referredByCode: z.string().trim().max(16).optional(),
  utm: z
    .object({
      source: z.string().trim().max(64).optional(),
      medium: z.string().trim().max(64).optional(),
      campaign: z.string().trim().max(64).optional(),
    })
    .optional(),
});

export type WaitlistStep1Input = z.infer<typeof WaitlistStep1Schema>;

export const WaitlistStep2Schema = z.object({
  entryToken: z.string().min(16).max(512),
  contextLens: ContextLensSchema.optional(),
  countryCode: WaitlistCountrySchema.optional(),
  accountType: WaitlistAccountTypeSchema.optional(),
  intendedSignal: z.string().trim().max(160).optional(),
});

export type WaitlistStep2Input = z.infer<typeof WaitlistStep2Schema>;

export interface WaitlistStep1Response {
  status: "registered";
  alreadyRegistered: boolean;
  entryToken: string;
  referralCode: string;
  preferences?: {
    contextLens: z.infer<typeof ContextLensSchema> | null;
    countryCode: WaitlistCountry | null;
    accountType: WaitlistAccountType | null;
    intendedSignal: string | null;
  };
}
