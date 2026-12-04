"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const trendingProducts = [
  { name: "Juice Dispenser", category: "Tumblers & Dispensers", image: "/images/ayanmart-products/juice-dispenser.png" },
  { name: "Mixer Grinder", category: "Kitchen Appliances", image: "/images/ayanmart-products/mixer-grinder.jpeg" },
  { name: "Portable Speaker", category: "Electronics & Mobile", image: "/images/ayanmart-products/speaker.jpg" },
  { name: "Travel Trolley Bag", category: "Bags & Travel", image: "/images/ayanmart-products/trolley-bag.jpg" },
];

export function EditorialSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.08 });

  return (
    <section id="trending-products" ref={ref} className="bg-[#F8F8F8] py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className={"flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10 transition-all duration-700 " + (isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.16em] text-[#737373] font-body mb-3">A few ideas to explore</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] font-body">Trending Products</h2>
            <p className="text-sm sm:text-base text-[#737373] font-body mt-3 max-w-xl">A selection of useful products across kitchen, home, electronics and travel.</p>
          </div>
          <a href="#shop" className="text-sm text-[#1A1A1A] font-body underline underline-offset-4 whitespace-nowrap">Explore all products →</a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {trendingProducts.map((product, index) => (
            <article key={product.name} className={"bg-white border border-[#E8E8E8] rounded-xl overflow-hidden transition-all duration-700 hover:-translate-y-1 hover:shadow-lg " + (isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6")} style={{ transitionDelay: (index * 90) + "ms" }}>
              <div className="relative aspect-square bg-[#F1F1F1]">
                <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-contain p-4" />
                <span className="absolute top-3 left-3 bg-white/95 text-[#333333] text-[10px] sm:text-xs px-3 py-1.5 rounded-full font-body">Trending</span>
              </div>
              <div className="p-3 sm:p-5">
                <p className="text-[10px] sm:text-xs text-[#888888] font-body mb-2">{product.category}</p>
                <h3 className="text-sm sm:text-base text-[#1A1A1A] font-body min-h-10">{product.name}</h3>
                <a href="#shop" className="mt-4 inline-flex items-center justify-center w-full rounded-full bg-[#1A1A1A] text-white py-3 px-4 text-xs sm:text-sm font-body hover:bg-[#333333] transition-colors">Shop product <span className="ml-2">→</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
