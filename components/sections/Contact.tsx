"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "../../lib/animations";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "general",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered scroll entrance
      gsap.fromTo(
        ".contact-editorial-animate",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", inquiryType: "general", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Form submit error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-regaloBg py-24 md:py-36 flex items-center justify-center overflow-hidden border-b border-gold/15"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8 w-full">

        {/* Large White Card with soft border and shadow */}
        <div className="bg-bgAlt rounded-[32px] border border-gold/10 p-8 md:p-16 shadow-[0_15px_45px_rgba(105,97,88,0.04)] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Left Column: Copy and details */}
          <div className="contact-editorial-animate lg:col-span-5 flex flex-col items-start text-left select-none">
            <span className="text-gold font-sans text-[11px] font-semibold tracking-[0.25em] uppercase mb-4 block">
              We&apos;re here to help you
            </span>
            <h2 className="font-stix text-4xl md:text-5xl text-navy leading-[1.15] mb-6 font-light">
              Discuss Your <br />
              <span className="font-semibold text-navy">Presentation Needs</span>
            </h2>
            <p className="font-stix text-xs md:text-sm text-taupe leading-relaxed mb-10 max-w-sm font-light">
              Are you looking for premium presentation trunks or bespoke display fittings tailored to your collection? Reach out to us.
            </p>

            {/* Vertical Contact Info Stack */}
            <div className="flex flex-col gap-6 w-full">
              {/* Email info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-[16px] bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] tracking-wider uppercase text-taupe font-sans font-medium">
                    E-mail
                  </span>
                  <a
                    href="mailto:sales@regalopack.com"
                    className="text-sm font-stix text-navy hover:text-gold transition-colors duration-300 font-medium"
                  >
                    sales@regalopack.com
                  </a>
                </div>
              </div>

              {/* Phone info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-[16px] bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 0 1-7.108-7.108c-.155-.44.01-1.276.387-1.21l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] tracking-wider uppercase text-taupe font-sans font-medium">
                    Phone number
                  </span>
                  <a
                    href="tel:+18008431981"
                    className="text-sm font-stix text-navy hover:text-gold transition-colors duration-300 font-medium"
                  >
                    +91 81369 77107
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form inside nested cards */}
          <div className="contact-editorial-animate lg:col-span-7 w-full flex flex-col items-center">
            <div className="bg-bgAlt rounded-3xl border border-gold/10 p-6 md:p-8 shadow-[0_10px_35px_rgba(201,169,110,0.03)] w-full min-h-[460px] flex flex-col justify-between">

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="py-16 px-4 flex flex-col items-center text-center justify-center flex-grow"
                >
                  <div className="w-16 h-16 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center text-gold mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="font-stix italic text-3xl text-navy mb-4 font-normal">
                    Thank You
                  </h3>
                  <p className="font-stix text-sm text-taupe leading-relaxed max-w-sm font-light">
                    Your inquiry has been received. An acquisitions artisan will initiate contact within one business day.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                  {/* Field: Name */}
                  <div className="flex flex-col items-start w-full">
                    <label htmlFor="name" className="text-[11px] tracking-wider uppercase text-navy font-sans font-semibold mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Smith"
                      className="w-full bg-neutral-50/70 border border-neutral-100 focus:border-gold/50 focus:bg-bgAlt py-3.5 px-4 rounded-xl text-navy font-stix text-sm outline-none transition-all duration-300 placeholder:text-neutral-400 font-light"
                    />
                  </div>

                  {/* Field: Email */}
                  <div className="flex flex-col items-start w-full">
                    <label htmlFor="email" className="text-[11px] tracking-wider uppercase text-navy font-sans font-semibold mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="jane@example.com"
                      className="w-full bg-neutral-50/70 border border-neutral-100 focus:border-gold/50 focus:bg-bgAlt py-3.5 px-4 rounded-xl text-navy font-stix text-sm outline-none transition-all duration-300 placeholder:text-neutral-400 font-light"
                    />
                  </div>

                  {/* Field: Inquiry Type */}
                  <div className="flex flex-col items-start w-full">
                    <label htmlFor="inquiryType" className="text-[11px] tracking-wider uppercase text-navy font-sans font-semibold mb-2">
                      Inquiry Type
                    </label>
                    <div className="relative w-full">
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full bg-neutral-50/70 border border-neutral-100 focus:border-gold/50 focus:bg-bgAlt py-3.5 px-4 rounded-xl text-navy font-stix text-sm outline-none transition-all duration-300 cursor-pointer appearance-none font-light"
                      >
                        <option value="general" className="bg-bgAlt text-navy">General Consultation</option>
                        <option value="bespoke" className="bg-bgAlt text-navy">Custom Bespoke Display fitting</option>
                        <option value="trunk" className="bg-bgAlt text-navy">Trunk Box Order</option>
                        <option value="partnership" className="bg-bgAlt text-navy">Brand Partnership</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-navy/40">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Field: Message */}
                  <div className="flex flex-col items-start w-full">
                    <label htmlFor="message" className="text-[11px] tracking-wider uppercase text-navy font-sans font-semibold mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Type your message..."
                      className="w-full bg-neutral-50/70 border border-neutral-100 focus:border-gold/50 focus:bg-bgAlt py-3.5 px-4 rounded-xl text-navy font-stix text-sm outline-none transition-all duration-300 resize-none placeholder:text-neutral-400 font-light"
                    />
                  </div>

                  {/* Submit Button (Pill shaped with circle arrow) */}
                  <div className="mt-3 self-start">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="flex items-center bg-navy hover:bg-gold text-white rounded-full py-2 pl-2 pr-6 transition-all duration-300 shadow-[0_4px_12px_rgba(14,28,61,0.15)] hover:shadow-[0_4px_12px_rgba(201,169,110,0.2)] group"
                    >
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3 transition-transform duration-300 group-hover:translate-x-1">
                        {status === "submitting" ? (
                          <svg className="animate-spin h-4 w-4 text-navy" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-navy">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        )}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] font-sans text-white">
                        {status === "submitting" ? "Sending..." : "Get a Consultation"}
                      </span>
                    </button>
                  </div>

                  {status === "error" && (
                    <p className="text-rose text-xs font-stix mt-2">
                      Failed to send inquiry. Please try again.
                    </p>
                  )}

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
