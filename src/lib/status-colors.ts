import type { NodeAlertStatus } from "@/lib/basin-types";

export const STATUS_HEX: Record<NodeAlertStatus, string> = {
  CRITICAL: "#ff2a2a",
  WARNING: "#ff5500",
  WATCH: "#ffb300",
  NOMINAL: "#00e676",
};
