import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-14 space-y-8 text-sm leading-relaxed text-muted-foreground">
        <div>
          <h1 className="text-3xl font-black text-foreground mb-2">Privacy Policy</h1>
          <p className="text-xs">Last updated: December 23, 2026</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">1. What CPSync Collects</h2>
          <p>
            When you sign in with Google, CPSync stores your Google account ID, name, email
            address, your selected contest platforms, and the Google OAuth access and refresh
            tokens required to manage contest events on your calendar. We also record which
            contest events have been synced to prevent duplicates.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">2. How We Use Google Data</h2>
          <p>
            CPSync requests Google Calendar access (<code>https://www.googleapis.com/auth/calendar</code>)
            solely to add upcoming competitive programming contests from Codeforces, LeetCode,
            CodeChef, and AtCoder to your primary Google Calendar, and to remove those synced
            events if you delete your account. CPSync does not read your unrelated calendar
            events, sell your data, or share it with third parties.
          </p>
          <p>
            CPSync&apos;s use and transfer of information received from Google APIs adheres to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noreferrer"
              className="text-primary underline"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">3. Security</h2>
          <p>
            Google OAuth access and refresh tokens are encrypted at rest using AES-256-GCM.
            Session authentication uses short-lived one-time authorization codes exchanged for
            signed JWTs. We never store your Google password.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">4. Data Control &amp; Deletion</h2>
          <p>
            You can pause daily automatic sync or permanently delete your account at any time
            from the Profile page. Deleting your account removes the calendar events created by
            CPSync and erases your user record, preferences, synced-event history, and access
            request record from our database. You can also revoke access anytime from your{" "}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noreferrer"
              className="text-primary underline"
            >
              Google Account permissions
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">5. Contact</h2>
          <p>
            If you have questions about this policy or your data, contact{" "}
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
