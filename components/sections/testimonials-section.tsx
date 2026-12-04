"use client";

import Link from "next/link";
import { MessageCircle, PackageCheck, SearchCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  { icon: SearchCheck, title: "Browse the catalogue", text: "Explore departments and select the products you are interested in." },
  { icon: MessageCircle, title: "Send your selection", text: "Share your cart with Ayan Mart through WhatsApp to discuss your order." },
  { icon: PackageCheck, title: "Confirm the details", text: "Check the final price, stock, product variant and delivery details before proceeding." },
];

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.12 });
  return (
    <section id="testimonials" ref={ref} className="bg-white py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className={`max-w-3xl mx-auto text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="font-body text-xs uppercase tracking-[0.18em] text-[#858585] mb-3">How ordering works</p>
          <h2 className="font-body text-4xl sm:text-5xl text-[#1A1A1A]">From browsing to order, made simple.</h2>
          <p className="font-body text-sm sm:text-base text-[#737373] mt-4 leading-relaxed">A clear way to choose your items and confirm the details directly with the team.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className={`rounded-2xl border border-[#E8E8E5] p-7 lg:p-9 bg-[#FAFAF8] transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${index * 100}ms` }}>
              <span className="flex w-12 h-12 items-center justify-center rounded-full bg-white border border-[#E7E7E4]"><Icon className="w-5 h-5 text-[#222]" strokeWidth={1.5} /></span>
              <p className="font-body text-xs text-[#999] tracking-[0.15em] mt-8 mb-3">STEP 0{index + 1}</p>
              <h3 className="font-body text-2xl text-[#1A1A1A] mb-3">{title}</h3>
              <p className="font-body text-sm text-[#737373] leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
        <div className="text-center mt-10"><Link href="#shop" className="inline-flex rounded-full bg-[#1A1A1A] px-7 py-3.5 text-sm font-body text-white hover:bg-[#3A3A3A] transition-colors">Start exploring ↗</Link></div>
      </div>
    </section>
  );
}
