"use client";

import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const footerGroups = [
  { title: "Shop", links: [{ name: "All products", href: "#shop" }, { name: "Trending products", href: "#trending-products" }, { name: "Departments", href: "#shop" }] },
  { title: "Ayan Mart", links: [{ name: "About us", href: "#about" }, { name: "Why shop with us", href: "#features" }, { name: "How ordering works", href: "#testimonials" }] },
];

export function FooterSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  return (
    <footer ref={ref} className="bg-white border-t border-[#E5E5E5]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-18">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          <div className={`lg:col-span-2 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <Link href="/" className="font-body text-3xl font-semibold tracking-tight text-[#1A1A1A]">Ayan Mart</Link>
            <p className="font-body text-sm text-[#737373] leading-relaxed max-w-md mt-5">Everyday finds across kitchen, home, electronics, fashion, travel and more. Browse the catalogue and confirm order details with our team.</p>
            <div className="flex items-center gap-4 mt-6">
              <a href="https://www.instagram.com/ayanmart_com/" target="_blank" rel="noopener noreferrer" aria-label="Ayan Mart on Instagram" className="w-10 h-10 rounded-full border border-[#E5E5E5] flex items-center justify-center text-[#444] hover:bg-[#1A1A1A] hover:text-white transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="https://wa.me/917760576805" target="_blank" rel="noopener noreferrer" aria-label="Contact Ayan Mart on WhatsApp" className="w-10 h-10 rounded-full border border-[#E5E5E5] flex items-center justify-center text-[#444] hover:bg-[#1A1A1A] hover:text-white transition-colors"><MessageCircle className="w-4 h-4" /></a>
            </div>
          </div>
          {footerGroups.map((group, index) => (
            <div key={group.title} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: `${index * 100}ms` }}>
              <h3 className="font-body text-sm font-semibold text-[#1A1A1A] mb-5">{group.title}</h3>
              <ul className="space-y-3">{group.links.map((link) => <li key={link.name}><Link href={link.href} className="font-body text-sm text-[#737373] hover:text-[#1A1A1A] transition-colors">{link.name}</Link></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[#E5E5E5]"><div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3"><p className="font-body text-xs text-[#888]">© {new Date().getFullYear()} Ayan Mart. All rights reserved.</p><p className="font-body text-xs text-[#888]">Product availability and prices are confirmed at the time of enquiry.</p></div></div>
    </footer>
  );
}
