import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-slate-100">1. Information We Collect</h2>
            <p>We collect the following information when you use our service:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Account Information:</strong> Name, email address, and profile
                picture from your Google account (via OAuth)
              </li>
              <li>
                <strong>Contest Data:</strong> Your predictions, justifications, and
                contest results
              </li>
              <li>
                <strong>Usage Data:</strong> Timestamps, IP addresses, and browser
                information for security and analytics
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">2. How We Use Your Information</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>To provide and maintain the contest service</li>
              <li>To evaluate predictions and determine winners</li>
              <li>To display leaderboards and statistics</li>
              <li>To send notifications about contest results and updates</li>
              <li>To ensure compliance with contest rules</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">3. Data Storage</h2>
            <p>
              Your data is stored securely in a PostgreSQL database. We use industry-standard
              security measures to protect your information. Data is retained as long as
              your account is active and for a reasonable period after account closure for
              legal and operational purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">4. Third-Party Services</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Google OAuth:</strong> We use Google for authentication. Google&apos;s
                privacy policy applies to the data they collect.
              </li>
              <li>
                <strong>Hosting:</strong> Our service is hosted on Vercel. Their privacy
                policy applies to infrastructure-related data.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">5. Public Information</h2>
            <p>
              The following information may be displayed publicly on leaderboards:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Your name (if provided) or email address</li>
              <li>Total wins, predictions, and accuracy statistics</li>
              <li>Daily contest results (if you win)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account and data</li>
              <li>Opt out of non-essential communications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">7. Cookies</h2>
            <p>
              We use session cookies for authentication. These are essential for the
              service to function and cannot be disabled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">8. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect
              your data against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">9. Children&apos;s Privacy</h2>
            <p>
              Our service is not intended for individuals under 18 years of age. We do not
              knowingly collect data from minors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">10. Changes to Privacy Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify users of
              significant changes via email or through the service.
            </p>
          </section>

          <section>
            <p className="text-sm text-slate-500">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}

