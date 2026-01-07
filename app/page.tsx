import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <Badge variant="outline" className="mb-4">
          Skill-Based Contest
        </Badge>
        <h1 className="mb-6 text-5xl font-bold tracking-tight text-slate-50 sm:text-6xl">
          Daily Stock Prediction
          <span className="block text-sky-400">Contest (India)</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300">
          Predict the intraday direction of NSE stocks, justify your view with research,
          and win <span className="font-semibold text-sky-400">₹300</span> every trading day.
          One prediction per user per day. Results evaluated at market close.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/dashboard">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/leaderboard">View Leaderboard</Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mb-16 grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">📊</span>
              Daily Contest
            </CardTitle>
            <CardDescription>
              Submit your prediction between 9:00-9:30 AM IST
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-400">
              One prediction per user per day. Choose any NSE stock and predict whether
              it will close UP or DOWN from the open price.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">💰</span>
              ₹300 Daily Prize
            </CardTitle>
            <CardDescription>
              Win if your prediction moves ≥0.5% in the right direction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-400">
              The participant with the highest absolute move percentage wins. Results
              are evaluated automatically at 4:00 PM IST.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              Skill-Based
            </CardTitle>
            <CardDescription>
              Justify your prediction with at least 50 words
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-400">
              This is an educational contest based on research and analysis, not
              gambling. Participants must be 18+ years old.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* How It Works */}
      <section className="mb-16">
        <h2 className="mb-8 text-center text-3xl font-bold">How It Works</h2>
        <div className="mx-auto max-w-3xl space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 text-sm font-bold">
                  1
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Sign In with Google</h3>
                  <p className="text-sm text-slate-400">
                    Create your account using Google OAuth. One account per person.
                    Must be 18+ years old.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 text-sm font-bold">
                  2
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Submit Your Prediction</h3>
                  <p className="text-sm text-slate-400">
                    Between 9:00-9:30 AM IST, select an NSE stock, choose UP or DOWN,
                    and write a justification of at least 50 words explaining your view.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 text-sm font-bold">
                  3
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Wait for Results</h3>
                  <p className="text-sm text-slate-400">
                    At 4:00 PM IST, we evaluate all predictions. If your stock moved
                    at least 0.5% in your predicted direction, you&apos;re eligible to win.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 text-sm font-bold">
                  4
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Win &amp; Track</h3>
                  <p className="text-sm text-slate-400">
                    The participant with the highest absolute move percentage wins ₹300.
                    Track your wins, accuracy, and rank on the leaderboard.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <Card className="bg-gradient-to-br from-sky-900/50 to-slate-900/50">
          <CardHeader>
            <CardTitle className="text-2xl">Ready to Start?</CardTitle>
            <CardDescription className="text-slate-300">
              Join the daily contest and test your stock prediction skills
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild size="lg">
              <Link href="/dashboard">Enter Contest Now</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
