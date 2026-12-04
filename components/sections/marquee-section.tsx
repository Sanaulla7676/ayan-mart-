"use client";

import { useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

// Clean poster frames from Ayan Mart Instagram reels.
// Each image links to its original reel; Instagram UI is not embedded.
const recentReels = [
  {
    id: "DfXmH13TQoT",
    creatorHandle: "@asmashariff3691",
    alt: "Ayan Mart creator collaboration, two creators outside the store",
    url: "https://www.instagram.com/reel/DfXmH13TQoT/",
    image: "/images/ayanmart-reels/DfXmH13TQoT.jpg",
  },
  {
    id: "DfXoOviPs-y",
    creatorHandle: "@irfan_shariff8234",
    alt: "Ayan Mart creator collaboration inside the store",
    url: "https://www.instagram.com/reel/DfXoOviPs-y/",
    image: "/images/ayanmart-reels/DfXoOviPs-y.jpg",
  },
  {
    id: "DfZHx6Uv-bM",
    creatorHandle: "@ayanmart_com",
    alt: "Ayan Mart creator presenting cookware and kitchen products",
    url: "https://www.instagram.com/reel/DfZHx6Uv-bM/",
    image: "/images/ayanmart-reels/DfZHx6Uv-bM.jpg",
  },
  {
    id: "DfaSOecP7QO",
    creatorHandle: "@ayanmart_com",
    alt: "Ayan Mart creator presenting the store and its products",
    url: "https://www.instagram.com/reel/DfaSOecP7QO/",
    image: "/images/ayanmart-reels/DfaSOecP7QO.jpg",
  },
  {
    id: "DR46JLJD8On",
    creatorHandle: "@waseem_maya29",
    alt: "Ayan Mart creator collaboration outside the store",
    url: "https://www.instagram.com/reel/DR46JLJD8On/",
    image: "/images/ayanmart-reels/DR46JLJD8On.jpg",
  },
  {
    id: "DVi5jrlD4AD",
    creatorHandle: "@mr_sallu__570",
    alt: "Creator showing cookware at Ayan Mart",
    url: "https://www.instagram.com/reel/DVi5jrlD4AD/",
    image: "/images/ayanmart-reels/DVi5jrlD4AD.jpg",
  },
  {
    id: "DdJuDPGs3zr",
    creatorHandle: "@vlog_er_44",
    alt: "Creator featured in an Ayan Mart promotional reel",
    url: "https://www.instagram.com/reel/DdJuDPGs3zr/",
    image: "/images/ayanmart-reels/DdJuDPGs3zr.jpg",
  },
];

export function NewArrivalsSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  const marqueeViewportRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);

  // Give the auto-moving cards a live centre-focus effect.
  // The loop runs only while this section is visible and is disabled for
  // visitors who request reduced motion.
  useEffect(() => {
    const viewport = marqueeViewportRef.current;
    const track = marqueeTrackRef.current;
    if (!viewport || !track) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frameId = 0;
    let running = false;

    const updateCardFocus = () => {
      const viewportRect = viewport.getBoundingClientRect();
      const viewportCenter = viewportRect.left + viewportRect.width / 2;

      track
        .querySelectorAll<HTMLElement>(".trusted-by-marquee-card")
        .forEach((card) => {
          const cardRect = card.getBoundingClientRect();
          const cardCenter = cardRect.left + cardRect.width / 2;
          const offset = cardCenter - viewportCenter;
          // The photo is tiny and circular at either edge, then grows into
          // its full portrait-rectangle shape exactly at the centre.
          const normalizedDistance = Math.min(
            Math.abs(offset) / (viewportRect.width / 2),
            1
          );
          const easedDistance =
            normalizedDistance * normalizedDistance * (3 - 2 * normalizedDistance);
          const centreFocus = 1 - easedDistance;
          const frame = card.querySelector<HTMLElement>(".trusted-by-reel-frame");
          if (!frame) return;

          // 12% at the edges (88% reduced), 100% at the centre.
          const scale = 0.12 + centreFocus * 0.88;
          // Square at the edges, full 9:16 portrait at the centre.
          const aspectRatio = 1 - centreFocus * (1 - 9 / 16);
          const radius = `calc(${(1 - centreFocus) * 50}% + ${centreFocus * 24}px)`;

          // Animate the actual layout width, not just a transform, so the
          // small circle has no oversized invisible rectangle around it.
          frame.style.width = `${(scale * 100).toFixed(1)}%`;
          frame.style.marginInline = "auto";
          frame.style.aspectRatio = aspectRatio.toFixed(4);
          frame.style.borderRadius = radius;
          frame.style.zIndex = String(Math.round(centreFocus * 20));
          card.style.zIndex = String(Math.round(centreFocus * 20));
        });

      if (running) frameId = window.requestAnimationFrame(updateCardFocus);
    };

    const start = () => {
      if (running) return;
      running = true;
      frameId = window.requestAnimationFrame(updateCardFocus);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frameId);
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0 }
    );

    visibilityObserver.observe(viewport);

    return () => {
      stop();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <section ref={ref} className="py-20 lg:py-32 bg-white">
      <div
        className={`trusted-by-section-pop ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-12">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A]">
            From Ayan Mart
          </h2>
          <p className="text-[#737373] text-sm uppercase tracking-wider mt-2 font-body">
            Product moments and creator reels · @ayanmart_com
          </p>
        </div>

        {/* Full-bleed image marquee with centre focus and subtle 3D depth. */}
        <div ref={marqueeViewportRef} className="w-full overflow-hidden">
          <div ref={marqueeTrackRef} className="trusted-by-marquee-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="trusted-by-marquee-group"
                aria-hidden={copy === 1}
              >
                {recentReels.map((reel, index) => (
                  <a
                    key={`${copy}-${reel.id}`}
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open Instagram reel by ${reel.creatorHandle}: ${reel.alt}`}
                    tabIndex={copy === 1 ? -1 : 0}
                    className={`trusted-by-marquee-card trusted-by-image-card block overflow-hidden transition-opacity duration-700 ${
                      isVisible
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                    style={{ transitionDelay: `${Math.min(index * 80, 400)}ms` }}
                  >
                    <div className="trusted-by-reel-frame relative overflow-hidden bg-[#F5F5F5]">
                      <img
                        src={reel.image}
                        alt={copy === 1 ? "" : reel.alt}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading={index < 3 && copy === 0 ? "eager" : "lazy"}
                        draggable={false}
                      />
                    </div>
                    <p className="trusted-by-creator-handle">
                      {reel.creatorHandle}
                    </p>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
