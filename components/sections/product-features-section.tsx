"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Boxes, MessageCircle, Search } from "lucide-react";

const features = [
  { icon: Boxes, number: "01", title: "A wide mix of essentials", description: "Browse kitchenware, home utilities, electronics, fashion accessories, travel items and more in one catalogue." },
  { icon: Search, number: "02", title: "Explore before you order", description: "Check product categories and available options, then ask the team to confirm the exact model, colour, size and current stock." },
  { icon: MessageCircle, number: "03", title: "Simple WhatsApp ordering", description: "Add the items you want to your cart and send your selection to Ayan Mart. The team can confirm pricing and delivery details." },
];

export function ProductFeaturesSection() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="features" ref={ref} className="bg-white py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className={`max-w-3xl mb-12 lg:mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="font-body text-xs uppercase tracking-[0.18em] text-[#858585] mb-3">The Ayan Mart way</p>
          <h2 className="font-body text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight">Shopping made <span className="italic">straightforward.</span></h2>
          <p className="font-body text-base text-[#737373] mt-5 max-w-2xl leading-relaxed">Find what you need, review the options and confirm the details directly before placing an order.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {features.map(({ icon: Icon, number, title, description }, index) => (
            <article key={number} className={`border border-[#E8E8E5] rounded-2xl p-7 lg:p-9 min-h-[270px] bg-[#FAFAF8] transition-all duration-700 hover:-translate-y-1 hover:bg-white ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${index * 120}ms` }}>
              <div className="flex items-center justify-between mb-12"><span className="font-body text-xs tracking-[0.16em] text-[#999]">{number}</span><Icon className="w-7 h-7 text-[#292929]" strokeWidth={1.4} /></div>
              <h3 className="font-body text-2xl text-[#1A1A1A] mb-3">{title}</h3>
              <p className="font-body text-sm leading-relaxed text-[#737373]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
