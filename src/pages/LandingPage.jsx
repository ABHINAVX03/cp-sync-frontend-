import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/common/Hero";
import Stats from "@/components/common/Stats";
import Features from "@/components/common/Features";
import HowItWorks from "@/components/common/HowItWorks";
import Footer from "@/components/layout/Footer";
import RequestAccess from "@/components/common/RequestAccess";

export default function LandingPage() {
  const [searchParams] = useSearchParams();
  const error = searchParams.get("error");
  const [dismissed, setDismissed] = useState(false);

  const errorMessage =
    error === "not_approved"
      ? "Your account hasn't been approved yet. If you've already requested access, we'll activate it soon. Otherwise, request access below."
      : error
        ? "Sign-in could not be completed. Please try again."
        : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      {errorMessage && !dismissed && (
        <div className="mx-auto w-full max-w-2xl px-6 pt-4">
          <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 px-5 py-4 flex items-center justify-between gap-3 text-sm text-yellow-300">
            <p>{errorMessage}</p>
            <button
              onClick={() => setDismissed(true)}
              className="shrink-0 text-yellow-200 hover:text-white underline text-xs"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
      <main className="flex-1">
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <RequestAccess />
      </main>
      <Footer />
    </div>
  );
}