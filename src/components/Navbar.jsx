"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "About" },
    { href: "/research-grants/", label: "Research & Grants" },
    { href: "/software-tools/", label: "Software & Servers" },
    { href: "/publications/", label: "Publications" },
    { href: "/teaching/", label: "Teaching" },
    { href: "/blog/", label: "Guides" },
    { href: "/contact/", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-xs">
      {/* Top Computational Biology & Open-Source Impact Strip */}
      <div className="border-b border-sky-100/90 bg-white/95 backdrop-blur-md py-1.5 px-6 text-xs font-mono">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#138808]" />
            </span>
            <span className="font-bold text-slate-800 tracking-tight text-[11px] sm:text-xs truncate">
              GENOMICS &bull; AI &amp; ML &bull; SYSTEMS NETWORKS &bull; WEB SERVERS
            </span>
            <span className="hidden xl:inline text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 text-[11px]">
              Multi-Omics &bull; Protein LLMs &bull; Open Databases
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-600 text-[11px] sm:text-xs shrink-0">
            <span className="hidden md:inline text-slate-400">Open-Source Reach:</span>
            <span className="font-bold text-sky-900 bg-sky-100/70 px-2 py-0.5 rounded border border-sky-200 font-mono-nums">
              10 Tools &bull; 19 Servers &bull; 24,000+ Users
            </span>
          </div>
        </div>
      </div>

      {/* Main Clean Navbar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-sky-100/80">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between gap-4">
          {/* Brand Logo with Portrait */}
          <Link href="/" className="flex items-center gap-3 group text-decoration-none shrink-0">
            <img
              src="/naveen_duhan_portrait.png"
              alt="Dr. Naveen Duhan"
              className="w-11 h-11 rounded-full object-cover border-2 border-sky-300 shadow-sm group-hover:scale-105 group-hover:border-sky-600 transition ring-2 ring-sky-100"
            />
            <div>
              <div className="font-display font-bold text-slate-900 text-base tracking-tight leading-none group-hover:text-sky-700 transition">
                Naveen Duhan, <span className="font-normal text-sky-600">Ph.D.</span>
              </div>
              <div className="text-[12px] text-slate-500 font-medium mt-1">
                Computational Biologist
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href.replace(/\/$/, "")));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isActive ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Button & Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/Naveen_Duhan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient text-xs sm:text-sm py-2 px-3.5 text-decoration-none"
            >
              <span>CV [PDF]</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
            </a>

            {/* Mobile/Tablet Hamburger Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg bg-sky-50 text-slate-700 hover:bg-sky-100 transition border border-sky-100"
              aria-label="Toggle Navigation Menu"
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

        {/* Mobile/Tablet Dropdown Menu */}
        {mobileOpen && (
          <div className="lg:hidden px-6 py-4 border-t border-sky-100 bg-white/98 space-y-1.5 font-mono text-xs shadow-lg">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href.replace(/\/$/, "")));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 px-3 rounded-lg transition ${
                    isActive
                      ? "bg-sky-50 text-sky-800 font-bold border border-sky-200/70"
                      : "text-slate-700 hover:bg-slate-50 hover:text-sky-700 font-semibold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
