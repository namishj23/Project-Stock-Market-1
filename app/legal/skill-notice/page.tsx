import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SkillNoticePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Skill-Based Contest Notice</CardTitle>
          <Badge variant="success" className="mt-2 w-fit">
            This is a Game of Skill
          </Badge>
        </CardHeader>
        <CardContent className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-slate-100">Nature of the Contest</h2>
            <p>
              This daily stock prediction contest is a <strong>skill-based game</strong>{" "}
              as defined under Indian law. The outcome depends primarily on the
              participant&apos;s knowledge, research, analytical abilities, and prediction
              skills rather than chance or luck.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Skill Elements</h2>
            <p>The contest requires participants to demonstrate the following skills:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Market Analysis:</strong> Understanding of stock market trends,
                technical indicators, and fundamental analysis
              </li>
              <li>
                <strong>Research:</strong> Ability to research and analyze company
                fundamentals, news, and market sentiment
              </li>
              <li>
                <strong>Strategic Thinking:</strong> Making informed predictions based on
                data and analysis
              </li>
              <li>
                <strong>Justification:</strong> Articulating a well-reasoned explanation
                (minimum 50 words) for the prediction
              </li>
              <li>
                <strong>Timing:</strong> Submitting predictions within the designated
                window (9:00-9:30 AM IST)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Not a Game of Chance</h2>
            <p>
              This contest is <strong>not</strong> a game of chance, lottery, or gambling.
              Success is determined by:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>The quality of research and analysis</li>
              <li>Understanding of market dynamics</li>
              <li>Ability to interpret technical and fundamental indicators</li>
              <li>Strategic selection of stocks and directions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Winner Selection Criteria</h2>
            <p>
              Winners are selected based on objective, skill-based criteria:
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                The prediction must be correct (stock moves ≥0.5% in predicted direction)
              </li>
              <li>
                Among correct predictions, the participant with the highest absolute move
                percentage wins
              </li>
              <li>
                In case of ties, the earlier submission time determines the winner
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Legal Status</h2>
            <p>
              Under Indian law, games of skill are legal and distinct from games of chance
              (gambling). This contest qualifies as a game of skill because:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Success requires knowledge, research, and analytical skills</li>
              <li>Outcomes are determined by participant skill, not random chance</li>
              <li>The contest has educational value and promotes learning</li>
              <li>Winners are selected based on objective, skill-based criteria</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Educational Purpose</h2>
            <p>
              This contest is designed to educate participants about stock market analysis,
              research methodologies, and prediction strategies. It encourages learning and
              skill development in financial markets.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-100">Compliance</h2>
            <p>
              This contest operates in compliance with applicable Indian laws governing
              games of skill. We maintain records and documentation to demonstrate the
              skill-based nature of the contest.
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

