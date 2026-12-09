import { z } from "zod";

export const ContextLensSchema = z.enum([
  "career",
  "founder",
  "visa",
  "shadow",
]);
export type ContextLens = z.infer<typeof ContextLensSchema>;

export const RegionCalibrationSchema = z.enum(["india", "us", "global"]);
export type RegionCalibration = z.infer<typeof RegionCalibrationSchema>;

export const FindingVerdictSchema = z.enum([
  "Keep / Safe",
  "Strengthen Signal",
  "Fix Fact / Date Mismatch",
  "Prepare Honest Context",
  "Gradual Review / Archive",
  "Escalate to Licensed Professional",
]);
export type FindingVerdict = z.infer<typeof FindingVerdictSchema>;

export const CategoryScoresSchema = z.object({
  narrativeClarity: z.number().min(0).max(100),
  crossSourceConsistency: z.number().min(0).max(100),
  policyRiskExposure: z.number().min(0).max(100),
  privacyResidueHygiene: z.number().min(0).max(100),
});

export const EvidenceCardSchema = z.object({
  id: z.string(),
  platform: z.string(),
  date: z.string().optional(),
  excerpt: z.string(),
  inferenceNote: z.string(),
  culturalCalibrationNote: z.string().optional(),
  verdict: FindingVerdictSchema,
});

export const ActionItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  rationale: z.string(),
  priority: z.enum(["high", "medium", "low"]),
  suggestedRewrite: z.string().optional(),
});

export const InferenceReportSchema = z.object({
  scanId: z.string(),
  lens: ContextLensSchema,
  region: RegionCalibrationSchema,
  intendedSignal: z.string().min(3).max(280),
  inferredSummary: z.string(),
  primaryAccessRisk: z.string(),
  categoryScores: CategoryScoresSchema,
  evidenceCards: z.array(EvidenceCardSchema),
  hygieneChecklist: z.array(ActionItemSchema),
  signalUpgrades: z.array(ActionItemSchema),
  generatedAt: z.string().datetime(),
});

export type InferenceReport = z.infer<typeof InferenceReportSchema>;
