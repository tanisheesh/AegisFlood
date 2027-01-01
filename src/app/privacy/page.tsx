import type { Metadata } from "next";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AegisFlood handles your data: simulations run in your browser, Telegram credentials are forwarded once and never stored, and there are no tracking cookies.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 text-sm leading-7 text-[#88857e]">
        <div className="border border-[#222220] bg-[#0e0e0e] p-6 sm:p-10 space-y-8">
          <header className="border-b border-[#222220] pb-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#ff4d00]">
              LEGAL // DATA MINIMIZATION
            </p>
            <h1 className="font-display font-black uppercase text-4xl sm:text-5xl text-[#f2efe9] mt-2">
              Privacy Policy
            </h1>
            <p className="mt-2 font-mono text-xs text-[#88857e]">
              Last updated: 2026-11-30 · Applies to AegisFlood (https://aegisflood.tanisheesh.in)
            </p>
          </header>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">
              1. Information We Process
            </h2>
            <p>
              AegisFlood is a stateless browser-side digital twin built with data minimization in
              mind. All hydrological simulations, Kalman filter tuning, Dijkstra evacuation routing,
              and CSV/JSON/.INO file exports run entirely in your browser memory without an account
              or database. If you voluntarily submit a Telegram Bot Token and Chat ID in{" "}
              <code className="text-[#f2efe9]">/playground</code> to test live alerts via{" "}
              <code className="text-[#f2efe9]">POST /api/telegram</code>, those credentials are
              forwarded transiently to the Telegram Bot API and are never stored, persisted, or
              logged by AegisFlood.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">
              2. Hosting &amp; Third-Party Processors
            </h2>
            <p>
              Standard infrastructure metadata (such as IP address, user agent, and request
              timestamps) may be processed temporarily by Vercel (hosting) strictly for security,
              edge delivery, and sliding-window API rate limiting (10 requests per 60 seconds on{" "}
              <code className="text-[#f2efe9]">/api/telegram</code>). When you trigger a live push
              with your own bot credentials, outbound requests are sent solely to{" "}
              <code className="text-[#f2efe9]">https://api.telegram.org</code>. We do not sell
              personal data or run third-party ad trackers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">
              3. Cookies &amp; Local Storage
            </h2>
            <p>
              AegisFlood does not set authentication cookies, advertising cookies, or cross-site
              tracking identifiers. Simulation state resets cleanly on page reload.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-base font-bold text-[#f2efe9] uppercase">
              4. Data Retention &amp; Contact
            </h2>
            <p>
              Because AegisFlood maintains no persistent user database, no personal profile data is
              retained. For any privacy inquiry, email{" "}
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
