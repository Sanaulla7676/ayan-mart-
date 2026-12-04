"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#shop", label: "Shop" },
    { href: "#trending-products", label: "Trending" },
    { href: "#features", label: "Why Ayan Mart" },
    { href: "#about", label: "About" },
  ];

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-[100] px-4 pt-6">
      <nav className={`pointer-events-auto mx-auto max-w-5xl rounded-full border transition-all duration-500 ${mobileMenuOpen ? "rounded-2xl border-white/70 bg-white shadow-xl" : isScrolled ? "border-black/5 bg-white/90 shadow-lg shadow-black/5 backdrop-blur-xl" : "border-white/30 bg-white/15 shadow-sm backdrop-blur-md"}`}>
        <div className="flex h-14 items-center justify-between px-5 sm:px-7">
          <Link href="/" className={`font-display text-xl tracking-tight transition-colors ${isScrolled || mobileMenuOpen ? "text-[#1A1A1A]" : "text-white"}`}>
            Ayan Mart
          </Link>
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className={`font-body text-xs transition-colors ${isScrolled ? "text-[#333] hover:text-[#888]" : "text-white hover:text-white/70"}`}>
                {link.label}
              </Link>
            ))}
            <Link href="#shop" className="rounded-full bg-white px-5 py-2.5 font-body text-xs text-[#1A1A1A] transition-colors hover:bg-[#EEEEEE]">
              Shop now
            </Link>
          </div>
          <button type="button" className={`rounded-full p-2 md:hidden ${isScrolled || mobileMenuOpen ? "text-[#1A1A1A]" : "text-white"}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="rounded-b-2xl border-t border-[#EAEAEA] bg-white px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link key={link.label} href={link.href} className="font-body text-base text-[#1A1A1A]" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <Link href="#shop" onClick={() => setMobileMenuOpen(false)} className="rounded-full bg-[#1A1A1A] py-3 text-center font-body text-sm text-white">
                Shop now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
