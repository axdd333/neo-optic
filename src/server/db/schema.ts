import {
  index,
  integer,
  numeric,
  pgTable,
  smallint,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull().unique(),
  countryCode: varchar("country_code", { length: 2 }).notNull().default("IN"),
  age18AffirmedAt: timestamp("age_18_affirmed_at", {
    withTimezone: true,
  }).notNull(),
  consentVersion: varchar("consent_version", { length: 20 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const partners = pgTable("partners", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  segment: varchar("segment", { length: 32 }).notNull(),
  countryCode: varchar("country_code", { length: 2 }).notNull(),
  contactEmail: text("contact_email").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const voucherCodes = pgTable(
  "voucher_codes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    partnerId: uuid("partner_id")
      .notNull()
      .references(() => partners.id, { onDelete: "restrict" }),
    codeHash: text("code_hash").notNull().unique(),
    tierGranted: varchar("tier_granted", { length: 32 }).notNull(),
    maxRescans: smallint("max_rescans").notNull().default(1),
    redeemedByUserId: uuid("redeemed_by_user_id").references(() => users.id),
    redeemedAt: timestamp("redeemed_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("idx_voucher_partner").on(table.partnerId)]
);

export const entitlements = pgTable(
  "entitlements",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    planType: varchar("plan_type", { length: 32 }).notNull(),
    status: varchar("status", { length: 24 }).notNull(),
    remainingDeepScans: smallint("remaining_deep_scans").notNull().default(1),
    remainingRescans: smallint("remaining_rescans").notNull().default(1),
    paymentProvider: varchar("payment_provider", { length: 20 }).notNull(),
    providerRefId: text("provider_ref_id"),
    amountMinorUnits: integer("amount_minor_units").notNull().default(0),
    currency: varchar("currency", { length: 3 }).notNull().default("INR"),
    validUntil: timestamp("valid_until", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_entitlements_user_status").on(table.userId, table.status),
  ]
);

export const auditMetadata = pgTable(
  "audit_metadata",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    entitlementId: uuid("entitlement_id").references(() => entitlements.id, {
      onDelete: "set null",
    }),
    scanStage: varchar("scan_stage", { length: 24 }).notNull(),
    contextLens: varchar("context_lens", { length: 32 }).notNull(),
    regionCalibration: varchar("region_calibration", { length: 16 }).notNull(),
    inputTokens: integer("input_tokens").notNull().default(0),
    outputTokens: integer("output_tokens").notNull().default(0),
    estimatedCostUsd: numeric("estimated_cost_usd", {
      precision: 8,
      scale: 5,
    })
      .notNull()
      .default("0"),
    latencyMs: integer("latency_ms").notNull().default(0),
    status: varchar("status", { length: 20 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("idx_audit_meta_created").on(table.createdAt)]
);

export const exportReminders = pgTable("export_reminders", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  platform: varchar("platform", { length: 24 }).notNull(),
  channel: varchar("channel", { length: 16 }).notNull().default("email"),
  remindAt: timestamp("remind_at", { withTimezone: true }).notNull(),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const paymentWebhookEvents = pgTable("payment_webhook_events", {
  providerEventId: text("provider_event_id").primaryKey(),
  provider: varchar("provider", { length: 20 }).notNull(),
  eventType: varchar("event_type", { length: 64 }).notNull(),
  processedAt: timestamp("processed_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const waitlistEntries = pgTable(
  "waitlist_entries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: text("email").notNull().unique(),
    age18AffirmedAt: timestamp("age_18_affirmed_at", {
      withTimezone: true,
    }).notNull(),
    consentVersion: varchar("consent_version", { length: 20 })
      .notNull()
      .default("waitlist-v1.0"),
    contextLens: varchar("context_lens", { length: 24 }),
    countryCode: varchar("country_code", { length: 8 }),
    accountType: varchar("account_type", { length: 24 }).default("individual"),
    intendedSignal: varchar("intended_signal", { length: 160 }),
    referralCode: varchar("referral_code", { length: 16 }).notNull().unique(),
    referredByCode: varchar("referred_by_code", { length: 16 }),
    utmSource: varchar("utm_source", { length: 64 }),
    utmMedium: varchar("utm_medium", { length: 64 }),
    utmCampaign: varchar("utm_campaign", { length: 64 }),
    status: varchar("status", { length: 24 }).notNull().default("pending"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_waitlist_lens_country").on(table.contextLens, table.countryCode),
    index("idx_waitlist_status").on(table.status),
  ]
);
