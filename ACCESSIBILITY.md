# Accessibility Statement — AegisFlood

**AegisFlood** is committed to providing an accessible experience for all users, including people navigating with keyboards, screen readers, zoom, or reduced-motion preferences.

---

## Conformance Target

We aim to conform to **WCAG 2.1 Level AA** across all core user workflows on [https://aegisflood.tanisheesh.in](https://aegisflood.tanisheesh.in).

---

## Supported Environments

| Category | Supported Targets |
|---|---|
| **Desktop Browsers** | Latest Chromium (Chrome / Edge), Firefox, and Safari (`1280px+`) |
| **Mobile Viewports** | Modern iOS Safari and Android Chrome (`375px+`, zero horizontal scroll) |
| **Input & Navigation** | Full keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`) with visible `:focus-visible` outlines |
| **Assistive Technology** | Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), `<label htmlFor>` form associations, and ARIA live regions (`role="status"`, `role="alert"`, `aria-live="polite"`) |

---

## Built-In Practices & Testing

- **Semantic structure & contrast:** Text and interactive controls adhere to WCAG 2.1 AA contrast ratios (≥ 4.5:1 normal text, ≥ 3:1 large text and UI components) across the `#080808` / `#0e0e0e` NDRF Tactical Blaze palette.
- **Predictable async states:** Loading states, empty states, OTA flash confirmations, and Telegram dispatch error banners announce status cleanly with retry actions without trapping keyboard focus.
- **Automated verification:** Playwright + `@axe-core/playwright` (`tests/e2e/smoke.spec.ts`) runs on every pull request and push to `main` across `375px` mobile and `1280px` desktop viewports across `/`, `/playground`, `/network`, `/how-it-works`, `/privacy`, and `/terms`, blocking critical and serious WCAG violations in CI.

---

## Known Limitations

| Area | Limitation | Planned Mitigation / Workaround |
|---|---|---|
| Interactive SVG river basin canvas (`/playground`) | Real-time spatial flood radii and dynamic road geometry are visual SVG elements | All 5 river gauge stations are mirrored in keyboard-focusable selector buttons below the canvas, and all 4 Dijkstra evacuation routes + CAP v1.2 alerts are rendered as structured text panels |
| Dual-trace Kalman oscilloscope waveform (`/playground`) | Continuous SVG waveform traces cannot be read directly by screen readers | Live numeric readouts (`CH1 Raw`, `CH2 Kalman`, `CH3 +60m`, `Discharge Q`, `+15m..+120m` horizons, `ETA`) appear as accessible text, and full telemetry series export as `.CSV` / `.JSON` |
| Interactive hardware schematic (`/network`) | Pinout interconnect diagram is rendered as an SVG graphic | All 6 hardware subsystems, pinouts, and 5 fault modes are fully inspectable via accessible selector buttons, bullet specs, and downloadable `.ino` source |

---

## Reporting Accessibility Barriers

If you encounter an accessibility barrier on **AegisFlood**, please let us know so we can fix it:

1. **GitHub Issue:** [Open a bug report](../../issues/new?template=bug_report.yml) mentioning the page URL, browser/assistive tech used, and barrier encountered.
2. **Email:** [hi@tanisheesh.in](mailto:hi@tanisheesh.in) with the subject `Accessibility: AegisFlood`.

We aim to acknowledge accessibility reports within **5 business days** and prioritize fixes that block core navigation or content access.

---

<div align="center">

<h3>Tanish Poddar</h3>

<a href="https://tanisheesh.in"><img src="https://img.shields.io/badge/Website-tanisheesh.in-111111?style=flat-square&logo=googlechrome&logoColor=white" alt="Website"></a>
<a href="https://linkedin.com/in/tanisheesh"><img src="https://img.shields.io/badge/LinkedIn-tanisheesh-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
<a href="https://github.com/tanisheesh"><img src="https://img.shields.io/badge/GitHub-tanisheesh-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a>
<a href="mailto:hi@tanisheesh.in"><img src="https://img.shields.io/badge/Email-hi%40tanisheesh.in-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="Email"></a>

</div>
