"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu as MenuIcon, X, Flame } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalCount, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Craft", href: "#craft" },
    { label: "Specials", href: "#specials" },
    { label: "Shop", href: "#shop" },
    { label: "Menu", href: "#menu" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-md bg-[#0A0A0C]/85 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
            : "backdrop-blur-sm bg-[#0A0A0C]/50 border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Left: Minimalist SVG Burger Emblem + Brand Wordmark */}
          <Link
            href="#home"
            className="flex items-center space-x-3.5 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 p-2 flex items-center justify-center group-hover:border-amber-500/40 transition-all duration-300 shadow-inner">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-amber-400 group-hover:text-amber-300 transition-colors"
              >
                {/* Top bun */}
                <path d="M4 10a8 8 0 0 1 16 0H4z" />
                {/* Sesame seeds */}
                <circle cx="9" cy="7" r="0.75" fill="currentColor" stroke="none" />
                <circle cx="12" cy="5.5" r="0.75" fill="currentColor" stroke="none" />
                <circle cx="15" cy="7" r="0.75" fill="currentColor" stroke="none" />
                {/* Molten wave / cheese melt */}
                <path d="M3 13.5c1.5-1 3 1 4.5 0s3-1 4.5 0 3-1 4.5 0 3-1 4.5 0" stroke="currentColor" />
                {/* Patty */}
                <rect x="3" y="15" width="18" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.25" />
                {/* Bottom bun */}
                <path d="M4 19.5h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
              </svg>
              <div className="absolute inset-0 rounded-xl bg-amber-400/10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

           
          </Link>

          {/* Center/Right Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-300 hover:text-amber-400 transition-colors relative py-1 group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-amber-400 to-amber-200 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Right Action: Cart Button & Mobile Hamburger */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              onClick={toggleCart}
              className="relative p-2.5 rounded-xl bg-[#141418] hover:bg-[#1A1A22] border border-white/10 hover:border-amber-500/40 text-neutral-200 hover:text-white transition-all duration-200 group cursor-pointer"
              aria-label="Open order slip"
            >
              <ShoppingBag className="w-5 h-5 text-neutral-300 group-hover:text-amber-400 transition-colors" />
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-amber-500 text-black text-[11px] font-bold flex items-center justify-center font-mono shadow-[0_0_12px_rgba(245,158,11,0.6)]">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-[#141418] border border-white/10 text-neutral-300 hover:text-white transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/80 backdrop-blur-md md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="fixed top-20 left-0 right-0 z-30 bg-[#0E0E12] border-b border-white/10 px-6 py-6 md:hidden shadow-2xl space-y-4"
            >
              <div className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 text-sm font-semibold tracking-wider uppercase text-neutral-300 hover:text-amber-400 border-b border-white/5 transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-neutral-600 font-mono">0{navLinks.indexOf(link) + 1}</span>
                  </Link>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-neutral-400">
                <span className="flex items-center gap-1.5 text-amber-400">
                  <Flame className="w-4 h-4" /> Open Flame Kitchen
                </span>
                <span className="font-mono">Daily 11:30 - 23:00</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
