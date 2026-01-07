"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-sky-400">
          StockContest
        </Link>
        <div className="flex items-center gap-4">
          {status === "loading" ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-slate-700" />
          ) : session ? (
            <>
              <Link
                href="/dashboard"
                className="text-sm text-slate-300 hover:text-sky-400"
              >
                Dashboard
              </Link>
              <Link
                href="/prediction"
                className="text-sm text-slate-300 hover:text-sky-400"
              >
                Prediction
              </Link>
              <Link
                href="/leaderboard"
                className="text-sm text-slate-300 hover:text-sky-400"
              >
                Leaderboard
              </Link>
              <Link
                href="/profile"
                className="text-sm text-slate-300 hover:text-sky-400"
              >
                Profile
              </Link>
              <div className="flex items-center gap-3">
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    className="h-8 w-8 rounded-full"
                  />
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signOut()}
                >
                  Sign Out
                </Button>
              </div>
            </>
          ) : (
            <Button 
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })} 
              size="sm"
            >
              Sign In
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}


