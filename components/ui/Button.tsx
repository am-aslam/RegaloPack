"use client";

import React from "react";
import { motion } from "framer-motion";

import { HTMLMotionProps } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  children?: React.ReactNode;
  variant?: "primary" | "secondary";
}


export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`relative px-8 py-4 border border-gold font-stix font-medium text-cream bg-transparent tracking-widest uppercase text-xs overflow-hidden group transition-all duration-300 ${
        variant === "primary" ? "border-gold" : "border-cream/50"
      } ${className}`}
      {...props}
    >
      {/* Background slide-in hover effect */}
      <span className="absolute inset-0 w-full h-full bg-gold/10 transition-transform duration-300 transform scale-x-0 group-hover:scale-x-100 origin-left z-0" />

      {/* Ribbon shimmer effect */}
      <span className="absolute inset-0 -translate-x-full group-hover:animate-shimmer bg-gold-shimmer z-10" style={{ transform: "skewX(-15deg)" }} />

      <span className="relative z-20 tracking-[0.2em]">{children}</span>
    </motion.button>
  );
}
