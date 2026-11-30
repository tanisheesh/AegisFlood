import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hydrology, Kalman & Dijkstra Math",
  description:
    "Mathematical specification for AegisFlood: ToF river ranging, 1D Kalman 3.8σ innovation gating (R×65), Manning discharge, Saint-Venant waves, and Dijkstra routing.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
