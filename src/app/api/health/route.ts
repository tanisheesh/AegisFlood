import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const startedAt = Date.now();

type CheckResult = "ok" | "error";

async function runHealthChecks(): Promise<Record<string, CheckResult>> {
  return {
    app: "ok",
  };
}

export async function GET() {
  const checks = await runHealthChecks();
  const isHealthy = Object.values(checks).every((state) => state === "ok");

  return NextResponse.json(
    {
      status: isHealthy ? "ok" : "degraded",
      ok: isHealthy,
      service: "aegisflood",
      version: "1.0.0",
      uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
      timestamp: new Date().toISOString(),
      checks,
    },
    {
      status: isHealthy ? 200 : 503,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}
