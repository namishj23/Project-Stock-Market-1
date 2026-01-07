import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Terms and Conditions</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-slate-100">1. Eligibility</h2>
            <p>
              This contest is open to individuals who are 18 years of age or older and
              residents of India. Participants must have a valid Google account to sign
              in. One account per person is allowed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">2. Contest Rules</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                One prediction per user per day is allowed during the submission window
                (9:00-9:30 AM IST).
              </li>
              <li>
                Predictions must be for NSE-listed stocks only.
              </li>
              <li>
                Justification must be at least 50 words explaining your prediction.
              </li>
              <li>
                Predictions are locked after submission and cannot be modified.
              </li>
              <li>
                Results are evaluated automatically at 4:00 PM IST based on open and
                close prices.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">3. Prize Structure</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Daily prize: ₹300 per trading day</li>
              <li>Monthly prize pool cap: ₹10,000</li>
              <li>
                Winner selection: The participant with the highest absolute move
                percentage (≥0.5% in predicted direction) wins.
              </li>
              <li>
                In case of ties, the earlier submission time wins.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">4. Skill-Based Contest</h2>
            <p>
              This is a skill-based educational contest. Outcomes depend on participant
              research, analysis, and prediction skills. This is not gambling or a game
              of chance.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">5. Prize Payout</h2>
            <p>
              Prize amounts will be credited to winners within 30 days of the contest
              date. Winners will be notified via email. Payouts are subject to
              verification of identity and compliance with these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">6. Disclaimers</h2>
            <p>
              This contest is for educational purposes only. It does not constitute
              investment advice. Past performance does not guarantee future results.
              Participants should not rely solely on this contest for investment
              decisions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">7. Prohibited Activities</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Creating multiple accounts</li>
              <li>Using automated scripts or bots</li>
              <li>Manipulating or attempting to manipulate stock prices</li>
              <li>Sharing account credentials</li>
              <li>Any fraudulent or illegal activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">8. Termination</h2>
            <p>
              We reserve the right to terminate or suspend accounts that violate these
              terms or engage in prohibited activities. Prize eligibility may be revoked
              for violations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">9. Limitation of Liability</h2>
            <p>
              We are not liable for any losses, damages, or claims arising from
              participation in this contest. Participants participate at their own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued
              participation constitutes acceptance of updated terms.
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


