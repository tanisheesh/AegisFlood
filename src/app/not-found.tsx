import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested AegisFlood telemetry route could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-center py-16">
        <div className="max-w-xl w-full border border-[#222220] bg-[#0e0e0e] p-6 sm:p-10 text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff4d00]">
            404 // TELEMETRY ROUTE NOT FOUND
          </p>
          <h1 className="font-display font-black uppercase text-4xl sm:text-5xl text-[#f2efe9]">
            THIS PAGE DOES NOT EXIST
          </h1>
          <p className="text-sm text-[#88857e] leading-relaxed">
            The link may be outdated or the sector route may have moved. Return to the main
            specification or launch the 5-node river basin digital twin.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="brutal-btn brutal-btn-primary">
              BACK TO HOME →
            </Link>
            <Link href="/playground" className="brutal-btn">
              OPEN BASIN TWIN →
            </Link>
            <a href="/api/health" className="brutal-btn">
              SYSTEM STATUS
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
