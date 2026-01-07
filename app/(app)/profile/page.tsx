"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

type UserProfile = {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  totalWins: number;
  totalPredictions: number;
  correctPredictions: number;
  accuracy: number;
  is18PlusConfirmed: boolean;
};

type PredictionHistory = {
  id: number;
  date: string;
  stock: { symbol: string; name: string };
  direction: string;
  isWin: boolean | null;
  priceMovePct: number | null;
  justification: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [history, setHistory] = useState<PredictionHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void fetchProfile();
    void fetchHistory();
  }, []);

  async function fetchProfile() {
    try {
      const res = await fetch("/api/user/me");
      if (res.ok) {
        const data = await res.json();
        setProfile(data.user);
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchHistory() {
    try {
      const res = await fetch("/api/prediction/history");
      if (res.ok) {
        const data = await res.json();
        setHistory(data.predictions || []);
      }
    } catch (error) {
      console.error("Failed to fetch history:", error);
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 rounded bg-slate-800" />
          <div className="h-64 rounded bg-slate-800" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-slate-400">Failed to load profile.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Profile</h1>

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.image && (
              <img
                src={profile.image}
                alt={profile.name || "User"}
                className="h-20 w-20 rounded-full"
              />
            )}
            <div>
              <p className="text-sm text-slate-400">Name</p>
              <p className="font-semibold">{profile.name || "Not set"}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Email</p>
              <p className="font-semibold">{profile.email}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Age Verification</p>
              <Badge variant={profile.is18PlusConfirmed ? "success" : "destructive"}>
                {profile.is18PlusConfirmed ? "Verified (18+)" : "Not Verified"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-400">Total Wins</p>
                <p className="text-2xl font-bold text-sky-400">{profile.totalWins}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Total Predictions</p>
                <p className="text-2xl font-bold">{profile.totalPredictions}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Correct</p>
                <p className="text-2xl font-bold text-green-400">
                  {profile.correctPredictions}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Accuracy</p>
                <p className="text-2xl font-bold text-sky-400">
                  {profile.accuracy.toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Prediction History</CardTitle>
          <CardDescription>Your complete prediction history</CardDescription>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="py-8 text-center text-slate-400">
              No predictions yet. Start predicting to see your history here!
            </p>
          ) : (
            <div className="space-y-4">
              {history.map((pred) => (
                <div
                  key={pred.id}
                  className="rounded-md border border-slate-800 bg-slate-900/40 p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{pred.stock.symbol}</Badge>
                        <span className="text-sm text-slate-400">{pred.stock.name}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {format(new Date(pred.date), "MMM dd, yyyy")}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          pred.direction === "UP" ? "success" : "destructive"
                        }
                      >
                        {pred.direction}
                      </Badge>
                      {pred.isWin !== null && (
                        <Badge
                          variant={pred.isWin ? "success" : "destructive"}
                          className="ml-2"
                        >
                          {pred.isWin ? "Win" : "Loss"}
                        </Badge>
                      )}
                      {pred.priceMovePct !== null && (
                        <p className="mt-1 text-sm text-slate-400">
                          {pred.priceMovePct > 0 ? "+" : ""}
                          {pred.priceMovePct.toFixed(2)}%
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{pred.justification}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}


