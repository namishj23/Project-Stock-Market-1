import "./../styles/globals.css";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SessionProvider } from "@/components/providers/SessionProvider";

export const metadata = {
  title: "Daily Stock Prediction Contest (India)",
  description:
    "Skill-based daily stock prediction contest for Indian traders and investors."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <SessionProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}


