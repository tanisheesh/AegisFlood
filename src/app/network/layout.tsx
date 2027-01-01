import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ESP32-S3 Node Topology & LoRa Pinout",
  description:
    "Inspect AegisFlood's ESP32-S3, JSN-SR04T ultrasonic, SX1276 865 MHz LoRaWAN, and solar LiFePO4 schematic, simulate 5 field faults, and download .ino firmware.",
  alternates: { canonical: "/network" },
};

export default function NetworkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
