import { NextResponse } from "next/server";
import { HealthResponseSchema } from "@/lib/schemas/api-contracts";

export async function GET() {
  const payload = HealthResponseSchema.parse({
    status: "ok",
    service: "optic-phase1",
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json(payload, { status: 200 });
}
