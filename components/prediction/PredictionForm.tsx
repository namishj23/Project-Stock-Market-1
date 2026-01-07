"use client";

import { useEffect, useState } from "react";
import { Direction } from "@prisma/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";

type Stock = {
  id: number;
  symbol: string;
  name: string;
};

type TodayPrediction = {
  id: number;
  stock: Stock;
  direction: Direction;
  justification: string;
  isWin: boolean | null;
  priceMovePct: number | null;
};

export default function PredictionForm() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [filteredStocks, setFilteredStocks] = useState<Stock[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [stockId, setStockId] = useState<number | null>(null);
  const [direction, setDirection] = useState<Direction | null>(null);
  const [justification, setJustification] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedPrediction, setSubmittedPrediction] =
    useState<TodayPrediction | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isWindowOpen, setIsWindowOpen] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    void fetch("/api/stocks/list")
      .then((r) => r.json())
      .then((data) => {
        const stockList = data.stocks ?? [];
        setStocks(stockList);
        setFilteredStocks(stockList);
      })
      .catch(() => setStocks([]));

    void fetch("/api/prediction/today")
      .then((r) => r.json())
      .then((data) => {
        setIsWindowOpen(data.isWindowOpen ?? false);
        if (data.prediction) {
          setSubmittedPrediction(data.prediction);
        }
      })
      .catch(() => setIsWindowOpen(false));

    const interval = setInterval(() => {
      const now = new Date();
      const istHour = (now.getUTCHours() + 5.5) % 24;
      const istMin = (now.getUTCMinutes() + 30) % 60;
      
      if (istHour === 9 && istMin < 30) {
        const remaining = 30 - istMin;
        setTimeLeft(`${remaining} minutes remaining`);
      } else {
        setTimeLeft("");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredStocks(stocks);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredStocks(
        stocks.filter(
          (s) =>
            s.symbol.toLowerCase().includes(query) ||
            s.name.toLowerCase().includes(query)
        )
      );
    }
  }, [searchQuery, stocks]);

  const wordCount = justification.trim().split(/\s+/).filter(Boolean).length;
  const canSubmit =
    isWindowOpen &&
    !submittedPrediction &&
    stockId &&
    direction &&
    wordCount >= 50 &&
    !submitting;

  const selectedStock = stocks.find((s) => s.id === stockId);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/prediction/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stockId, direction, justification }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error ?? "Failed to submit prediction.");
      } else {
        setSubmittedPrediction(data.prediction);
        setMessage("Prediction submitted and locked for today.");
      }
    } catch {
      setMessage("Network error while submitting prediction.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedPrediction) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Prediction (Locked)</CardTitle>
          <CardDescription>
            Your prediction has been submitted and locked for today.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md border border-slate-800 bg-slate-900/40 p-4">
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="outline">{submittedPrediction.stock.symbol}</Badge>
              <span className="text-sm text-slate-400">
                {submittedPrediction.stock.name}
              </span>
            </div>
            <div className="mb-4">
              <p className="text-sm text-slate-400">Direction</p>
              <Badge
                variant={submittedPrediction.direction === "UP" ? "success" : "destructive"}
                className="mt-1"
              >
                {submittedPrediction.direction}
              </Badge>
            </div>
            <div>
              <p className="mb-2 text-sm text-slate-400">Justification</p>
              <p className="whitespace-pre-line text-sm text-slate-300">
                {submittedPrediction.justification}
              </p>
            </div>
            {submittedPrediction.isWin !== null && (
              <div className="mt-4">
                <p className="text-sm text-slate-400">Result</p>
                <Badge
                  variant={submittedPrediction.isWin ? "success" : "destructive"}
                  className="mt-1"
                >
                  {submittedPrediction.isWin ? "Win" : "Loss"}
                </Badge>
                {submittedPrediction.priceMovePct !== null && (
                  <span className="ml-2 text-sm text-slate-300">
                    ({submittedPrediction.priceMovePct > 0 ? "+" : ""}
                    {submittedPrediction.priceMovePct.toFixed(2)}%)
                  </span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isWindowOpen === false) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Submission Window Closed</CardTitle>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertDescription>
              The prediction window is closed. You can submit between{" "}
              <span className="font-semibold">9:00–9:30 AM IST</span> on trading days.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Your Prediction</CardTitle>
        <CardDescription>
          {timeLeft && <span className="text-sky-400">{timeLeft}</span>}
          {!timeLeft && "Choose an NSE stock, select direction, and justify your view."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-200">Search Stock</label>
            <Input
              type="text"
              placeholder="Search by symbol or name (e.g., RELIANCE, TCS)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="max-h-48 overflow-y-auto rounded-md border border-slate-800">
              {filteredStocks.length === 0 ? (
                <p className="p-4 text-center text-sm text-slate-500">
                  No stocks found
                </p>
              ) : (
                filteredStocks.slice(0, 50).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setStockId(s.id);
                      setSearchQuery(`${s.symbol} - ${s.name}`);
                    }}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-800 ${
                      stockId === s.id
                        ? "bg-sky-900/50 text-sky-400"
                        : "text-slate-300"
                    }`}
                  >
                    <span className="font-semibold">{s.symbol}</span> - {s.name}
                  </button>
                ))
              )}
            </div>
            {selectedStock && (
              <p className="text-xs text-slate-400">
                Selected: <span className="font-semibold">{selectedStock.symbol}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-200">Direction</label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setDirection("UP")}
                className={`flex-1 rounded-md border-2 px-4 py-3 text-sm font-semibold transition-colors ${
                  direction === "UP"
                    ? "border-green-500 bg-green-600/20 text-green-400"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                }`}
              >
                📈 UP
              </button>
              <button
                type="button"
                onClick={() => setDirection("DOWN")}
                className={`flex-1 rounded-md border-2 px-4 py-3 text-sm font-semibold transition-colors ${
                  direction === "DOWN"
                    ? "border-red-500 bg-red-600/20 text-red-400"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                }`}
              >
                📉 DOWN
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-200">
              Justification (minimum 50 words)
            </label>
            <textarea
              className="h-32 w-full rounded-md border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              placeholder="Explain your thesis based on fundamentals, technical analysis, news, or market sentiment. Minimum 50 words required."
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-500">
                Word count: <span className={wordCount >= 50 ? "text-green-400" : "text-red-400"}>
                  {wordCount}
                </span> / 50
              </p>
              {wordCount < 50 && (
                <p className="text-xs text-red-400">
                  {50 - wordCount} more words needed
                </p>
              )}
            </div>
          </div>

          {message && (
            <Alert variant={message.includes("error") ? "destructive" : "default"}>
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" disabled={!canSubmit} className="w-full" size="lg">
            {submitting ? "Submitting..." : "Submit Prediction"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
