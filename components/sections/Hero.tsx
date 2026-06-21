"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "products", "values", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", id: "hero", href: "#hero" },
    { name: "Collections", id: "products", href: "#products" },
    { name: "Custom Box", id: "products", href: "#products" },
    { name: "Craftsmanship", id: "values", href: "#values" },
    { name: "About", id: "about", href: "#about" },
    { name: "Contact", id: "contact", href: "#contact" },
  ];

  const features = [
    {
      title: "Artisanal Excellence",
      desc: "Meticulously handcrafted with precision and passion.",
      icon: (
        <svg className="w-6 h-6 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8.2c0-1.8-1.4-3.2-3.2-3.2-1.7 0-3 1.3-3 3 0 3.2 4.2 6.5 6.2 7.8 2-1.3 6.2-4.6 6.2-7.8 0-1.7-1.3-3-3-3-1.8 0-3.2 1.4-3.2 3.2z" />
          <path d="M2 14.5c1.5-1 3.5-1 5 0l2.5 1.8c1 .7 2.2.7 3.2 0l6.3-4.5c.6-.4 1.4-.4 2 .1l1 1" />
        </svg>
      )
    },
    {
      title: "Premium Materials",
      desc: "The finest materials, sourced with integrity.",
      icon: (
        <svg className="w-6 h-6 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" />
          <line x1="11" y1="3" x2="8" y2="9" />
          <line x1="13" y1="3" x2="16" y2="9" />
          <line x1="2" y1="9" x2="22" y2="9" />
        </svg>
      )
    },
    {
      title: "Bespoke Solutions",
      desc: "Tailored creations that reflect your unique story.",
      icon: (
        <svg className="w-6 h-6 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="9" width="16" height="11" rx="1.5" />
          <path d="M21 8H3V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2z" />
          <line x1="12" y1="5" x2="12" y2="2" />
          <circle cx="12" cy="14" r="1.5" />
        </svg>
      )
    },
    {
      title: "Timeless Elegance",
      desc: "Designed to be cherished for generations.",
      icon: (
        <svg className="w-6 h-6 stroke-gold fill-none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 11 11 13 15 9" />
        </svg>
      )
    }
  ];

  return (
    <section id="hero" className="w-full flex flex-col bg-[#FAF7F2] text-navy overflow-hidden">
      
      {/* 1. Solid Black Announcement Top Bar */}
      <div className="w-full bg-[#0E131F] py-3 px-6 md:px-16 flex items-center justify-between text-white text-[9.5px] tracking-[0.25em] uppercase font-sans select-none z-30 border-b border-white/5">
        <div className="hidden lg:flex space-x-8">
          <span>Acquisitions</span>
          <span>Bespoke Service</span>
          <span>India</span>
        </div>
        <div className="text-center flex-grow lg:flex-grow-0 text-white/95 tracking-[0.2em]">
          Committed to crafting timeless experiences
        </div>
        <div className="hidden lg:flex space-x-4 items-center">
          <span>Est. 2024</span>
          <span className="opacity-40">|</span>
          <span className="cursor-pointer hover:text-gold transition-colors">Inquire</span>
        </div>
      </div>

      {/* 2. Custom Cream Nav Bar - Sticky & Responsive */}
      <div className="sticky top-0 w-full bg-[#FAF7F2]/95 backdrop-blur-md py-5.5 px-6 md:px-16 flex items-center justify-between border-b border-gold/15 z-40 select-none">
        
        {/* Brand Logo in gold script */}
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, "#hero")}
          className="font-stix text-2xl md:text-3.5xl italic text-gold tracking-wide hover:opacity-85 transition-opacity"
        >
          Regalo
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-[11px] tracking-[0.2em] uppercase text-navy/85 hover:text-navy transition-colors duration-300 font-sans font-medium relative py-1"
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute bottom-[-2px] left-0 w-full h-[1.5px] bg-gold"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Icons (Search, User, Shopping Bag, Hamburger on Mobile) */}
        <div className="flex items-center space-x-4 sm:space-x-5 md:space-x-7">
          {/* Search Icon */}
          <button className="text-navy/80 hover:text-gold transition-colors duration-300">
            <svg className="w-[18px] h-[18px] stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          
          {/* User Icon */}
          <button className="text-navy/80 hover:text-gold transition-colors duration-300">
            <svg className="w-[18px] h-[18px] stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
          
          {/* Shopping Bag Icon with Count Badge */}
          <div className="relative group cursor-pointer">
            <svg className="w-[18px] h-[18px] stroke-navy/80 group-hover:stroke-gold transition-colors duration-300 fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="absolute -top-1.5 -right-2 bg-gold text-navy text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-sm">
              2
            </span>
          </div>

          {/* Mobile Hamburger menu */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-navy/80 hover:text-gold transition-colors duration-300 p-1"
            aria-label="Open mobile menu"
          >
            <svg className="w-6 h-6 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.8">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile/Tablet Full-Screen Luxury Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.45, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-[#FAF7F2] flex flex-col justify-between p-8 sm:p-12 text-navy"
          >
            {/* Mobile Header Row */}
            <div className="flex items-center justify-between">
              <span className="font-stix text-2xl italic text-gold tracking-wide">
                Regalo
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-navy hover:text-gold p-2 transition-colors duration-300"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.8">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Mobile Drawer Links */}
            <nav className="flex flex-col items-start gap-5 sm:gap-7 my-auto">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.05 }}
                  className="font-stix text-3xl sm:text-4xl font-light tracking-wide text-left text-navy hover:text-gold transition-colors duration-300 py-1"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            {/* Mobile Drawer Footer info */}
            <div className="flex flex-col items-start text-left gap-4 border-t border-gold/20 pt-6 text-taupe font-sans text-xs">
              <span>sales@regalopack.com</span>
              <span>+91 81369 77107</span>
              <div className="flex space-x-6 text-gold mt-2">
                <span>Instagram</span>
                <span>Pinterest</span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Full-Width Responsive Hero Banner Section */}
      <div className="w-full relative flex-grow min-h-[600px] sm:min-h-[720px] lg:min-h-[800px] xl:min-h-[860px] flex items-center">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_new.png"
            alt="Regalo Masterpiece Butterfly Jewelry Box"
            fill
            priority
            className="object-cover object-right lg:object-center select-none"
            sizes="100vw"
          />
          {/* Subtle overlay for text readability, blending smoothly with the cream background */}
          <div className="absolute inset-0 bg-[#FAF7F2]/45 md:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/90 via-[#FAF7F2]/60 to-transparent md:from-[#FAF7F2]/80 md:via-[#FAF7F2]/30 md:to-transparent" />
        </div>

        {/* Content container */}
        <div className="max-w-7xl mx-auto px-8 md:px-16 w-full relative z-10">
          <div className="max-w-md md:max-w-lg lg:max-w-xl flex flex-col justify-center items-start text-left space-y-6 py-16 lg:py-28 relative overflow-hidden h-full">
            
            {/* Absolute Background Floral Flourish SVGs (Premium organic line-art) */}
            <svg className="absolute left-0 top-1/4 w-40 h-[400px] opacity-[0.2] fill-none stroke-gold pointer-events-none select-none z-0" viewBox="0 0 120 300" strokeWidth="1.2">
              <path d="M-10,290 C40,240 50,150 15,60 C2,25 -5,10 -8,5" />
              <path d="M28,195 C55,185 68,160 70,140" />
              <path d="M70,140 C82,125 78,110 74,105" />
              <path d="M22,125 C50,110 62,85 58,60" />
              <path d="M70,140 Q85,145 92,130 Q78,125 70,140 Z" fill="rgba(201, 169, 110, 0.03)" />
              <path d="M74,105 Q90,95 85,80 Q72,92 74,105 Z" fill="rgba(201, 169, 110, 0.03)" />
              <path d="M58,60 Q72,50 68,35 Q54,48 58,60 Z" fill="rgba(201, 169, 110, 0.03)" />
              <path d="M28,195 Q48,210 60,195 Q42,185 28,195 Z" fill="rgba(201, 169, 110, 0.03)" />
              <g transform="translate(70, 140)">
                <circle cx="0" cy="0" r="2" fill="var(--gold)" />
                <path d="M0,-2 C-3,-6 3,-6 0,-2 C-6,-3 -6,3 0,-2 C3,-6 -3,-6 0,-2 M-2,0 C-6,-3 -6,3 -2,0 C-3,6 3,6 -2,0 M0,2 C-3,6 3,6 0,2 C6,3 6,-3 0,2" />
              </g>
              <g transform="translate(58, 60)">
                <circle cx="0" cy="0" r="1.5" fill="var(--gold)" />
                <path d="M0,-2 C-2,-4 2,-4 0,-2 M-2,0 C-4,-2 -4,2 -2,0 M0,2 C-2,4 2,4 0,2 M2,0 C4,-2 4,2 2,0" />
              </g>
            </svg>

            {/* Subheading */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[10px] md:text-[11px] tracking-[0.25em] uppercase text-gold font-sans font-medium z-10"
            >
              Handcrafted Perfection
            </motion.span>

            {/* H1 Title - Scaled responsive */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.3 }}
              className="font-stix text-[38px] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] text-navy font-light tracking-tight select-none z-10"
            >
              Revealing
              <br />
              Elegance
            </motion.h1>

            {/* Gold diamond divider ornament */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full max-w-[240px] flex items-center gap-3 py-2 z-10 origin-left"
            >
              <div className="h-[1px] bg-gold/40 flex-grow" />
              <svg className="w-3 h-3 fill-gold shrink-0 text-gold" viewBox="0 0 24 24">
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                <circle cx="12" cy="12" r="2.2" fill="#FAF7F2" stroke="var(--gold)" strokeWidth="0.8" />
              </svg>
              <div className="h-[1px] bg-gold/40 flex-grow" />
            </motion.div>

            {/* Copy description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-sans text-xs sm:text-[13px] md:text-sm text-taupe tracking-wider leading-relaxed font-light max-w-sm z-10"
            >
              Exquisite trunks & display cases, meticulously handcrafted for those who value timeless beauty.
            </motion.p>

            {/* Buttons row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap items-center gap-5 sm:gap-7 pt-4 z-10 w-full"
            >
              <a
                href="#products"
                onClick={(e) => handleScrollTo(e, "#products")}
                className="bg-navy hover:bg-gold hover:text-navy text-white px-7 py-3.5 text-[10.5px] tracking-[0.25em] uppercase font-sans font-medium transition-all duration-300 shadow-md flex items-center gap-2.5 group border border-navy hover:border-gold"
              >
                Explore Collection
                <span className="group-hover:translate-x-1 transition-transform duration-300 font-sans font-bold">&gt;</span>
              </a>
              <button className="flex items-center gap-3.5 text-navy hover:text-gold transition-colors duration-300 font-sans text-[10.5px] tracking-[0.25em] uppercase font-medium group">
                <span className="w-9 h-9 rounded-full border border-navy/20 flex items-center justify-center shrink-0 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                  <svg className="w-2.5 h-2.5 fill-navy group-hover:fill-gold transition-colors ml-0.5" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Discover Our Craftsmanship
              </button>
            </motion.div>

          </div>
        </div>

      </div>

      {/* 4. Bottom Core Features Bar with Dividers */}
      <div className="w-full bg-[#FAF7F2] border-t border-b border-gold/15 py-8 md:py-10 px-6 md:px-16 z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-8 md:gap-y-10 lg:gap-0 lg:divide-x lg:divide-gold/20">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex gap-4 items-start select-none lg:px-6 xl:px-8 first:pl-0 last:pr-0"
            >
              {/* Feature Icon in Gold */}
              <div className="text-gold shrink-0 mt-0.5">
                {feature.icon}
              </div>

              {/* Feature Text */}
              <div className="flex flex-col">
                <h4 className="font-stix text-xs tracking-wider uppercase text-navy font-bold mb-1 leading-snug">
                  {feature.title}
                </h4>
                <p className="font-sans text-[11px] leading-relaxed text-taupe font-light max-w-[240px]">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
