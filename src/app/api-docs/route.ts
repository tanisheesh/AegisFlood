import { getSiteUrl } from "@/lib/site-config";

const DESCRIPTION =
  "API reference for AegisFlood: check the service health and send ITU-T CAP v1.2 flood alerts, simulated by default or live through your own Telegram bot.";

const SITE_URL = getSiteUrl();

const HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>API Docs | AegisFlood</title>
    <meta name="description" content="${DESCRIPTION}" />
    <link rel="canonical" href="${SITE_URL}/api-docs" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="API Docs | AegisFlood" />
    <meta property="og:description" content="${DESCRIPTION}" />
    <meta property="og:url" content="${SITE_URL}/api-docs" />
    <meta property="og:image" content="${SITE_URL}/opengraph-image" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${SITE_URL}/twitter-image" />
  </head>
  <body>
    <noscript>
      <h1>AegisFlood API</h1>
      <p>${DESCRIPTION}</p>
      <h2>GET /api/health</h2>
      <p>Returns the status and uptime of the service as JSON: 200 if it works, 503 if a check failed.</p>
      <h2>POST /api/telegram</h2>
      <p>Sends a flood alert of up to 4,096 characters. Without a bot token and chat ID the broadcast is only simulated. Limited to 10 requests per 60 seconds per IP address.</p>
      <p><a href="/api/openapi.json">OpenAPI description</a> · <a href="/">Home</a></p>
    </noscript>
    <script
      id="api-reference"
      data-url="/api/openapi.json"
      data-configuration='{"theme":"default","darkMode":true,"layout":"modern"}'
    ></script>
    <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
  </body>
</html>`;

export function GET() {
  return new Response(HTML, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
