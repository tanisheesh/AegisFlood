"use client";

import { useEffect, useState } from "react";

type HealthState = "checking" | "ok" | "degraded";

export interface SiteFooterProps {
  healthEndpoint?: string;
  apiDocsHref?: string;
  privacyHref?: string | null;
  termsHref?: string | null;
  sponsorHref?: string | null;
  coffeeHref?: string | null;
  className?: string;
}

const STATUS_META: Record<HealthState, { dotClass: string; label: string }> = {
  checking: {
    dotClass: "bg-[#88857e]",
    label: "Checking status...",
  },
  ok: {
    dotClass: "bg-[#00e676]",
    label: "All Systems Functional",
  },
  degraded: {
    dotClass: "bg-[#ffb300]",
    label: "System Degraded",
  },
};

export function SiteFooter({
  healthEndpoint = "/api/health",
  apiDocsHref = "/api-docs",
  privacyHref = "/privacy",
  termsHref = "/terms",
  sponsorHref = "https://github.com/sponsors/tanisheesh",
  coffeeHref = "https://buymeacoffee.com/tanisheesh",
  className = "",
}: SiteFooterProps) {
  const [health, setHealth] = useState<HealthState>("checking");
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    async function checkHealth() {
      try {
        const res = await fetch(healthEndpoint, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!res.ok) {
          setHealth("degraded");
          return;
        }
        const data: unknown = await res.json();
        const status =
          typeof data === "object" && data !== null && "status" in data
            ? (data as { status?: unknown }).status
            : undefined;
        setHealth(status === "ok" || status === "healthy" ? "ok" : "degraded");
      } catch {
        if (!controller.signal.aborted) {
          setHealth("degraded");
        }
      } finally {
        clearTimeout(timeoutId);
      }
    }

    void checkHealth();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [healthEndpoint]);

  const { dotClass, label } = STATUS_META[health];
  const linkClass = "text-[#88857e] hover:text-[#f2efe9] transition-colors";

  return (
    <div
      className={`border-t border-[#222220] bg-[#080808] py-4 px-3 sm:px-6 lg:px-8 font-mono text-[11px] text-[#88857e] ${className}`.trim()}
    >
      <div className="max-w-[1400px] mx-auto flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-center sm:text-left tabular-nums">
          © <span suppressHydrationWarning>{currentYear}</span> |{" "}
          <a
            href="https://tanisheesh.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#f2efe9] underline-offset-4 hover:text-[#ff4d00] hover:underline transition-colors"
          >
            Tanish Poddar
          </a>{" "}
          — crafted with{" "}
          <span aria-hidden="true" className="text-[#ff4d00]">
            ❤
          </span>
        </p>

        <nav
          aria-label="Footer links and system status"
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
        >
          <a
            href={healthEndpoint}
            target="_blank"
            rel="noopener noreferrer"
            aria-live="polite"
            className={`inline-flex items-center gap-2 ${linkClass}`}
          >
            <span aria-hidden="true" className={`inline-block h-2 w-2 ${dotClass}`} />
            <span className={health === "ok" ? "text-[#00e676]" : ""}>{label}</span>
          </a>

          {apiDocsHref ? (
            <>
              <span aria-hidden="true" className="text-[#3a3834]">
                ·
              </span>
              <a href={apiDocsHref} className={linkClass}>
                API Docs
              </a>
            </>
          ) : null}

          {privacyHref ? (
            <>
              <span aria-hidden="true" className="text-[#3a3834]">
                ·
              </span>
              <a href={privacyHref} className={linkClass}>
                Privacy
              </a>
            </>
          ) : null}

          {termsHref ? (
            <>
              <span aria-hidden="true" className="text-[#3a3834]">
                ·
              </span>
              <a href={termsHref} className={linkClass}>
                Terms
              </a>
            </>
          ) : null}

          {sponsorHref ? (
            <>
              <span aria-hidden="true" className="text-[#3a3834]">
                ·
              </span>
              <a
                href={sponsorHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                <span aria-hidden="true" className="text-[#ff4d00]">
                  ♥
                </span>
                <span>Sponsor</span>
              </a>
            </>
          ) : null}

          {coffeeHref ? (
            <>
              <span aria-hidden="true" className="text-[#3a3834]">
                ·
              </span>
              <a href={coffeeHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Buy Me a Coffee
              </a>
            </>
          ) : null}
        </nav>
      </div>
    </div>
  );
}
