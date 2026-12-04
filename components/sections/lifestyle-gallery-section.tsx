"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const images = [
  { src: "/images/ayanmart-categories/tableware.jpg", caption: "Set the table" },
  { src: "/images/ayanmart-categories/kitchen-storage.jpg", caption: "Keep things organised" },
  { src: "/images/ayanmart-categories/footwear.jpg", caption: "Everyday style" },
  { src: "/images/ayanmart-categories/kids-toys.jpg", caption: "Little ones, too" },
];

export function LifestyleGallerySection() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="lifestyle" ref={ref} className="bg-white py-20 lg:py-28 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div><p className="font-body text-xs uppercase tracking-[0.18em] text-[#858585] mb-3">A little inspiration</p><h2 className="font-body text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A]">Useful things for<br className="hidden sm:block" /> everyday living.</h2></div>
          <p className="font-body text-sm sm:text-base text-[#737373] leading-relaxed max-w-md">From kitchen organisation to family essentials, browse practical finds for the routines that make up your day.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {images.map((item, index) => (
            <Link href="#shop" key={item.caption} className={`group block ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} transition-all duration-700`} style={{ transitionDelay: `${index * 100}ms` }}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#F1F1EF]">
                <Image src={item.src} alt={item.caption} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-70" />
                <p className="absolute bottom-4 left-4 right-4 font-body text-white text-base sm:text-xl">{item.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
