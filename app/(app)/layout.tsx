import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await auth();
  
  if (!session) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="text-sm font-semibold text-sky-400">
            Stock Contest
          </Link>
          <nav className="flex gap-4 text-xs text-slate-300">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/prediction">Prediction</Link>
            <Link href="/leaderboard">Leaderboard</Link>
            <Link href="/profile">Profile</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 px-4 py-6">
        {children}
      </main>
      <footer className="border-t border-slate-800 py-4 text-center text-[11px] text-slate-500">
        <p>
          This is a skill-based educational contest. No investment advice. See{" "}
          <Link href="/legal/disclaimer" className="underline">
            Disclaimer
          </Link>
          .
        </p>
      </footer>
    </div>
  );
}
