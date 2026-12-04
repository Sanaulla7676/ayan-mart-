"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const collections = [
  { name: "Kitchen & Dining", detail: "Cookware, drinkware and tableware", image: "/images/ayanmart-categories/cookware.jpg", className: "md:col-span-2 md:row-span-2" },
  { name: "Home & Storage", detail: "Useful pieces for everyday spaces", image: "/images/ayanmart-categories/home-furniture.jpg", className: "" },
  { name: "Electronics", detail: "Accessories and audio essentials", image: "/images/ayanmart-categories/electronics.jpg", className: "" },
  { name: "Bags & Travel", detail: "Bags for daily use and trips", image: "/images/ayanmart-categories/bags-travel.jpg", className: "md:col-span-2" },
];

export function BentoSection() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section ref={ref} className="bg-[#F7F7F5] py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div><p className="font-body text-xs uppercase tracking-[0.18em] text-[#858585] mb-3">Browse your way</p><h2 className="font-body text-4xl sm:text-5xl text-[#1A1A1A]">Explore the departments</h2></div>
          <Link href="#shop" className="font-body text-sm underline underline-offset-4 text-[#333]">View all categories ↗</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-4 lg:gap-5 md:auto-rows-[230px]">
          {collections.map((item, index) => (
            <Link href="#shop" key={item.name} className={`group relative min-h-[230px] overflow-hidden rounded-xl bg-[#E8E8E5] ${item.className} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} transition-all duration-700`} style={{ transitionDelay: `${index * 100}ms` }}>
              <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute left-6 right-6 bottom-6 text-white flex items-end justify-between gap-4">
                <div><h3 className="font-body text-2xl sm:text-3xl">{item.name}</h3><p className="font-body text-sm text-white/80 mt-1">{item.detail}</p></div>
                <span className="shrink-0 w-10 h-10 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center transition-transform group-hover:rotate-45"><ArrowUpRight className="w-4 h-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
