"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Dummy dynamic content
const heroContent = {
  location: "Goalpark, Nepal",
  title: "Building Legacies in Goalpark. Engineered for Perfection.",
  description:
    "From the first soil test to the final coat of paint—experience Nepal’s most transparent, legally secure, and technically superior construction service.",
  ctas: [
    { label: "Book Free Consultation", href: "#contact", type: "primary", icon: ArrowRight },
    { label: "View Our Masterpieces", href: "#projects", type: "secondary", icon: ArrowRight },
  ],
  tagline: "Where Modern Engineering Meets Uncompromising Trust.",
  backgroundImage: "https://picsum.photos/seed/construction_hero/1920/1080",
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={heroContent.backgroundImage}
          alt="Luxury Construction Site"
          className="w-full h-full object-cover filter brightness-50"
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/40"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        {/* Location */}
        <motion.h2
          className="text-gold-500 font-bold tracking-widest uppercase mb-4 text-sm md:text-base lg:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {heroContent.location}
        </motion.h2>

        {/* Title */}
        <motion.h1
          className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white mb-6 leading-tight max-w-4xl md:max-w-5xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {heroContent.title.split(". ").map((line, i) => (
            <span key={i} className="block">
              {line}.
            </span>
          ))}
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-slate-300 text-base md:text-lg lg:text-xl max-w-3xl mx-auto mb-10 font-light leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {heroContent.description}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col md:flex-row gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {heroContent.ctas.map((cta, idx) => {
            const isPrimary = cta.type === "primary";
            return (
              <a
                key={idx}
                href={cta.href}
                className={`inline-flex items-center justify-center px-8 py-3 text-sm md:text-base font-semibold tracking-wide uppercase transition-all duration-300 ease-in-out border border-transparent rounded ${
                  isPrimary
                    ? "bg-gold-500 hover:bg-gold-600 text-white hover:shadow-lg"
                    : "bg-white text-slate-900 hover:bg-slate-100 border border-white"
                }`}
              >
                {cta.label}
                <cta.icon className="w-4 h-4 ml-2" />
              </a>
            );
          })}
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-slate-400 text-xs md:text-sm mt-8 tracking-widest uppercase border-t border-slate-700 inline-block pt-4 max-w-xs md:max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {heroContent.tagline}
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
