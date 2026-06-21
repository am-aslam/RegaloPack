"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "../../lib/animations";
import { Product } from "../../lib/data";

interface ProductsProps {
  products: Product[];
}

export default function Products({ products }: ProductsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Grid Category Cards Reveal
      gsap.fromTo(
        ".category-card-animate",
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".category-container-trigger",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 2. Bestsellers Title and Link Reveal
      gsap.fromTo(
        ".bestseller-header-animate",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bestsellers-container-trigger",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 3. Bestsellers Product Cards Reveal
      gsap.fromTo(
        ".product-card-animate",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".bestsellers-container-trigger",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const bestsellerProducts = [
    {
      name: "Ring Box Collection",
      desc: "Handcrafted velvet ring boxes with gold trim.",
      price: "$149 USD",
      category: "Ring Boxes",
      image: "/images/product-box-open.png"
    },
    {
      name: "Necklace Storage Box",
      desc: "Classic display chests with custom modular slots.",
      price: "$289 USD",
      category: "Display Busts",
      image: "/images/product-bust.png"
    },
    {
      name: "Watch Display Case",
      desc: "Premium cases lined with top-tier microsuede.",
      price: "$399 USD",
      category: "Display Stands",
      image: "/images/product-stand.png"
    },
    {
      name: "Bridal Gift Box",
      desc: "Bespoke luxury trunks for wedding collections.",
      price: "$499 USD",
      category: "Trunk Cases",
      image: "/images/product-box.png"
    },
    {
      name: "Travel Jewelry Organizer",
      desc: "Compact leather rolls for on-the-go storage.",
      price: "$189 USD",
      category: "Gifting Carriers",
      image: "/images/product-bag.png"
    }
  ];

  return (
    <section
      id="products"
      ref={containerRef}
      className="relative w-full bg-[#FAF7F2] py-16 md:py-24 px-4 sm:px-6 md:px-12 flex flex-col gap-10 overflow-hidden border-b border-gold/10"
    >
      
      {/* ========================================================
          1. TOP COLLECTION CATEGORIES GRID CARD (Large White Container)
         ======================================================== */}
      <div className="category-container-trigger w-full max-w-7xl mx-auto bg-white border border-[#EBEBEB] rounded-[28px] p-6 md:p-10 shadow-sm relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Card 1: Featured Ring Boxes (Large Horizontal - lg:col-span-8) */}
          <div className="category-card-animate lg:col-span-8 flex flex-col md:flex-row h-full rounded-[24px] border border-gold/10 bg-[#FDFBF9] overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
            
            {/* Left Content Column (38% Width) */}
            <div className="md:w-[38%] p-8 md:p-10 flex flex-col justify-center items-start text-left">
              <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-sans mb-2 font-medium">
                Featured Collection
              </span>
              <h3 className="font-stix text-2xl sm:text-[26px] md:text-3xl text-navy mb-3 font-light leading-snug select-none">
                Ring Boxes
              </h3>
              <p className="font-sans text-[11.5px] text-taupe leading-relaxed font-light mb-6 max-w-xs">
                Handcrafted velvet cases detailed with champagne gold trim, offering the ultimate sanctuary for your collection.
              </p>
              <a
                href="#products"
                className="text-[11px] tracking-[0.25em] uppercase text-gold hover:text-navy transition-colors font-sans font-medium flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300"
              >
                Explore category <span className="font-bold">&gt;</span>
              </a>
            </div>

            {/* Right Image Column (62% Width) */}
            <div className="md:w-[62%] relative min-h-[240px] md:min-h-[320px] bg-[#FAF7F2] overflow-hidden">
              <Image
                src="/images/product-box-open.png"
                alt="Featured Ring Boxes"
                fill
                className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out select-none"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

          </div>

          {/* Card 2: Necklace Boxes (Medium Vertical - lg:col-span-4) */}
          <div className="category-card-animate lg:col-span-4 flex flex-col justify-between h-full rounded-[24px] border border-gold/10 bg-[#FDFBF9] overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
            
            {/* Text Overlay */}
            <div className="p-8 pb-4 flex flex-col justify-center items-start text-left">
              <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-sans mb-1.5 font-medium">
                Premium Display
              </span>
              <h3 className="font-stix text-xl sm:text-[22px] text-navy mb-4 font-light leading-snug select-none">
                Necklace Boxes
              </h3>
              <a
                href="#products"
                className="text-[10.5px] tracking-[0.25em] uppercase text-gold hover:text-navy transition-colors font-sans font-medium flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300"
              >
                Explore category <span className="font-bold">&gt;</span>
              </a>
            </div>

            {/* Image Box */}
            <div className="relative w-full h-[220px] md:h-[250px] bg-[#FAF7F2] overflow-hidden border-t border-gold/10">
              <Image
                src="/images/product-bust.png"
                alt="Necklace Display Bust"
                fill
                className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out select-none"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </div>

          </div>

          {/* Card 3: Watch Boxes (Medium Vertical - lg:col-span-4) */}
          <div className="category-card-animate lg:col-span-4 flex flex-col justify-between h-full rounded-[24px] border border-gold/10 bg-[#FDFBF9] overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
            
            {/* Text Overlay */}
            <div className="p-8 pb-4 flex flex-col justify-center items-start text-left">
              <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-sans mb-1.5 font-medium">
                Timepiece Storage
              </span>
              <h3 className="font-stix text-xl sm:text-[22px] text-navy mb-4 font-light leading-snug select-none">
                Watch Boxes
              </h3>
              <a
                href="#products"
                className="text-[10.5px] tracking-[0.25em] uppercase text-gold hover:text-navy transition-colors font-sans font-medium flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300"
              >
                Explore category <span className="font-bold">&gt;</span>
              </a>
            </div>

            {/* Image Box */}
            <div className="relative w-full h-[220px] md:h-[250px] bg-[#FAF7F2] overflow-hidden border-t border-gold/10">
              <Image
                src="/images/product-stand.png"
                alt="Watch Display Case"
                fill
                className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out select-none"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </div>

          </div>

          {/* Card 4: Custom Luxury Cases (Large Horizontal - lg:col-span-8) */}
          <div className="category-card-animate lg:col-span-8 flex flex-col md:flex-row h-full rounded-[24px] border border-gold/10 bg-[#FDFBF9] overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
            
            {/* Left Image Column (62% Width) */}
            <div className="md:w-[62%] relative min-h-[240px] md:min-h-[320px] bg-[#FAF7F2] overflow-hidden border-r border-gold/10">
              <Image
                src="/images/prod-box1.png"
                alt="Custom Luxury Cases"
                fill
                className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out select-none"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Right Content Column (38% Width) */}
            <div className="md:w-[38%] p-8 md:p-10 flex flex-col justify-center items-start text-left">
              <span className="text-[10px] tracking-[0.25em] uppercase text-gold font-sans mb-2 font-medium">
                Bespoke Design
              </span>
              <h3 className="font-stix text-2xl sm:text-[26px] md:text-3xl text-navy mb-3 font-light leading-snug select-none">
                Bespoke Cases
              </h3>
              <p className="font-sans text-[11.5px] text-taupe leading-relaxed font-light mb-6 max-w-xs">
                Tailored display cases custom configured to coordinate with the aesthetics of your private jewelry collection.
              </p>
              <a
                href="#products"
                className="text-[11px] tracking-[0.25em] uppercase text-gold hover:text-navy transition-colors font-sans font-medium flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300"
              >
                Explore category <span className="font-bold">&gt;</span>
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================
          2. BESTSELLERS PRODUCT SHOWCASE (Large White Container)
         ======================================================== */}
      <div className="bestsellers-container-trigger w-full max-w-7xl mx-auto bg-white border border-[#EBEBEB] rounded-[28px] p-6 md:p-10 shadow-sm relative z-10">
        
        {/* Section Header */}
        <div className="bestseller-header-animate flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-4 border-b border-gold/10 gap-3">
          <h2 className="font-stix text-2xl sm:text-[28px] md:text-3xl text-navy font-light leading-snug">
            Signature Collections
          </h2>
          <a
            href="#products"
            className="text-gold hover:text-navy transition-colors text-[10.5px] tracking-[0.2em] uppercase font-sans font-semibold"
          >
            View All Collections &rarr;
          </a>
        </div>

        {/* Responsive Grid Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {bestsellerProducts.map((prod, idx) => (
            <div
              key={idx}
              className="product-card-animate flex flex-col justify-between h-[380px] md:h-[420px] rounded-[24px] border border-gold/10 bg-[#FDFBF9] overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            >
              
              {/* Product Image Wrapper (70% height) */}
              <div className="relative w-full h-[65%] overflow-hidden bg-[#FAF7F2] border-b border-gold/10">
                <Image
                  src={prod.image}
                  alt={prod.name}
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out select-none"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                />
              </div>

              {/* Text Context Wrapper (30% height) */}
              <div className="p-5 flex flex-col flex-grow justify-between text-left">
                <div className="flex flex-col">
                  <span className="text-[9px] tracking-[0.2em] uppercase text-gold font-sans font-semibold mb-1">
                    {prod.category}
                  </span>
                  <h3 className="font-stix text-[16px] md:text-[17px] text-navy font-normal leading-snug group-hover:text-gold transition-colors duration-300">
                    {prod.name}
                  </h3>
                  <p className="font-sans text-[10.5px] text-taupe font-light tracking-wide leading-relaxed mt-1.5 overflow-hidden line-clamp-2">
                    {prod.desc}
                  </p>
                </div>
                
                {/* Price tag */}
                <span className="text-gold font-sans text-xs tracking-widest font-semibold mt-3 block">
                  Starting at {prod.price}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
