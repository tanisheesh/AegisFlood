<p align="center">
  <img src="docs/assets/logo.svg" width="64" height="64" alt="AegisFlood logo">
</p>

<h1 align="center">AegisFlood</h1>

<p align="center">
  <strong>Interactive 5-Node River Basin Hydrological Digital Twin, In-Browser ESP32-S3 1D Kalman Filter Patcher, Saint-Venant Kinematic Wave Forecaster, and Dynamic Dijkstra Safe Evacuation Workbench.</strong>
</p>

<p align="center">
  <a href="https://aegisflood.tanisheesh.in"><strong>Live Demo</strong></a> ·
  <a href="https://aegisflood.tanisheesh.in/api-docs">API Docs</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/SETUP.md">Setup</a> ·
  <a href="docs/DECISIONS.md">Decisions</a>
</p>

<p align="center">
  <a href="https://github.com/tanisheesh/AegisFlood/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/tanisheesh/AegisFlood/ci.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI" alt="CI"></a>
  <a href="https://github.com/tanisheesh/AegisFlood/actions/workflows/codeql.yml"><img src="https://img.shields.io/github/actions/workflow/status/tanisheesh/AegisFlood/codeql.yml?branch=main&style=flat-square&logo=github&logoColor=white&label=CodeQL" alt="CodeQL"></a>
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Espressif-E7352C?style=flat-square&logo=espressif&logoColor=white" alt="ESP32-S3">
  <img src="https://img.shields.io/badge/C++-00599C?style=flat-square&logo=cplusplus&logoColor=white" alt="C++">
  <a href="https://doi.org/10.5281/zenodo.25882050"><img src="https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25882050-007EC6?style=flat-square" alt="DOI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-FF4D00?style=flat-square" alt="License"></a>
  <a href="https://github.com/sponsors/tanisheesh"><img src="https://img.shields.io/badge/Sponsor-GitHub_Sponsors-EA4AAA?style=flat-square&logo=githubsponsors&logoColor=white" alt="Sponsor"></a>
  <a href="https://buymeacoffee.com/tanisheesh"><img src="https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee"></a>
  <img src="https://komarev.com/ghpvc/?username=tanisheesh-AegisFlood&style=flat-square&color=06b6d4&label=views" alt="Views">
</p>

---

## What is AegisFlood?

Single-point water-level float switches and raw ultrasonic gauges trigger only after downstream embankments have already breached, while floating timber and monsoon surface debris cause rampant false sirens. **AegisFlood** is a real-time **5-Node River Basin Hydrological Digital Twin, In-Browser C++ Kalman Firmware Patcher, and Community Early Warning Workbench** paired with reference **ESP32-S3 + SX1276 LoRaWAN** edge node firmware that has not been tested on hardware. It simulates a 58 km Himalayan-foothill river cascade (`NODE-01 Devprayag` → `NODE-05 Roorkee`) with **1D Edge Kalman filtering + innovation gating** (`|r_k| > 0.45 m` debris rejection), **1D Saint-Venant kinematic wave propagation** and Manning open-channel discharge ($Q = A \cdot n^{-1} R_h^{2/3} S_0^{1/2}$), **dynamic Dijkstra shortest-safe-path evacuation routing** on road graph $G(V, E)$, and automatic **865 MHz LoRa P2P mesh failover**.

