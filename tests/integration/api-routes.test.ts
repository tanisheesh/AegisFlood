import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getHealth } from "@/app/api/health/route";
import { GET as getOpenApi } from "@/app/api/openapi.json/route";
import { POST as postTelegram } from "@/app/api/telegram/route";
import { GET as getApiDocs } from "@/app/api-docs/route";
import { GET as getIndexNowKey } from "@/app/indexnow-key.txt/route";
import { GET as getLlmsTxt } from "@/app/llms.txt/route";
import { resetTelegramRateLimitStore, TELEGRAM_RATE_LIMIT_MAX } from "@/lib/telegram-schema";
import { makeFakeBotToken } from "../fixtures/telegram";

const VALID_TOKEN = makeFakeBotToken();
const VALID_CHAT_ID = "-1001234567890";

function makeJsonRequest(body: unknown, ip = "203.0.113.10"): Request {
  return new Request("http://localhost:3000/api/telegram", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("GET /api/health", () => {
  it("returns 200 with standard health contract and no-store caching", async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toContain("no-store");
    const data = await res.json();
    expect(data.status).toBe("ok");
    expect(data.ok).toBe(true);
    expect(data.service).toBe("aegisflood");
    expect(data.checks).toEqual({ app: "ok" });
    expect(typeof data.uptimeSeconds).toBe("number");
    expect(typeof data.timestamp).toBe("string");
  });
});

describe("OpenAPI, API Docs, llms.txt & IndexNow routes", () => {
  const originalIndexNowKey = process.env.INDEXNOW_KEY;

  afterEach(() => {
    if (originalIndexNowKey === undefined) {
      delete process.env.INDEXNOW_KEY;
    } else {
      process.env.INDEXNOW_KEY = originalIndexNowKey;
    }
  });

  it("serves OpenAPI 3.1 JSON spec documenting /api/health and /api/telegram", async () => {
    const res = await getOpenApi();
    expect(res.status).toBe(200);
    const spec = await res.json();
    expect(spec.openapi).toBe("3.1.0");
    expect(spec.paths["/api/health"]).toBeDefined();
    expect(spec.paths["/api/telegram"]).toBeDefined();
  });

  it("serves Scalar interactive HTML docs at /api-docs", async () => {
    const res = getApiDocs();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/html");
    const html = await res.text();
    expect(html).toContain("/api/openapi.json");
    expect(html).toContain("@scalar/api-reference");
  });

  it("gives crawlers without JavaScript a description, canonical, and every endpoint", async () => {
    const html = await getApiDocs().text();
    expect(html).toMatch(/<meta name="description" content="[^"]{150,160}"/);
    expect(html).toMatch(/<link rel="canonical" href="https?:\/\/[^"]+\/api-docs"/);
    expect(html).toMatch(/property="og:image" content="https?:\/\/[^"]+\/opengraph-image"/);
    expect(html).toContain('name="twitter:card" content="summary_large_image"');

    const noscript = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] ?? "";
    expect(noscript).toContain("<h1>");
    const spec = await (await getOpenApi()).json();
    for (const endpoint of Object.keys(spec.paths)) {
      expect(noscript).toContain(endpoint);
    }
  });

  it("serves AI search markdown index at /llms.txt", async () => {
    const res = getLlmsTxt();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/plain");
    const text = await res.text();
    expect(text).toContain("# AegisFlood");
    expect(text).toContain("/playground");
    expect(text).toContain("/api-docs");
  });

  it("returns 404 for /indexnow-key.txt when unset and 200 with key when configured", async () => {
    delete process.env.INDEXNOW_KEY;
    const missingRes = getIndexNowKey();
    expect(missingRes.status).toBe(404);

    process.env.INDEXNOW_KEY = "test-indexnow-key-12345";
    const presentRes = getIndexNowKey();
    expect(presentRes.status).toBe(200);
    expect(await presentRes.text()).toBe("test-indexnow-key-12345");
  });
});

