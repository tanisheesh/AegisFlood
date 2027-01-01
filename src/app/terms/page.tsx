import type { Metadata } from "next";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for AegisFlood: acceptable use of the API, the GPL-3.0 license, and why this simulation must never replace official NDMA, IMD or CWC warnings.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 text-sm leading-7 text-[#88857e]">
        <div className="border border-[#222220] bg-[#0e0e0e] p-6 sm:p-10 space-y-8">
          <header className="border-b border-[#222220] pb-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#ff4d00]">
              LEGAL // TERMS &amp; OPEN-SOURCE LICENSE
            </p>
            <h1 className="font-display font-black uppercase text-4xl sm:text-5xl text-[#f2efe9] mt-2">
              Terms of Use
            </h1>
            <p className="mt-2 font-mono text-xs text-[#88857e]">
              Last updated: 2026-11-30 · Applies to AegisFlood (https://aegisflood.tanisheesh.in)
            </p>
          </header>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">
              1. Use of Service
            </h2>
            <p>
              By accessing AegisFlood, you agree to use the digital twin and API endpoints lawfully
              and responsibly. Do not attempt to bypass rate limits, spam Telegram recipients,
              disrupt service availability, or probe unauthorized endpoints.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">
              2. Open-Source License
            </h2>
            <p>
              Source code and reference ESP32-S3 firmware for AegisFlood are available at{" "}
              <a
                href="https://github.com/tanisheesh/AegisFlood"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-[#f2efe9] underline underline-offset-4 hover:text-[#ff4d00]"
              >
                github.com/tanisheesh/AegisFlood
              </a>{" "}
              under the GNU General Public License v3.0 (GPL-3.0).
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">
              3. Simulation Disclaimer &amp; No Warranty
            </h2>
            <p>
              AegisFlood is provided &ldquo;as is&rdquo; without warranties of any kind. The web
              digital twin models synthetic hydrological scenarios for engineering demonstration and
              research; it is not an official government flood warning broadcast and must not
              replace official NDMA, NDRF, IMD, or CWC advisories for life-safety decisions.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">4. Contact</h2>
            <p>
              Questions regarding these terms can be sent to{" "}
              <a
                href="mailto:hi@tanisheesh.in"
                className="font-mono font-semibold text-[#f2efe9] underline underline-offset-4 hover:text-[#ff4d00]"
              >
                hi@tanisheesh.in
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
