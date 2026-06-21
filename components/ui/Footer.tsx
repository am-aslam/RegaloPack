"use client";

import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-regaloBg py-16 md:py-24 border-t border-gold/10 relative z-20 select-none">
      <div className="max-w-7xl mx-auto px-8 md:px-16 flex flex-col gap-16">
        
        {/* 1. Large Rounded Newsletter Banner */}
        <div className="w-full bg-navy rounded-[32px] p-8 md:p-12 lg:p-16 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center shadow-[0_15px_40px_rgba(14,28,61,0.08)]">
          {/* Left side info */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h3 className="font-stix text-3xl md:text-4xl font-normal leading-tight text-white mb-4">
              Subscribe to our <br />
              <span className="font-semibold italic text-gold">private updates</span>
            </h3>
            <p className="font-stix text-xs md:text-sm text-cream/70 leading-relaxed max-w-lg font-light">
              Receive private invitations, bespoke collection announcements, and artisanal heritage stories directly from the Regalo studios.
            </p>
          </div>

          {/* Right side form */}
          <div className="lg:col-span-5 flex flex-col items-start w-full">
            <span className="text-[10px] tracking-[0.2em] uppercase text-gold/80 font-sans font-medium mb-3">
              Stay up to date
            </span>
            {subscribed ? (
              <div className="py-2.5 px-4 bg-gold/10 border border-gold/20 rounded-full text-gold text-xs tracking-wider uppercase font-sans font-medium">
                Thank you for subscribing
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center w-full bg-[#182a55] border border-gold/20 rounded-full p-1.5 focus-within:border-gold transition-all duration-300">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-transparent pl-4 pr-2 text-white font-stix text-sm outline-none placeholder:text-cream/30"
                />
                <button
                  type="submit"
                  className="bg-gold hover:bg-white text-navy font-sans text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-full transition-colors duration-300 shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
            <span className="text-[9px] text-cream/40 font-stix mt-3 select-none">
              By subscribing you agree to our{" "}
              <a href="#" className="underline hover:text-gold transition-colors">
                Privacy Policy
              </a>
            </span>
          </div>
        </div>

        {/* 2. Lower Footer: Brand and Links */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 border-t border-gold/10 items-start">
          {/* Left Brand Column */}
          <div className="md:col-span-5 flex flex-col items-start text-left select-none">
            <span className="font-stix text-3xl italic text-gold tracking-wide mb-3">
              Regalo
            </span>
            <span className="text-xs font-stix text-taupe leading-relaxed font-light max-w-xs">
              Revealing elegance in gifting and custom display solutions.
            </span>
          </div>

          {/* Right Link Columns */}
          <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
            {/* Col 1: Collection */}
            <div className="flex flex-col items-start text-left border-b border-gold/10 pb-4 md:border-0 md:pb-0">
              <button
                onClick={() => toggleSection("collection")}
                className="w-full flex items-center justify-between text-left cursor-pointer md:cursor-default focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/30 rounded md:pointer-events-none md:block"
                aria-expanded={openSection === "collection"}
              >
                <span className="text-[10px] tracking-wider uppercase text-gold font-sans font-semibold md:mb-4 block">
                  Collection
                </span>
                <span className="text-gold text-sm font-sans font-light md:hidden">
                  {openSection === "collection" ? "−" : "+"}
                </span>
              </button>
              <div
                className={`flex flex-col gap-2.5 text-xs text-taupe font-stix font-light transition-all duration-300 overflow-hidden w-full ${
                  openSection === "collection" ? "max-h-40 opacity-100 mt-2 md:mt-0" : "max-h-0 opacity-0 md:max-h-none md:opacity-100"
                }`}
              >
                <a href="#products" className="hover:text-navy transition-colors py-1 md:py-0">Trunk Cases</a>
                <a href="#products" className="hover:text-navy transition-colors py-1 md:py-0">Ring Boxes</a>
                <a href="#products" className="hover:text-navy transition-colors py-1 md:py-0">Display Stands</a>
              </div>
            </div>

            {/* Col 2: Services */}
            <div className="flex flex-col items-start text-left border-b border-gold/10 pb-4 md:border-0 md:pb-0">
              <button
                onClick={() => toggleSection("services")}
                className="w-full flex items-center justify-between text-left cursor-pointer md:cursor-default focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/30 rounded md:pointer-events-none md:block"
                aria-expanded={openSection === "services"}
              >
                <span className="text-[10px] tracking-wider uppercase text-gold font-sans font-semibold md:mb-4 block">
                  Services
                </span>
                <span className="text-gold text-sm font-sans font-light md:hidden">
                  {openSection === "services" ? "−" : "+"}
                </span>
              </button>
              <div
                className={`flex flex-col gap-2.5 text-xs text-taupe font-stix font-light transition-all duration-300 overflow-hidden w-full ${
                  openSection === "services" ? "max-h-40 opacity-100 mt-2 md:mt-0" : "max-h-0 opacity-0 md:max-h-none md:opacity-100"
                }`}
              >
                <a href="#contact" className="hover:text-navy transition-colors py-1 md:py-0">Bespoke Fitting</a>
                <a href="#contact" className="hover:text-navy transition-colors py-1 md:py-0">Acquisitions</a>
                <a href="#contact" className="hover:text-navy transition-colors py-1 md:py-0">Consultations</a>
              </div>
            </div>

            {/* Col 3: Legal */}
            <div className="flex flex-col items-start text-left border-b border-gold/10 pb-4 md:border-0 md:pb-0">
              <button
                onClick={() => toggleSection("legal")}
                className="w-full flex items-center justify-between text-left cursor-pointer md:cursor-default focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/30 rounded md:pointer-events-none md:block"
                aria-expanded={openSection === "legal"}
              >
                <span className="text-[10px] tracking-wider uppercase text-gold font-sans font-semibold md:mb-4 block">
                  Legal
                </span>
                <span className="text-gold text-sm font-sans font-light md:hidden">
                  {openSection === "legal" ? "−" : "+"}
                </span>
              </button>
              <div
                className={`flex flex-col gap-2.5 text-xs text-taupe font-stix font-light transition-all duration-300 overflow-hidden w-full ${
                  openSection === "legal" ? "max-h-40 opacity-100 mt-2 md:mt-0" : "max-h-0 opacity-0 md:max-h-none md:opacity-100"
                }`}
              >
                <a href="#" className="hover:text-navy transition-colors py-1 md:py-0">Privacy Policy</a>
                <a href="#" className="hover:text-navy transition-colors py-1 md:py-0">Terms of Service</a>
                <a href="#" className="hover:text-navy transition-colors py-1 md:py-0">Cookies</a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Copyright Row */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between border-t border-gold/10 pt-8 gap-4 select-none">
          <span className="text-[10px] tracking-widest uppercase text-taupe/40 font-stix">
            © 2024 Regalo. Revealing Elegance.
          </span>
          <div className="flex items-center space-x-6 text-taupe/60">
            <a
              href="#"
              aria-label="Instagram Link"
              className="hover:text-gold transition-colors duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Pinterest Link"
              className="hover:text-gold transition-colors duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.27 2.68 7.92 6.48 9.38-.08-.8-.16-2.02.03-2.9l1.1-4.66s-.28-.56-.28-1.4c0-1.3.76-2.28 1.7-2.28.8 0 1.18.6 1.18 1.32 0 .8-.5 2-.77 3.12-.22.94.47 1.7 1.4 1.7 1.68 0 2.97-1.77 2.97-4.33 0-2.26-1.63-3.84-3.95-3.84-2.69 0-4.27 2.02-4.27 4.1 0 .8.3 1.68.7 2.15.08.1.09.18.06.28l-.27 1.08c-.04.18-.14.22-.32.14-1.2-.56-1.95-2.32-1.95-3.74 0-3.05 2.22-5.85 6.38-5.85 3.35 0 5.96 2.4 5.96 5.58 0 3.33-2.1 6.02-5.02 6.02-.98 0-1.9-.5-2.22-1.1l-.6 2.3c-.22.84-.8 1.9-1.2 2.54 1.12.35 2.3.54 3.52.54 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
