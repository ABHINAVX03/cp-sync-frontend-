import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-14 space-y-8 text-sm leading-relaxed text-muted-foreground">
        <div>
          <h1 className="text-3xl font-black text-foreground mb-2">Terms of Service</h1>
          <p className="text-xs">Last updated: December 23, 2026</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">1. Service Description</h2>
          <p>
            CPSync is a free tool that fetches publicly listed competitive programming contests
            from Codeforces, LeetCode, CodeChef, and AtCoder and adds selected events to your
            Google Calendar.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">2. Accuracy &amp; Availability</h2>
          <p>
            Contest schedules are fetched from third-party platforms and may occasionally change,
            be delayed, or fail to sync. CPSync is provided &ldquo;as is&rdquo; without warranties
            of uninterrupted availability or accuracy. Always confirm start times on the host
            platform.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">3. Your Account</h2>
          <p>
            You are responsible for managing the permissions granted to CPSync in your Google
            Account. You may pause syncing or delete your account at any time from the Profile
            page.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">4. Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a href="mailto:guptaabhinav697@gmail.com" className="text-primary underline">
              guptaabhinav697@gmail.com
            </a>
            .
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
