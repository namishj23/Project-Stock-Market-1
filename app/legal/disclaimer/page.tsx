import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Disclaimer</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>
              <strong>Important:</strong> This contest is for educational purposes only
              and does not constitute investment advice, financial advice, or
              recommendations to buy or sell any securities.
            </AlertDescription>
          </Alert>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">No Investment Advice</h2>
            <p>
              The predictions, analysis, and information provided in this contest are
              for educational and entertainment purposes only. They should not be construed
              as investment advice, financial planning advice, or recommendations to buy,
              sell, or hold any securities.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Not Financial Services</h2>
            <p>
              This platform is not a registered investment advisor, broker-dealer, or
              financial services provider. We do not provide personalized investment
              advice or manage portfolios.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Risk Warning</h2>
            <p>
              Stock market investments carry inherent risks, including the potential loss
              of principal. Past performance does not guarantee future results. You should
              never invest more than you can afford to lose.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">No Guarantees</h2>
            <p>
              We make no representations or warranties regarding the accuracy,
              completeness, or reliability of any information provided in this contest.
              Stock prices are volatile and can change rapidly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Educational Purpose</h2>
            <p>
              This contest is designed as an educational tool to help participants learn
              about stock market analysis, research, and prediction. It is not intended to
              be used as the sole basis for making investment decisions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Consult Professionals</h2>
            <p>
              Before making any investment decisions, you should consult with qualified
              financial advisors, conduct your own research, and consider your financial
              situation, risk tolerance, and investment objectives.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Limitation of Liability</h2>
            <p>
              We are not liable for any losses, damages, or claims arising from your use
              of this service or any investment decisions made based on information from
              this contest. Participants use this service at their own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Regulatory Compliance</h2>
            <p>
              This contest operates as a skill-based game and complies with applicable
              Indian laws. It is not a gambling activity or game of chance. Participants
              must comply with all applicable laws and regulations.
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

