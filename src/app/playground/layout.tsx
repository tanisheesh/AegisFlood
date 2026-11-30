import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "5-Node River Basin Digital Twin",
  description:
    "Interactive 58 km river basin simulation with 1D Kalman 3.8σ debris rejection, live ESP32-S3 OTA patching, Dijkstra bridge pruning, and CAP/Telegram alerts.",
  alternates: { canonical: "/playground" },
};

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return children;
}
