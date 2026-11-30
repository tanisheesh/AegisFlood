"use client";

import Link from "next/link";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-center py-16">
        <div className="max-w-xl w-full border border-[#ff2a2a] bg-[#0e0e0e] p-6 sm:p-10 text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff6b6b]">
            500 // APPLICATION FAULT
          </p>
          <h1 className="font-display font-black uppercase text-4xl sm:text-5xl text-[#f2efe9]">
            SOMETHING WENT WRONG
          </h1>
          <p className="text-sm text-[#88857e] leading-relaxed">
            An unexpected error interrupted this view. You can safely reset the simulation view or
            return to the homepage.
          </p>
          {error.digest ? (
            <p className="font-mono text-xs text-[#88857e]">Reference: {error.digest}</p>
          ) : null}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={reset} className="brutal-btn brutal-btn-primary">
              TRY AGAIN
            </button>
            <Link href="/" className="brutal-btn">
              BACK TO HOME →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
