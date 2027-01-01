import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hydrology, Kalman & Dijkstra Math",
  description:
    "Mathematical model behind AegisFlood: ToF river ranging, 1D Kalman innovation gating (R×65), Manning discharge, Saint-Venant waves, and Dijkstra routing.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
