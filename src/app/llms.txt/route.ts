import { getSiteUrl } from "@/lib/site-config";

export function GET() {
  const siteUrl = getSiteUrl();
  const llmsTxt = `# AegisFlood

> Interactive 5-Node River Basin Hydrological Digital Twin, In-Browser ESP32-S3 1D Kalman Filter Patcher, Saint-Venant Kinematic Wave Forecaster, and Dynamic Dijkstra Safe Evacuation Workbench.

## Key Pages

- [Home](${siteUrl}/): System specification, 4-stage early warning pipeline, 12-step execution cycle, and architecture benchmarks.
- [Basin Digital Twin](${siteUrl}/playground): Interactive 58.0 km 5-node river cascade (Devprayag to Roorkee), 1D Kalman debris rejection (0.45 m gate) oscilloscope, live C++ OTA firmware patcher, dynamic Dijkstra shelter routing, and CAP v1.2 / Telegram alert dispatcher.
- [Node Topology](${siteUrl}/network): ESP32-S3 + SX1276 865 MHz LoRa + MPPT LiFePO4 hardware interconnect schematic, 5-mode fault simulator, and downloadable reference .ino firmware (not tested on hardware).
- [Hydrology & Math](${siteUrl}/how-it-works): Governing Saint-Venant kinematic wave equations, 1D Kalman innovation gating (R×65), Manning open-channel discharge formulas, and dynamic Dijkstra graph weights.
- [API Docs](${siteUrl}/api-docs): Interactive OpenAPI 3.1 reference for /api/health and /api/telegram.
- [Privacy Policy](${siteUrl}/privacy): Stateless simulation data handling, transient alert forwarding, and contact details.
- [Terms of Use](${siteUrl}/terms): Informational simulation terms and GPL-3.0 open-source licensing.

## Source & Author

- [GitHub Repository](https://github.com/tanisheesh/AegisFlood): Source code, architecture docs, automated tests, and issue tracker.
- [Author — Tanish Poddar](https://tanisheesh.in): Portfolio and contact (hi@tanisheesh.in).
- [GitHub Sponsors](https://github.com/sponsors/tanisheesh): Support ongoing open-source maintenance.
- [Buy Me a Coffee](https://buymeacoffee.com/tanisheesh): Support open-source engineering.
`;

  return new Response(llmsTxt, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
