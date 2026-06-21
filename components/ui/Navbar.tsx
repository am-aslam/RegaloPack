"use client";

import React from "react";

export default function Navbar() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="absolute top-0 left-0 w-full z-40 bg-transparent py-8">
      <div className="max-w-7xl mx-auto px-8 md:px-16 flex items-center justify-between">
        {/* Left aligned logo in gold italic script */}
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, "#hero")}
          className="font-stix text-2xl md:text-3xl italic text-gold tracking-wide cursor-pointer hover:opacity-85 transition-opacity"
        >
          Regalo
        </a>

        {/* Right aligned minimal links */}
        <nav className="flex items-center space-x-6 md:space-x-12">
          {[
            { name: "Home", href: "#hero" },
            { name: "Story", href: "#about" },
            { name: "Collection", href: "#products" },
            { name: "Values", href: "#values" },
            { name: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-[13px] tracking-[0.25em] uppercase text-cream/70 hover:text-cream transition-colors duration-300 font-stix font-normal"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
