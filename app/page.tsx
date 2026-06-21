import React from "react";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Products from "../components/sections/Products";
import Values from "../components/sections/Values";
import Contact from "../components/sections/Contact";
import Footer from "../components/ui/Footer";
import { productsData } from "../lib/data";

export default function Home() {
  return (
    <>
      {/* Redesigned Hero Section */}
      <Hero />

      {/* Redesigned About Heritage Section */}
      <About products={productsData} />

      {/* Redesigned Products Collection Section */}
      <Products products={productsData} />

      {/* Redesigned Values Pillars Section */}
      <Values />

      {/* Redesigned Contact Inquiry Section */}
      <Contact />
      {/* Redesigned Editorial Footer */}
      <Footer />
    </>
  );
}
