"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";

type LeaderboardEntry = {
  rank: number;
  userId: string;
  userName: string | null;
  userEmail: string;
  totalWins: number;
  totalPredictions: number;
  accuracy: number;
};

type DailyWinner = {
  date: string;
  winnerName: string | null;
  winnerEmail: string;
  stockSymbol: string;
  direction: string;
  priceMovePct: number;
  prizeAmount: number;
};

export default function LeaderboardPage() {
  const [overallLeaderboard, setOverallLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [dailyWinners, setDailyWinners] = useState<DailyWinner[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(
    format(new Date(), "yyyy-MM-dd")
  );
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overall" | "daily">("overall");

  useEffect(() => {
    void fetchLeaderboard();
  }, [activeTab, selectedDate]);

  async function fetchLeaderboard() {
    setLoading(true);
    try {
      if (activeTab === "overall") {
        const res = await fetch("/api/leaderboard/overall");
        if (res.ok) {
          const data = await res.json();
          setOverallLeaderboard(data.leaderboard || []);
        }
      } else {
        const res = await fetch(`/api/leaderboard/daily?date=${selectedDate}`);
        if (res.ok) {
          const data = await res.json();
          setDailyWinners(data.winners || []);
        }
      }
    } catch (error) {
      console.error("Failed to fetch leaderboard:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Leaderboard</h1>

      <div className="mb-6 flex gap-2 border-b border-slate-800">
        <button
          onClick={() => setActiveTab("overall")}
          className={`px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "overall"
              ? "border-b-2 border-sky-500 text-sky-400"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Overall
        </button>
        <button
          onClick={() => setActiveTab("daily")}
          className={`px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "daily"
              ? "border-b-2 border-sky-500 text-sky-400"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          Daily Winners
        </button>
      </div>

      {activeTab === "overall" ? (
        <Card>
          <CardHeader>
            <CardTitle>Overall Leaderboard</CardTitle>
            <CardDescription>
              Ranked by total wins, then by accuracy percentage
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="py-8 text-center text-slate-400">Loading...</div>
            ) : overallLeaderboard.length === 0 ? (
              <div className="py-8 text-center text-slate-400">
                No leaderboard data available yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-400">
                        Rank
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-400">
                        Player
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-slate-400">
                        Wins
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-slate-400">
                        Predictions
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-slate-400">
                        Accuracy
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {overallLeaderboard.map((entry, idx) => (
                      <tr
                        key={entry.userId}
                        className={`border-b border-slate-800/50 ${
                          idx < 3 ? "bg-slate-900/40" : ""
                        }`}
                      >
                        <td className="px-4 py-3">
                          {entry.rank === 1 ? (
                            <span className="text-2xl">🥇</span>
                          ) : entry.rank === 2 ? (
                            <span className="text-2xl">🥈</span>
                          ) : entry.rank === 3 ? (
                            <span className="text-2xl">🥉</span>
                          ) : (
                            <span className="text-slate-400">#{entry.rank}</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-semibold">
                              {entry.userName || "Anonymous"}
                            </p>
                            <p className="text-xs text-slate-500">{entry.userEmail}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-sky-400">
                          {entry.totalWins}
                        </td>
                        <td className="px-4 py-3 text-right text-slate-400">
                          {entry.totalPredictions}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Badge variant="outline">
                            {entry.accuracy.toFixed(1)}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Winners</CardTitle>
              <CardDescription>View winners for a specific date</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="max-w-xs"
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Winners for {format(new Date(selectedDate), "MMM dd, yyyy")}</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="py-8 text-center text-slate-400">Loading...</div>
              ) : dailyWinners.length === 0 ? (
                <div className="py-8 text-center text-slate-400">
                  No winners for this date.
                </div>
              ) : (
                <div className="space-y-4">
                  {dailyWinners.map((winner, idx) => (
                    <div
                      key={idx}
                      className="rounded-md border border-slate-800 bg-slate-900/40 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">
                            {winner.winnerName || "Anonymous"}
                          </p>
                          <p className="text-sm text-slate-400">{winner.winnerEmail}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="success" className="mb-2">
                            ₹{winner.prizeAmount}
                          </Badge>
                          <p className="text-sm text-slate-400">
                            {winner.stockSymbol} - {winner.direction}
                          </p>
                          <p className="text-sm font-semibold text-green-400">
                            {winner.priceMovePct > 0 ? "+" : ""}
                            {winner.priceMovePct.toFixed(2)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}