> **Live demo →** [https://aegisflood.tanisheesh.in](https://aegisflood.tanisheesh.in)

---

## Demo

https://github.com/user-attachments/assets/a2830d12-ca8e-4b35-bd40-76b5b805854b

Music in the video: "Happy Beats / Business Moves Vol. 12" by Sascha Ende, [ende.app](https://ende.app/en), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened.

---

## Posts about this project

<p align="center">
  <a href="https://dev.to/tanisheesh/my-flood-filter-ignores-a-false-spike-it-is-also-slow-when-the-water-really-jumps-5hnb"><img src="https://img.shields.io/badge/DEV-0A0A0A?style=flat-square&logo=devdotto&logoColor=white" alt="DEV"></a>
  <a href="https://www.linkedin.com/feed/update/urn:li:share:7544907944853917696"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square" alt="LinkedIn"></a>
  <a href="https://x.com/tanisheeshh/status/2139144516489867551"><img src="https://img.shields.io/badge/X-000000?style=flat-square&logo=x&logoColor=white" alt="X"></a>
  <a href="https://www.threads.com/@tanisheesh/post/Dhq_PjajhuF"><img src="https://img.shields.io/badge/Threads-000000?style=flat-square&logo=threads&logoColor=white" alt="Threads"></a>
  <a href="https://bsky.app/profile/tanisheesh.bsky.social/post/3n63e4bdr5x23"><img src="https://img.shields.io/badge/Bluesky-0285FF?style=flat-square&logo=bluesky&logoColor=white" alt="Bluesky"></a>
  <a href="https://mastodon.social/@tanisheesh/117889184617572194"><img src="https://img.shields.io/badge/Mastodon-6364FF?style=flat-square&logo=mastodon&logoColor=white" alt="Mastodon"></a>
</p>

---

## What you get

- **5-Node River Basin Digital Twin & Kinematic Wave Stage** — interactive 58.0 km river cascade (`Devprayag` → `Tapovan` → `Rishikesh` → `Haridwar` → `Roorkee`) with real-time inundation hazard radii, soil-moisture runoff amplification ($C_r \in [1.0, 1.6]$), and `+15m` to `+120m` flood crest forecasting.
- **In-Browser ESP32-S3 Kalman Firmware Patcher & Dual-Trace Oscilloscope** — live-tune `KALMAN_Q`, `KALMAN_R`, and `INNOVATION_GATE_M`, inject `+1.85 m to +2.30 m` floating-timber sonar spikes, and watch the dual-trace oscilloscope (`CH1: RAW_SONAR`, `CH2: KALMAN_TRUE`, `CH3: +60M_FORECAST`) reject hardware glitches with one-click `.CSV` / `.JSON` blackbox export.
- **Dynamic Dijkstra Safe Evacuation Router on Graph $G(V, E)$** — continuously evaluates 17 community road segments across 13 waypoints against filtered river stages, applying a $3.2\times$ risk penalty near flooding, pruning submerged bridges ($w(e) = \infty$), and rerouting 4 floodplain zones (`V1–V4`) to high-ground NDRF shelters (`S1–S3`).
- **Node Interconnect Schematic, Telecom Fault Injector & Hardened CAP/Telegram API** — inspect the ESP32-S3 + SX1276 865 MHz LoRa + MPPT LiFePO4 schematic, simulate 4G cellular blackouts with P2P LoRa mesh failover, download the `.ino` firmware, explore interactive OpenAPI docs (`/api-docs`), and dispatch Zod-validated, rate-limited ITU-T CAP v1.2 / Telegram Bot bulletins (`/api/telegram`).

---

## By the numbers

| Metric | Value | Source |
|---|---|---|
| River cascade span | `58.0 km` across `5` gauge stations (`830 m` → `268 m` ASL) | [`src/lib/basin-config.ts`](src/lib/basin-config.ts) |
| Kalman innovation gate | `\|r_k\| > 0.45 m` → `65×` noise covariance inflation | [`src/lib/hydrology-engine.ts`](src/lib/hydrology-engine.ts) |
| Evacuation graph $G(V, E)$ | `13` vertices (`4` zones, `6` junctions, `3` shelters) · `17` edges | [`src/lib/road-graph-config.ts`](src/lib/road-graph-config.ts) |
| Edge submergence pruning | `3.2×` weight within `0.65 m` of flood · `w(e) = ∞` at submerge | [`src/lib/dijkstra-router.ts`](src/lib/dijkstra-router.ts) |
| Alert API guardrails | Zod validation · `4,096`-char cap · `10 req/60s` IP limit · `10s` timeout | [`src/lib/telegram-schema.ts`](src/lib/telegram-schema.ts) |
| Automated test suite | `34` Vitest unit/API tests + `24` Playwright E2E, SEO & WCAG AA checks | [`tests/`](tests/) |
| Edge hardware design targets (not measured) | `865 MHz` LoRa (`168 dB`, `+20 dBm`, `< 200 ms` failover) · `14–18d` autonomy | [`src/lib/firmware-spec.ts`](src/lib/firmware-spec.ts) |

---

## Stack

| Layer | Tech |
|---|---|
| Frontend & Digital Twin | Next.js · React · TypeScript · Tailwind CSS · `lucide-react` · SVG Canvas |
| API & Contracts | Next.js Route Handlers (`/api/telegram`, `/api/health`, `/api/openapi.json`) · Scalar (`/api-docs`) · Zod |
| Edge Node Firmware | C/C++ (`WiFi.h`, `PubSubClient.h`, `SPI.h`, `LoRa.h`) · ESP32-S3 · 1D Kalman + Innovation Gate |
| Quality & Testing | Biome · Vitest · Playwright · `@axe-core/playwright` (Desktop + Mobile WCAG AA) |
| Infra & Automation | Vercel · pnpm · GitHub Actions CI · CodeQL · Gitleaks · Renovate · IndexNow |

---

## Engineering Decisions

**Why run a 1D Kalman Filter with a `0.45 m` Innovation Gate on the ESP32-S3 instead of a moving average?**
A moving average introduces phase delay during rapid flash-flood surges while still getting pulled upward by a `+2.0 m` floating log reflection. By gating on the innovation residual $r_k = |z_k - \hat{x}_k^-| > 0.45\text{ m}$ and inflating measurement noise covariance $R$ by $65\times$ during physically impossible 1-second jumps, a single `+2 m` spike moves the estimate by about `1 cm` instead of `54 cm`. The tradeoff: a real `2 m` jump would take the gated filter `54` readings to follow to 90%, against `8` without the gate.

**Why couple 1D Saint-Venant Kinematic Wave lag with local soil moisture saturation?**
Downstream flooding is governed by upstream discharge travel time ($c_k = \frac{5}{3}v$) and catchment infiltration capacity. Scaling incoming kinematic wave surges by a soil-saturation runoff coefficient $C_r(\theta_v) \in [1.0, 1.6]$ allows the digital twin to project downstream danger-mark breaches across `+15m` to `+120m` horizons before local water levels rise.

**Why model community evacuation on a dynamic weighted graph $G(V, E)$ instead of static routes?**
Shortest paths from riverside settlements typically cross low-elevation suspension bridges or causeways that submerge first. Binding graph edge weights directly to real-time node water stages ($w(e) = \infty$ when $h \ge H_{\text{submerge}}$) ensures Dijkstra's algorithm automatically reroutes evacuees onto elevated highway bypasses.

**What would you improve next?**
Upgrade the 1D cross-sectional Saint-Venant solver to a 2D shallow-water WebGPU solver over 1-meter LiDAR Digital Elevation Models (DEM), fuse 77 GHz radar with vented piezometers against rapid foam scattering, and add direct-to-satellite LoRa-FHSS fallback on headwater nodes.

---

## Citation

```bibtex
@software{tanisheesh_AegisFlood,
  author    = "Poddar, Tanish",
  title     = "AegisFlood: a browser-based digital twin for river flood early warning",
  year      = "2027",
  version   = "1.0",
  publisher = "Zenodo",
  doi       = "10.5281/zenodo.25882050",
  url       = "https://doi.org/10.5281/zenodo.25882050"
}
```

---

## Docs

| Document | Description |
|---|---|
| [PRD](docs/PRD.md) | Product requirements — quantified impact, acceptance criteria, edge cases, unit economics |
| [Architecture](docs/ARCHITECTURE.md) | System topology (Mermaid), hydrological/Kalman/Dijkstra internals, API contracts, scale ceilings |
| [Decisions](docs/DECISIONS.md) | Technical ADRs — comparison matrices, tradeoffs, and reversal triggers |
| [Setup](docs/SETUP.md) | Local dev onboarding, env var matrix, ESP32-S3 flashing, verification, and troubleshooting |
| [Deploy](docs/DEPLOY.md) | Production topology, security headers, smoke checks, search indexing, and incident runbooks |
| [Contributing](CONTRIBUTING.md) | Branching, PR gates, emoji commit style, and AI contribution rules |
| [Changelog](CHANGELOG.md) | Release history mapped to commit history |
| [Security](SECURITY.md) | Vulnerability reporting SLAs, automated controls, and Safe Harbor |
| [Accessibility](ACCESSIBILITY.md) | WCAG AA commitment, testing coverage, and barrier reporting |

---

<div align="center">

<h3>Tanish Poddar</h3>

<a href="https://tanisheesh.in"><img src="https://img.shields.io/badge/Website-tanisheesh.in-111111?style=flat-square&logo=googlechrome&logoColor=white" alt="Website"></a>
<a href="https://linkedin.com/in/tanisheesh"><img src="https://img.shields.io/badge/LinkedIn-tanisheesh-0A66C2?style=flat-square" alt="LinkedIn"></a>
<a href="https://github.com/tanisheesh"><img src="https://img.shields.io/badge/GitHub-tanisheesh-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a>
<a href="mailto:hi@tanisheesh.in"><img src="https://img.shields.io/badge/Email-hi%40tanisheesh.in-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="Email"></a>

</div>