describe("POST /api/telegram", () => {
  const originalToken = process.env.TELEGRAM_BOT_TOKEN;
  const originalChatId = process.env.TELEGRAM_CHAT_ID;

  beforeEach(() => {
    resetTelegramRateLimitStore();
    delete process.env.TELEGRAM_BOT_TOKEN;
    delete process.env.TELEGRAM_CHAT_ID;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalToken === undefined) {
      delete process.env.TELEGRAM_BOT_TOKEN;
    } else {
      process.env.TELEGRAM_BOT_TOKEN = originalToken;
    }
    if (originalChatId === undefined) {
      delete process.env.TELEGRAM_CHAT_ID;
    } else {
      process.env.TELEGRAM_CHAT_ID = originalChatId;
    }
  });

  it("returns 200 SIMULATED_CAP_BROADCAST when credentials are omitted", async () => {
    const res = await postTelegram(makeJsonRequest({ message: "CAP_TEST_ALERT" }));
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.liveDelivered).toBe(false);
    expect(data.mode).toBe("SIMULATED_CAP_BROADCAST");
    expect(data.payload).toBe("CAP_TEST_ALERT");
  });

  it("returns 400 on malformed JSON body", async () => {
    const req = new Request("http://localhost:3000/api/telegram", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.11" },
      body: "{bad-json",
    });

    const res = await postTelegram(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.mode).toBe("INVALID_JSON");
  });

  it("returns 400 on Zod schema validation failure", async () => {
    const res = await postTelegram(
      makeJsonRequest({ botToken: "bad-token", chatId: VALID_CHAT_ID }, "203.0.113.12"),
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.mode).toBe("VALIDATION_ERROR");
  });

  it("delivers LIVE_TELEGRAM_PUSH when Telegram Bot API responds 200", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true, result: { message_id: 42 } }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const res = await postTelegram(
      makeJsonRequest(
        { botToken: VALID_TOKEN, chatId: VALID_CHAT_ID, message: "LIVE_ALERT" },
        "203.0.113.13",
      ),
    );

    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.liveDelivered).toBe(true);
    expect(data.mode).toBe("LIVE_TELEGRAM_PUSH");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("https://api.telegram.org/bot");
  });

  it("returns 502 TELEGRAM_API_ERROR when upstream Telegram rejects credentials", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: false, description: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const res = await postTelegram(
      makeJsonRequest(
        { botToken: VALID_TOKEN, chatId: VALID_CHAT_ID, message: "FAIL_ALERT" },
        "203.0.113.14",
      ),
    );

    expect(res.status).toBe(502);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.mode).toBe("TELEGRAM_API_ERROR");
    expect(data.detail).toBe("Unauthorized");
  });

  it("returns 504 TELEGRAM_TIMEOUT when outbound request aborts on timeout", async () => {
    const timeoutErr = new Error("The operation was aborted due to timeout");
    timeoutErr.name = "TimeoutError";
    vi.spyOn(globalThis, "fetch").mockRejectedValue(timeoutErr);

    const res = await postTelegram(
      makeJsonRequest(
        { botToken: VALID_TOKEN, chatId: VALID_CHAT_ID, message: "TIMEOUT_ALERT" },
        "203.0.113.15",
      ),
    );

    expect(res.status).toBe(504);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.mode).toBe("TELEGRAM_TIMEOUT");
  });

  it("returns 502 TELEGRAM_API_ERROR when HTTP 200 envelope has ok: false or malformed JSON", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, description: "dispatch failed" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const failedEnvelopeRes = await postTelegram(
      makeJsonRequest(
        { botToken: VALID_TOKEN, chatId: VALID_CHAT_ID, message: "ENVELOPE_FAIL" },
        "203.0.113.16",
      ),
    );
    expect(failedEnvelopeRes.status).toBe(502);
    const failedBody = await failedEnvelopeRes.json();
    expect(failedBody.mode).toBe("TELEGRAM_API_ERROR");
    expect(failedBody.detail).toBe("dispatch failed");

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("not-json", { status: 200, headers: { "Content-Type": "text/plain" } }),
    );
    const malformedRes = await postTelegram(
      makeJsonRequest(
        { botToken: VALID_TOKEN, chatId: VALID_CHAT_ID, message: "MALFORMED_OK" },
        "203.0.113.17",
      ),
    );
    expect(malformedRes.status).toBe(502);
    const malformedBody = await malformedRes.json();
    expect(malformedBody.mode).toBe("TELEGRAM_API_ERROR");
  });

  it("returns 504 TELEGRAM_TIMEOUT when timeout fires while reading HTTP 200 response body", async () => {
    const timeoutErr = new Error("Body read timed out");
    timeoutErr.name = "TimeoutError";
    const stalledResp = new Response("{}", { status: 200 });
    vi.spyOn(stalledResp, "json").mockRejectedValue(timeoutErr);
    vi.spyOn(globalThis, "fetch").mockResolvedValue(stalledResp);

    const res = await postTelegram(
      makeJsonRequest(
        { botToken: VALID_TOKEN, chatId: VALID_CHAT_ID, message: "BODY_TIMEOUT" },
        "203.0.113.18",
      ),
    );
    expect(res.status).toBe(504);
    const data = await res.json();
    expect(data.mode).toBe("TELEGRAM_TIMEOUT");
  });

  it("returns 429 RATE_LIMITED with Retry-After once client exceeds window limit", async () => {
    const ip = "203.0.113.99";
    for (let i = 0; i < TELEGRAM_RATE_LIMIT_MAX; i++) {
      const okRes = await postTelegram(makeJsonRequest({ message: `ping-${i}` }, ip));
      expect(okRes.status).toBe(200);
    }

    const blockedRes = await postTelegram(makeJsonRequest({ message: "overflow" }, ip));
    expect(blockedRes.status).toBe(429);
    expect(Number(blockedRes.headers.get("Retry-After"))).toBeGreaterThanOrEqual(1);
    const data = await blockedRes.json();
    expect(data.mode).toBe("RATE_LIMITED");
  });
});
