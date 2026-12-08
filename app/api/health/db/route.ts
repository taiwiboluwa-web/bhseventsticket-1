import { NextResponse } from "next/server";
import { verifyNeonConnection } from "@/lib/neon";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Operational database probe. Never returns connection strings or credentials.
 * Protect this endpoint at the hosting layer before exposing detailed status publicly.
 */
export async function GET() {
  try {
    const result = await verifyNeonConnection();

    if (!result.configured) {
      return NextResponse.json(
        { ok: false, service: "neon", status: "not_configured" },
        { status: 503 },
      );
    }

    return NextResponse.json({
      ok: true,
      service: "neon",
      status: "connected",
      database: result.database,
      checkedAt: result.checkedAt,
    });
  } catch {
    return NextResponse.json(
      { ok: false, service: "neon", status: "connection_failed" },
      { status: 503 },
    );
  }
}
