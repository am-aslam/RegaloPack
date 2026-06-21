"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "../../lib/animations";

interface AboutProps {
  products?: any;
}

export default function About({ products }: AboutProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Right side image parallax on scroll
      gsap.fromTo(
        ".about-right-img",
        { scale: 1.15, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // 2. Left side elements fade-in & slide-up stagger
      gsap.fromTo(
        [
          ".about-divider",
          ".about-title-1",
          ".about-title-2",
          ".about-subtitle",
          ".about-description",
          ".about-buttons",
        ],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 3. Floating card badge entrance & continuous hover float animation
      gsap.fromTo(
        ".about-floating-card",
        { opacity: 0, scale: 0.8, y: 55 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
          onComplete: () => {
            gsap.to(".about-floating-card", {
              y: "-=8",
              duration: 3,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          },
        }
      );

      // 4. Core Values Banner slide up
      gsap.fromTo(
        ".about-values-banner",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-values-banner",
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 5. Staggered fade and slide for value items inside the banner
      gsap.fromTo(
        ".about-value-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-values-banner",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const coreValues = [
    {
      title: "Meaningful Creations",
      desc: "Thoughtful designs that celebrate life's milestones.",
      icon: (
        <svg
          className="w-5 h-5 fill-none stroke-gold"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" />
          <line x1="12" y1="22" x2="12" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
      ),
    },
    {
      title: "Timeless Keepsakes",
      desc: "Heirloom pieces to be cherished forever.",
      icon: (
        <svg
          className="w-5 h-5 fill-none stroke-gold"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" />
          <line x1="11" y1="3" x2="8" y2="9" />
          <line x1="13" y1="3" x2="16" y2="9" />
          <line x1="2" y1="9" x2="22" y2="9" />
        </svg>
      ),
    },
    {
      title: "Made with Love",
      desc: "Handcrafted with passion and attention to detail.",
      icon: (
        <svg
          className="w-5 h-5 fill-none stroke-gold"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
    },
    {
      title: "For Life's Precious Moments",
      desc: "Because every moment deserves to be remembered.",
      icon: (
        <svg
          className="w-5.5 h-5.5 fill-gold stroke-none"
          viewBox="0 0 24 24"
        >
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-between py-16 md:py-24 bg-[#FAF7F2] overflow-hidden text-navy border-b border-gold/10"
    >
      {/* 2-Column Split Content Layout */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 flex-grow items-center px-6 md:px-12 pt-6 pb-12 relative z-10">
        
        {/* Left Column (Details & Copy) */}
        <div className="lg:col-span-5 flex flex-col justify-center items-start text-left space-y-6 max-w-xl mx-auto lg:mx-0">
          
          {/* Ornamental Divider with Sparkle */}
          <div className="about-divider w-full flex items-center gap-4 py-1.5">
            <div className="h-[1px] bg-gold/30 flex-grow" />
            <svg className="w-3.5 h-3.5 fill-gold shrink-0" viewBox="0 0 24 24">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
            <div className="h-[1px] bg-gold/30 flex-grow" />
          </div>

          {/* Heading */}
          <h2 className="font-stix text-4xl sm:text-5xl md:text-[52px] lg:text-[56px] leading-[1.1] font-light text-navy tracking-tight select-none">
            <span className="about-title-1 block">Every gift</span>
            <span className="about-title-2 block text-gold italic font-normal mt-1">tells a story.</span>
          </h2>

          {/* Description & Subheading */}
          <div className="space-y-4">
            <span className="about-subtitle block text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-gold font-sans font-medium">
              WE MAKE SURE IT&apos;S UNFORGETTABLE.
            </span>
            <p className="about-description font-sans text-xs sm:text-[13px] text-taupe tracking-wider leading-relaxed font-light max-w-md">
              We curate moments. A Regalo creation transforms a sacred transition into an unfolding of reality.
            </p>
          </div>

          {/* Call to Actions */}
          <div className="about-buttons flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
            <a
              href="#products"
              className="bg-navy hover:bg-gold hover:text-navy text-white px-7 py-3.5 text-[11px] tracking-[0.25em] uppercase font-sans font-medium transition-all duration-300 shadow-md flex items-center gap-2 group border border-navy hover:border-gold"
            >
              Explore Collections
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
            <button className="flex items-center gap-3 text-navy hover:text-gold transition-colors duration-300 font-sans text-[11px] tracking-[0.25em] uppercase font-medium group">
              <span className="w-9 h-9 rounded-full border border-navy/20 flex items-center justify-center shrink-0 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                <svg className="w-2.5 h-2.5 fill-navy group-hover:fill-gold transition-colors ml-0.5" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              Our Story
            </button>
          </div>

        </div>

        {/* Right Column (Backdrop Image & Floating Card Badge) */}
        <div className="lg:col-span-7 relative w-full h-[320px] sm:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden shadow-lg border border-gold/15 bg-cream">
          
          {/* Dynamic Parallax Tabletop Image */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/about-clean.png"
              alt="Regalo Tabletop Presentation"
              fill
              priority
              className="about-right-img object-cover object-center scale-[1.05]"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>

          {/* Overlaid Floating Card Badge */}
          <div className="about-floating-card absolute right-6 md:right-8 top-1/4 sm:top-1/3 z-10 bg-[#FAF7F2]/95 backdrop-blur-sm border border-gold/25 p-5 md:p-6 w-[160px] md:w-[180px] rounded-2xl flex flex-col items-center text-center shadow-lg select-none">
            
            {/* Gold Leaf SVG */}
            <div className="text-gold mb-3">
              <svg className="w-5 h-5 fill-gold" viewBox="0 0 24 24">
                <path d="M17 8C8 10 5.9 16.17 6 20c.07.38.3.73.62.93a1 1 0 001-.06c3.27-2.31 6.57-2.6 8.52-2.87 2.45-.34 4.88-.68 5.86-2.5.54-1 0-3.5-2.5-5.5a13.3 13.3 0 00-2.5-2M4 2v6c0 .55.45 1 1 1s1-.45 1-1V4.41l15.29 15.3a1 1 0 001.42 0 1 1 0 000-1.42L7.41 3H11c.55 0 1-.45 1-1s-.45-1-1-1H5a1 1 0 00-1 1z" />
              </svg>
            </div>

            {/* Curated Text */}
            <span className="text-[9px] md:text-[10px] tracking-[0.2em] font-sans font-medium uppercase text-gold mb-2.5 block leading-relaxed">
              Curated with
              <br />
              Meaning.
            </span>

            {/* Dotted border separator */}
            <div className="w-8 h-[1px] border-b border-dashed border-gold/40 my-1" />

            {/* Crafted Text */}
            <span className="text-[9px] md:text-[10px] tracking-[0.2em] font-sans font-medium uppercase text-navy mt-1.5 block leading-relaxed">
              Crafted with
              <br />
              Love.
            </span>

            {/* Gold Heart SVG */}
            <div className="text-gold mt-3.5">
              <svg className="w-3.5 h-3.5 fill-gold animate-pulse" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>

          </div>

        </div>

      </div>

      {/* Floating Bottom Values Banner */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="about-values-banner bg-white border border-gold/15 rounded-3xl p-6 md:p-8 lg:p-9 shadow-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          
          {coreValues.map((value, idx) => (
            <div
              key={idx}
              className="about-value-item flex gap-4 items-start select-none"
            >
              {/* Circular Icon background wrapper */}
              <div className="w-12 h-12 rounded-full bg-[#FAF7F2] border border-gold/15 flex items-center justify-center shrink-0 shadow-sm text-gold">
                {value.icon}
              </div>

              {/* Text */}
              <div className="flex flex-col">
                <h4 className="font-stix text-xs tracking-wider uppercase text-navy font-bold mb-1 leading-snug">
                  {value.title}
                </h4>
                <p className="font-sans text-[10.5px] leading-relaxed text-taupe font-light">
                  {value.desc}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

