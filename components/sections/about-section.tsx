"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.12 });
  return (
    <section id="about" ref={ref} className="bg-[#F7F7F5] py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="font-body text-xs uppercase tracking-[0.18em] text-[#858585] mb-4">A little about us</p>
            <h2 className="font-body text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight mb-6">One place for the things you <span className="italic">actually use.</span></h2>
            <p className="font-body text-base text-[#737373] leading-relaxed mb-5">Ayan Mart brings together a varied selection of everyday products across kitchen, home, electronics, personal care, fashion, travel and family categories.</p>
            <p className="font-body text-base text-[#737373] leading-relaxed">Browse the catalogue, choose what interests you and contact the team to confirm current pricing, product details and availability before ordering.</p>
            <Link href="#shop" className="inline-flex mt-8 rounded-full bg-[#1A1A1A] px-7 py-3.5 text-sm font-body text-white hover:bg-[#3A3A3A] transition-colors">Browse Ayan Mart ↗</Link>
          </div>
          <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl transition-all duration-1000 delay-150 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <Image src="/images/ayanmart-categories/home-furniture.jpg" alt="Home and living products" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
