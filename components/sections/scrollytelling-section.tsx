"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ArrowUpRight } from "lucide-react";

const departments = [
  {
    name: "Kitchen & Dining",
    description: "Cookware, drinkware, tableware and handy kitchen essentials.",
    image: "/images/ayanmart-categories/kitchen-appliances.jpg",
    alt: "Kitchen appliances and useful kitchen essentials",
    tag: "For everyday cooking",
  },
  {
    name: "Home & Living",
    description: "Useful home finds, storage solutions, décor and cleaning essentials.",
    image: "/images/ayanmart-categories/home-utility.jpg",
    alt: "Home and household utility products",
    tag: "Make home life easier",
  },
  {
    name: "Electronics & Travel",
    description: "Speakers, mobile accessories, bags and travel-ready picks.",
    image: "/images/ayanmart-categories/electronics.jpg",
    alt: "Electronics and everyday accessories",
    tag: "Ready for your day",
  },
];

export function ProductDetailSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.08 });

  return (
    <section ref={ref} className="bg-[#F8F8F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className={`grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-20 items-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative min-h-[360px] sm:min-h-[480px] overflow-hidden rounded-2xl bg-[#EAEAE7]">
            <Image
              src="/images/ayanmart-categories/cookware.jpg"
              alt="Cookware and useful kitchen products at Ayan Mart"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 text-white">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/75 font-body">Ayan Mart collection</p>
              <p className="mt-2 max-w-md font-body text-3xl sm:text-4xl leading-tight">Little things that make everyday life easier.</p>
            </div>
          </div>

          <div className="py-4 lg:py-8">
            <p className="font-body text-xs uppercase tracking-[0.18em] text-[#858585] mb-4">More to explore</p>
            <h2 className="font-body text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#1A1A1A]">
              Useful finds for <span className="italic">every corner</span> of life.
            </h2>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-[#737373]">
              From the kitchen to your living space, discover practical products across the categories you use every day. Browse the collection and confirm current prices and availability with our team.
            </p>
            <Link href="#shop" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#1A1A1A] px-7 py-4 font-body text-sm font-medium text-white transition-colors hover:bg-[#383838]">
              Explore the collection <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className={`mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-7 transition-all duration-700 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {departments.map((item, index) => (
            <Link key={item.name} href="#shop" className="group block">
              <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#EAEAE7]">
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 font-body text-[10px] uppercase tracking-[0.12em] text-[#555]">{item.tag}</span>
              </div>
              <div className="flex items-start justify-between gap-4 pt-4">
                <div>
                  <h3 className="font-body text-xl text-[#1A1A1A]">{item.name}</h3>
                  <p className="mt-2 max-w-sm font-body text-sm leading-relaxed text-[#777]">{item.description}</p>
                </div>
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DADADA] text-[#333] transition-all group-hover:border-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
