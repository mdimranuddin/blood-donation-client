"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;

  return (
    <footer className="border-t border-base-300 bg-base-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-2xl font-bold">
            <span className="text-primary">Hemo</span>ra
          </p>
          <p className="mt-3 text-sm opacity-70 max-w-xs">
            Every connection can save a life. A blood donation platform for Bangladesh.
          </p>
        </div>

        <div>
          <p className="font-semibold mb-3">Quick links</p>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/donation-requests" className="hover:text-primary">Donation requests</Link></li>
            <li><Link href="/search" className="hover:text-primary">Search donors</Link></li>
            <li><Link href="/funding" className="hover:text-primary">Funding</Link></li>
            <li><Link href="/#contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-3">Follow us</p>
          <div className="flex items-center gap-4 text-sm opacity-80">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-primary">Facebook</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="border-t border-base-300 py-4 text-center text-xs opacity-60">
        &copy; {new Date().getFullYear()} HEMORA. All rights reserved.
      </div>
    </footer>
  );
}
