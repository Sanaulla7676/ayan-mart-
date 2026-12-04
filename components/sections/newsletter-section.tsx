"use client";

import Link from "next/link";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function NewsletterSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.15 });
  const whatsappUrl = "https://wa.me/917760576805?text=" + encodeURIComponent("Hi Ayan Mart, I would like to know about your products and current offers.");
  return (
    <section ref={ref} className="bg-[#1A1A1A] py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className={`max-w-[1100px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="max-w-2xl">
          <p className="font-body text-xs uppercase tracking-[0.18em] text-white/50 mb-4">Need help choosing?</p>
          <h2 className="font-body text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">Let’s find what you need.</h2>
          <p className="font-body text-sm sm:text-base text-white/65 mt-5 leading-relaxed max-w-xl">Contact Ayan Mart to ask about products, current prices, stock and delivery details before placing your order.</p>
        </div>
        <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center justify-center gap-3 rounded-full bg-white text-[#1A1A1A] px-7 py-4 text-sm font-medium font-body hover:bg-[#EDEDED] transition-colors">
          <MessageCircle className="w-4 h-4" /> Chat on WhatsApp <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
