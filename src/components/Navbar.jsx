"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/research-grants/", label: "Research" },
    { href: "/software-tools/", label: "Software & Databases" },
    { href: "/publications/", label: "Publications" },
    { href: "/teaching/", label: "Teaching" },
    { href: "/blog/", label: "Notes" },
    { href: "/contact/", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0F2744] text-white border-b border-[#1B3A5C]">
      <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand & Navigation Tabs (matching PySeqRNA top bar) */}
        <div className="flex items-center gap-6 min-w-0">
          <Link
            href="/"
            className="font-semibold text-[15.5px] tracking-tight text-white hover:text-[#E2E8F0] transition-colors shrink-0 text-decoration-none"
          >
            Naveen Duhan, Ph.D.
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href.replace(/\/$/, "")));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-[5px] text-[13.5px] transition-colors text-decoration-none whitespace-nowrap ${
                    isActive
                      ? "bg-[#2980B9] text-white font-medium"
                      : "text-[#CBD5E1] hover:text-white hover:bg-white/10 font-normal"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: CV Link & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/Naveen_Duhan_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-[5px] border border-white/25 hover:border-white/50 hover:bg-white/10 text-white text-[13px] font-medium transition-colors text-decoration-none"
          >
            CV (PDF)
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1.5 rounded-[5px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden px-5 py-3 bg-[#0F2744] border-t border-[#1B3A5C] space-y-1">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname?.startsWith(link.href.replace(/\/$/, "")));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-2 px-3 rounded-[5px] text-[13.5px] transition-colors text-decoration-none ${
                  isActive
                    ? "bg-[#2980B9] text-white font-medium"
                    : "text-[#CBD5E1] hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
