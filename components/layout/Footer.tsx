import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-sky-400">
              StockContest
            </h3>
            <p className="text-sm text-slate-400">
              Daily skill-based stock prediction contest for Indian markets.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-200">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/legal/terms" className="hover:text-sky-400">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-sky-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/disclaimer" className="hover:text-sky-400">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/legal/skill-notice" className="hover:text-sky-400">
                  Skill-Based Notice
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-200">Contest</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Daily Prize: ₹300</li>
              <li>Submission: 9:00-9:30 AM IST</li>
              <li>Results: 4:00 PM IST</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-200">
              Contact
            </h4>
            <p className="text-sm text-slate-400">
              For support, please refer to the Terms & Conditions.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} StockContest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


