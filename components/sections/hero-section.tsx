"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(window.scrollY / 600, 1);
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      setScrollProgress(eased);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const borderRadius = scrollProgress * 24;
  const initialHeight = typeof window !== "undefined" ? window.innerHeight : 800;
  const currentHeight = initialHeight - (initialHeight - 600) * scrollProgress;
  const horizontalPadding = scrollProgress * 48;

  return (
    <section className="relative -mt-20 overflow-hidden bg-[#064C50]">
      <div
        className="w-full"
        style={{
          paddingLeft: horizontalPadding,
          paddingRight: horizontalPadding,
          paddingTop: scrollProgress * 48,
          paddingBottom: scrollProgress * 48,
        }}
      >
        <div
          className="ayanmart-hero-frame relative w-full overflow-hidden bg-[#064C50]"
          style={{ height: currentHeight, borderRadius }}
        >
          <Image
            src="/images/ayanmart-hero.png"
            alt="Ayan Mart home, kitchen and everyday appliance collection"
            fill
            priority
            sizes="100vw"
            className={`ayanmart-hero-image object-cover transition-transform duration-1000 ${isVisible ? "scale-100" : "scale-105"}`}
          />
          <div className="ayanmart-hero-shade absolute inset-0" />

          <div className="ayanmart-hero-content absolute inset-0 z-10 flex flex-col items-start justify-center px-7 pb-10 pt-28 text-left sm:px-10 md:px-14 lg:px-20">
            <div className={`ayanmart-hero-copy w-full max-w-[620px] transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
              <p className="mb-4 font-body text-[10px] uppercase tracking-[0.24em] text-white/80 sm:text-xs">
                Everyday essentials · Thoughtful finds
              </p>
              <h1 className="font-display text-5xl italic leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[88px]">
                Shop confidently.
              </h1>
              <p className="mt-5 max-w-[470px] font-body text-sm leading-relaxed tracking-wide text-white/90 sm:text-base">
                Discover useful finds for your home, kitchen and everyday life, all in one place.
              </p>
              <div className="mt-8">
                <Link
                  href="#shop"
                  className="ayanmart-hero-cta inline-flex items-center justify-center gap-4 rounded-full bg-white px-6 py-3.5 font-body text-xs uppercase tracking-[0.16em] text-[#123F40] transition-transform duration-300 hover:scale-[1.03] sm:px-7 sm:py-4"
                >
                  Shop now
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F5F1]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
