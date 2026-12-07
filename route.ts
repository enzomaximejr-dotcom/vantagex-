import { NextResponse } from "next/server";
import { providerStatus } from "@/lib/providers";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ checkedAt: new Date().toISOString(), providers: providerStatus() });
}
