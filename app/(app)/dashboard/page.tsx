"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { format } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

type UserStats = {
  totalWins: number;
  totalPredictions: number;
  correctPredictions: number;
  accuracy: number;
};

type TodayPrediction = {
  id: number;
  stock: { symbol: string; name: string };
  direction: string;
  justification: string;
  isWin: boolean | null;
  priceMovePct: number | null;
};

type RecentResult = {
  date: string;
  stock: { symbol: string };
  direction: string;
  isWin: boolean | null;
  priceMovePct: number | null;
};

export default function DashboardPage() {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [todayPrediction, setTodayPrediction] = useState<TodayPrediction | null>(null);
  const [recentResults, setRecentResults] = useState<RecentResult[]>([]);
  const [isWindowOpen, setIsWindowOpen] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void fetchData();
    const interval = setInterval(() => {
      void updateTimeLeft();
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  async function fetchData() {
    try {
      const [statsRes, todayRes, recentRes] = await Promise.all([
        fetch("/api/user/me"),
        fetch("/api/prediction/today"),
        fetch("/api/prediction/recent"),
      ]);

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.user);
      }

      if (todayRes.ok) {
        const todayData = await todayRes.json();
        setTodayPrediction(todayData.prediction || null);
        setIsWindowOpen(todayData.isWindowOpen || false);
      }

      if (recentRes.ok) {
        const recentData = await recentRes.json();
        setRecentResults(recentData.results || []);
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }

  async function updateTimeLeft() {
    const now = new Date();
    const ist = formatInTimeZone(now, "Asia/Kolkata", "HH:mm:ss");
    const [hours, minutes] = ist.split(":").map(Number);

    if (hours < 9 || (hours === 9 && minutes < 30)) {
      const target = new Date(now);
      target.setUTCHours(3, 30, 0, 0); // 9:00 AM IST = 3:30 UTC
      if (now.getUTCHours() >= 3 && now.getUTCHours() < 3.5) {
        const diff = target.getTime() - now.getTime();
        if (diff > 0) {
          const mins = Math.floor(diff / 60000);
          const secs = Math.floor((diff % 60000) / 1000);
          setTimeLeft(`${mins}m ${secs}s`);
        } else {
          setTimeLeft("Open now!");
        }
      } else {
        setTimeLeft("Opens at 9:00 AM IST");
      }
    } else if (hours === 9 && minutes < 30) {
      const target = new Date(now);
      target.setUTCHours(4, 0, 0, 0); // 9:30 AM IST = 4:00 UTC
      const diff = target.getTime() - now.getTime();
      if (diff > 0) {
        const mins = Math.floor(diff / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        setTimeLeft(`${mins}m ${secs}s remaining`);
      } else {
        setTimeLeft("Window closed");
      }
    } else {
      setTimeLeft("Closed. Opens tomorrow at 9:00 AM IST");
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 rounded bg-slate-800" />
          <div className="h-32 rounded bg-slate-800" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Dashboard</h1>

      {/* Stats Grid */}
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Wins</CardDescription>
            <CardTitle className="text-3xl">{stats?.totalWins ?? 0}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Predictions</CardDescription>
            <CardTitle className="text-3xl">{stats?.totalPredictions ?? 0}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Correct Predictions</CardDescription>
            <CardTitle className="text-3xl">{stats?.correctPredictions ?? 0}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Accuracy</CardDescription>
            <CardTitle className="text-3xl">
              {stats?.accuracy ? `${stats.accuracy.toFixed(1)}%` : "0%"}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Today's Contest */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Today&apos;s Contest</CardTitle>
              <CardDescription>
                Submission window: 9:00-9:30 AM IST | Results: 4:00 PM IST
              </CardDescription>
            </div>
            {isWindowOpen !== null && (
              <Badge variant={isWindowOpen ? "success" : "outline"}>
                {isWindowOpen ? "Open" : "Closed"}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {todayPrediction ? (
            <div className="space-y-4">
              <Alert>
                <AlertDescription>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">
                        {todayPrediction.stock.symbol} - {todayPrediction.stock.name}
                      </p>
                      <p className="text-sm text-slate-400">
                        Direction: {todayPrediction.direction}
                      </p>
                      {todayPrediction.isWin !== null && (
                        <p className="mt-2 text-sm">
                          Result:{" "}
                          <Badge variant={todayPrediction.isWin ? "success" : "destructive"}>
                            {todayPrediction.isWin ? "Win" : "Loss"}
                          </Badge>
                          {todayPrediction.priceMovePct !== null && (
                            <span className="ml-2">
                              ({todayPrediction.priceMovePct > 0 ? "+" : ""}
                              {todayPrediction.priceMovePct.toFixed(2)}%)
                            </span>
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
              <Button asChild variant="outline">
                <Link href="/prediction">View Details</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-slate-400">
                {isWindowOpen
                  ? `Time remaining: ${timeLeft || "Submit now!"}`
                  : timeLeft || "Window closed"}
              </p>
              {isWindowOpen ? (
                <Button asChild>
                  <Link href="/prediction">Submit Prediction</Link>
                </Button>
              ) : (
                <p className="text-xs text-slate-500">
                  The submission window opens at 9:00 AM IST on trading days.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Results */}
      {recentResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Results</CardTitle>
            <CardDescription>Your last 7 predictions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentResults.map((result, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-md border border-slate-800 p-3"
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-semibold">{result.stock.symbol}</p>
                      <p className="text-xs text-slate-400">
                        {format(new Date(result.date), "MMM dd, yyyy")}
                      </p>
                    </div>
                    <Badge variant="outline">{result.direction}</Badge>
                  </div>
                  <div className="text-right">
                    {result.isWin !== null ? (
                      <>
                        <Badge variant={result.isWin ? "success" : "destructive"}>
                          {result.isWin ? "Win" : "Loss"}
                        </Badge>
                        {result.priceMovePct !== null && (
                          <p className="mt-1 text-xs text-slate-400">
                            {result.priceMovePct > 0 ? "+" : ""}
                            {result.priceMovePct.toFixed(2)}%
                          </p>
                        )}
                      </>
                    ) : (
                      <Badge variant="outline">Pending</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
