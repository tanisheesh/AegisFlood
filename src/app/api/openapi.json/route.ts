import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const OPENAPI_SPEC = {
  openapi: "3.1.0",
  info: {
    title: "AegisFlood API",
    version: "1.0.0",
    description:
      "Stateless health check and hardened ITU-T CAP v1.2 / Telegram emergency alert broadcast API for the AegisFlood 5-Node River Basin Hydrological Digital Twin.",
    contact: {
      name: "Tanish Poddar",
      url: "https://tanisheesh.in",
      email: "hi@tanisheesh.in",
    },
  },
  servers: [
    {
      url: "/",
      description: "Current deployment",
    },
  ],
  tags: [
    { name: "Health", description: "Runtime liveness and status checks" },
    { name: "Alerts", description: "ITU-T CAP v1.2 and Telegram Bot dispatch endpoints" },
  ],
  paths: {
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Service health status",
        description: "Returns runtime liveness status, uptime, and service health checks.",
        responses: {
          "200": {
            description: "All systems functional",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", enum: ["ok"] },
                    ok: { type: "boolean" },
                    service: { type: "string" },
                    version: { type: "string" },
                    uptimeSeconds: { type: "integer" },
                    timestamp: { type: "string", format: "date-time" },
                    checks: {
                      type: "object",
                      additionalProperties: { type: "string", enum: ["ok", "error"] },
                    },
                  },
                  required: ["status", "ok", "service", "uptimeSeconds", "timestamp", "checks"],
                },
              },
            },
          },
          "503": {
            description: "One or more service checks are degraded",
          },
        },
      },
    },
    "/api/telegram": {
      post: {
        tags: ["Alerts"],
        summary: "Dispatch ITU-T CAP v1.2 / Telegram alert",
        description:
          "Validates alert payload with Zod, enforces a 10 req/60s sliding-window IP rate limit, and either logs a simulated CAP v1.2 broadcast (when credentials are omitted) or delivers live via Telegram Bot API with a 10s timeout.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  botToken: {
                    type: "string",
                    description:
                      "Optional transient Telegram BotFather token (<bot_id>:<token>). Never persisted or logged.",
                  },
                  chatId: {
                    type: "string",
                    description:
                      "Optional numeric Telegram user/group/channel ID or @channel username.",
                  },
                  message: {
                    type: "string",
                    maxLength: 4096,
                    description: "Optional Markdown CAP v1.2 alert text (max 4,096 characters).",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Alert dispatched (SIMULATED_CAP_BROADCAST or LIVE_TELEGRAM_PUSH)",
          },
          "400": {
            description: "Malformed JSON body or Zod validation failure",
          },
          "429": {
            description: "Rate limit exceeded (10 requests per 60s per IP)",
          },
          "502": {
            description: "Upstream Telegram Bot API returned an error or malformed response",
          },
          "504": {
            description: "Telegram Bot API request timed out after 10 seconds",
          },
        },
      },
    },
  },
} as const;

export function GET() {
  return NextResponse.json(OPENAPI_SPEC, {
    headers: {
      "Cache-Control": "public, max-age=300",
    },
  });
}
