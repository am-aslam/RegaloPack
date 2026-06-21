"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "../../lib/animations";

export default function Values() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Left items slide in from left (Items 1 and 3)
      gsap.fromTo(
        ".value-left-animate",
        { opacity: 0, x: -70 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 2. Right item slides in from right (Item 2)
      gsap.fromTo(
        ".value-right-animate",
        { opacity: 0, x: 70 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="values"
      ref={containerRef}
      className="relative w-full bg-bgAlt py-24 md:py-32 flex flex-col justify-center overflow-hidden border-b border-gold/10"
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full flex flex-col gap-20 relative z-20">
        
        {/* Header Philosophy Block */}
        <div className="w-full flex flex-col items-start text-left mb-16 relative select-none">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-gold font-sans text-[11px] font-semibold tracking-[0.25em] uppercase">
              Our Philosophy
            </span>
            <div className="w-20 h-[1px] bg-gold/30" />
          </div>
          
          <h2 className="font-stix text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-navy leading-[1.1] font-light max-w-xl">
            Three Principles. <br />
            <span className="italic font-light">Timeless Luxury.</span>
          </h2>
          
          <p className="font-stix text-xs md:text-sm text-taupe leading-relaxed mt-6 max-w-xl font-light">
            Our philosophy is the foundation of everything we create—<br />rooted in heritage, refined by detail, and designed to be remembered.
          </p>

          {/* Quatrefoil E H Monogram outline in the background top-right */}
          <div className="absolute top-[-30px] right-4 hidden lg:block text-gold/10 select-none pointer-events-none">
            <svg width="190" height="190" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
              <path d="M 50 10 C 65 10, 65 35, 90 35 C 90 50, 90 50, 90 65 C 65 65, 65 90, 50 90 C 35 90, 35 65, 10 65 C 10 50, 10 50, 10 35 C 35 35, 35 10, 50 10 Z" />
              <text x="50" y="46" textAnchor="middle" className="font-stix text-[16px] fill-gold/15 stroke-none font-light tracking-widest">E</text>
              <text x="50" y="64" textAnchor="middle" className="font-stix text-[16px] fill-gold/15 stroke-none font-light tracking-widest">H</text>
            </svg>
          </div>
        </div>

        {/* Alternating Row Stack */}
        <div className="flex flex-col gap-20 md:gap-32 lg:gap-36 w-full">
          
          {/* Row 1: 01 Transformation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full">
            {/* Content left */}
            <div className="value-left-animate lg:col-span-7 flex items-start gap-4 sm:gap-8 select-none">
              {/* Diamond Node line */}
              <div className="hidden sm:flex flex-col items-center shrink-0 self-stretch py-3">
                <div className="w-[1px] flex-grow bg-gold/30" />
                <div className="w-1.5 h-1.5 bg-gold rotate-45 border border-white my-2 shrink-0" />
                <div className="w-[1px] flex-grow bg-gold/30" />
              </div>
              
              {/* Huge 01 */}
              <span className="font-stix text-[60px] sm:text-[80px] md:text-[100px] lg:text-[120px] text-gold font-light leading-none shrink-0">
                01
              </span>
              
              {/* Text column */}
              <div className="flex flex-col items-start text-left pt-3">
                <h3 className="text-navy font-sans text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                  Transformation
                </h3>
                {/* No line under Transformation to match reference design */}
                <p className="text-taupe font-stix text-xs md:text-sm leading-relaxed font-light max-w-sm">
                  Creating moments where simple presentations unlock timeless memories, turning ordinary exchanges into premium rituals.
                </p>
              </div>
            </div>

            {/* Slanted Image right */}
            <div className="value-left-animate lg:col-span-5 relative w-full h-[280px] sm:h-[360px] md:h-[420px] overflow-hidden border border-gold/10 rounded-2xl lg:rounded-none lg:[clip-path:polygon(22%_0,_100%_0,_100%_100%,_0_100%)]">
              <Image
                src="/images/product-box.png"
                alt="Artisan Velvet Presentation Box Closed"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute inset-0 border border-gold opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          </div>

          {/* Row 2: 02 Elegance */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full">
            {/* Slanted Image left */}
            <div className="value-right-animate lg:col-span-5 relative w-full h-[280px] sm:h-[360px] md:h-[420px] overflow-hidden border border-gold/10 rounded-2xl lg:rounded-none lg:[clip-path:polygon(0_0,_85%_0,_100%_100%,_0_100%)] lg:order-1">
              <Image
                src="/images/value-marble.png"
                alt="Elysian Marble and Gold Luxury Details"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute inset-0 border border-gold opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>

            {/* Content right */}
            <div className="value-right-animate lg:col-span-7 flex items-start gap-4 sm:gap-8 select-none lg:order-2 w-full justify-between lg:justify-end">
              {/* Huge 02 on the left by default (mobile/tablet), on the right on desktop */}
              <span className="font-stix text-[60px] sm:text-[80px] md:text-[100px] lg:text-[120px] text-gold font-light leading-none shrink-0 order-1 lg:order-2 lg:pl-4">
                02
              </span>

              {/* Diamond Node line between numeral and text on mobile/tablet */}
              <div className="hidden sm:flex lg:hidden flex-col items-center shrink-0 self-stretch py-3 order-2">
                <div className="w-[1px] flex-grow bg-gold/30" />
                <div className="w-1.5 h-1.5 bg-gold rotate-45 border border-white my-2 shrink-0" />
                <div className="w-[1px] flex-grow bg-gold/30" />
              </div>

              {/* Text column - left-aligned */}
              <div className="flex flex-col items-start text-left pt-3 max-w-sm order-3 lg:order-1 flex-grow">
                <h3 className="text-navy font-sans text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                  Elegance
                </h3>
                <div className="w-12 h-[1px] bg-gold/45 mb-5" />
                <p className="text-taupe font-stix text-xs md:text-sm leading-relaxed font-light">
                  Adhering to minimal, harmonious proportions that whisper, rather than shout, defining luxury through restraint.
                </p>
              </div>
            </div>
          </div>

          {/* Row 3: 03 Artistry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full">
            {/* Content left */}
            <div className="value-left-animate lg:col-span-7 flex items-start gap-4 sm:gap-8 select-none">
              {/* Huge 03 */}
              <span className="font-stix text-[60px] sm:text-[80px] md:text-[100px] lg:text-[120px] text-gold font-light leading-none shrink-0">
                03
              </span>

              {/* Diamond Node line between numeral and text */}
              <div className="hidden sm:flex flex-col items-center shrink-0 self-stretch py-3">
                <div className="w-[1px] flex-grow bg-gold/30" />
                <div className="w-1.5 h-1.5 bg-gold rotate-45 border border-white my-2 shrink-0" />
                <div className="w-[1px] flex-grow bg-gold/30" />
              </div>
              
              {/* Text column */}
              <div className="flex flex-col items-start text-left pt-3">
                <h3 className="text-navy font-sans text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                  Artistry
                </h3>
                <div className="w-12 h-[1px] bg-gold/45 mb-5" />
                <p className="text-taupe font-stix text-xs md:text-sm leading-relaxed font-light max-w-sm">
                  Crafted exclusively by hands with years of heritage training. Custom velvet fits, hand-gilded seams, and heirloom build quality.
                </p>
              </div>
            </div>

            {/* Slanted Image right */}
            <div className="value-left-animate lg:col-span-5 relative w-full h-[280px] sm:h-[360px] md:h-[420px] overflow-hidden border border-gold/10 rounded-2xl lg:rounded-none lg:[clip-path:polygon(18%_0,_100%_0,_100%_100%,_0_100%)]">
              <Image
                src="/images/value-artisan.png"
                alt="Artisan Hands Stitching Luxury Gifting Box"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute inset-0 border border-gold opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Elegant bottom divider */}
        <div className="w-full flex items-center justify-center mt-20 select-none">
          <div className="w-full h-[1px] bg-gold/15" />
          <div className="mx-6 text-gold/35 shrink-0">
            <svg width="18" height="18" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M 50 10 C 65 10, 65 35, 90 35 C 90 50, 90 50, 90 65 C 65 65, 65 90, 50 90 C 35 90, 35 65, 10 65 C 10 50, 10 50, 10 35 C 35 35, 35 10, 50 10 Z" />
            </svg>
          </div>
          <div className="w-full h-[1px] bg-gold/15" />
        </div>

      </div>
    </section>
  );
}
