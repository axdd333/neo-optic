import { z } from "zod";
import { ContextLensSchema, RegionCalibrationSchema } from "./report";

export const StartSessionSchema = z.object({
  lens: ContextLensSchema,
  intendedSignal: z.string().trim().min(3).max(280),
  region: RegionCalibrationSchema.default("global"),
  age18Affirmed: z.literal(true),
  firstPartyConsent: z.literal(true),
  voucherCode: z.string().trim().max(64).optional(),
});

export type StartSessionInput = z.infer<typeof StartSessionSchema>;

export const HealthResponseSchema = z.object({
  status: z.enum(["ok", "degraded"]),
  service: z.literal("optic-phase1"),
  timestamp: z.string().datetime(),
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
