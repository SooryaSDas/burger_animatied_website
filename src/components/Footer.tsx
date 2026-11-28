import React from "react";
import Link from "next/link";
import { Flame } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Craft", href: "#craft" },
    { label: "Specials", href: "#specials" },
    { label: "Shop", href: "#shop" },
    { label: "Menu", href: "#menu" },
  ];

  return (
    <footer className="bg-[#070709] border-t border-white/10 text-[#F4F5F7] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          {/* Left Column: Brand Emblem & Wordmark */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="#home" className="flex items-center space-x-3.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 p-2 flex items-center justify-center group-hover:border-amber-500/40 transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-amber-400"
                >
                  <path d="M4 10a8 8 0 0 1 16 0H4z" />
                  <circle cx="9" cy="7" r="0.75" fill="currentColor" stroke="none" />
                  <circle cx="12" cy="5.5" r="0.75" fill="currentColor" stroke="none" />
                  <circle cx="15" cy="7" r="0.75" fill="currentColor" stroke="none" />
                  <path d="M3 13.5c1.5-1 3 1 4.5 0s3-1 4.5 0 3-1 4.5 0 3-1 4.5 0" stroke="currentColor" />
                  <rect x="3" y="15" width="18" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.25" />
                  <path d="M4 19.5h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-[0.2em] font-display text-white uppercase">
                  OBSIDIAN
                </span>
                <span className="text-[10px] tracking-[0.35em] text-neutral-400 uppercase font-sans">
                  BURGER CO. &bull; FLAME &amp; DUNK
                </span>
              </div>
            </Link>

            <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-sm">
              Artisanal open-hearth sears, 100% scratch reductions, and our signature
              theatrical cheese dunk. Engineered for lovers of primal fire and
              unapologetic richness.
            </p>

            <div className="flex items-center space-x-2 text-xs text-amber-400 font-mono">
              <Flame className="w-3.5 h-3.5" />
              <span>Hardwood Charcoal &bull; 850°F Hearth</span>
            </div>
          </div>

          {/* Center Column: Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-neutral-400 hover:text-amber-400 transition-colors uppercase tracking-wider font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Opening Hours & Direct Line */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase font-mono tracking-widest text-neutral-300 font-semibold">
              Flagship Kitchen
            </h4>
            <div className="space-y-2 text-xs text-neutral-400">
              <p className="text-white font-medium">442 Obsidian Way, Hearth Alley</p>
              <p>Mon – Thu: 11:30 AM – 10:30 PM</p>
              <p>Fri – Sat: 11:30 AM – Midnight</p>
              <p>Sunday: 12:00 PM – 10:00 PM</p>
              <p className="pt-2 text-amber-400 font-mono">slip@obsidianburger.com</p>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center space-x-4 text-xs font-mono text-neutral-400">
              <a
                href="#home"
                className="hover:text-amber-400 transition-colors"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <span className="text-neutral-700">&bull;</span>
              <a
                href="#home"
                className="hover:text-amber-400 transition-colors"
                aria-label="Twitter / X"
              >
                X / Twitter
              </a>
              <span className="text-neutral-700">&bull;</span>
              <a
                href="#home"
                className="hover:text-amber-400 transition-colors"
                aria-label="TikTok"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        {/* Clean Minimal Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 font-mono gap-4">
          <p>
            &copy; {new Date().getFullYear()} OBSIDIAN BURGER CO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6">
            <a href="#home" className="hover:text-neutral-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#home" className="hover:text-neutral-400 transition-colors">
              Terms of Sear
            </a>
            <a href="#home" className="hover:text-neutral-400 transition-colors">
              Kitchen Direct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
