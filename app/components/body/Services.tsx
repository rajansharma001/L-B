"use client"; // Required for framer-motion and potential future client-side interactivity

import React from "react";
import { motion, Variants } from "framer-motion";
import { Ruler, Building2, FileText, Map, Landmark, Home, TrendingUp, Hammer } from "lucide-react";

// --- Dynamic Content Data ---
const servicesData = {
  sectionTitle: "Our Expertise",
  heading: "Premium Construction Services: From Concept to Key",
  services: [
    {
      icon: Ruler,
      title: "Architectural Design",
      desc: "World-class aesthetics meet functional living. We create bespoke floor plans and 3D elevations.",
      features: ["Custom Vastu-compliant designs", "Modern exterior planning"],
    },
    {
      icon: Building2,
      title: "Structural Engineering",
      desc: "The backbone of your safety. Our licensed engineers calculate loads for generations.",
      features: ["Earthquake-resistant analysis", "Detailed material specs"],
    },
    {
      icon: FileText,
      title: "Legal Documentation",
      desc: "Navigating local bureaucracy with ease. We handle all title transfers and essential contracts.",
      features: ["Land verification & due diligence", "Contract drafting & review"],
    },
    {
      icon: Map,
      title: "Map Approval (Naksa)",
      desc: "Accelerated approvals through the municipality. We manage the entire technical drawing submission process.",
      features: ["Technical drawing submission", "Bureaucratic handling & follow-up"],
    },
    {
      icon: Landmark,
      title: "Bank Loan Facilitation",
      desc: "Your financial bridge. We assist in preparing precise project reports for top financial institutions.",
      features: ["Project cost estimation (BOQ)", "Bank valuator liaison"],
    },
    {
      icon: Home,
      title: "Complete Construction",
      desc: "Turnkey solutions from ground-breaking to key handover, ensuring quality at every step.",
      features: ["Premium material procurement", "Daily labor & site management"],
    },
    {
      icon: TrendingUp,
      title: "Property Consulting",
      desc: "Expert advice on Real Estate Development. We help you buy, sell, or invest smartly and securely.",
      features: ["In-depth market analysis", "High-yield investment strategies"],
    },
    {
      icon: Hammer,
      title: "Renovation & Retrofitting",
      desc: "Transforming the old into the extraordinary with modern amenities and structural upgrades.",
      features: ["Structural retrofitting & repairs", "Interior modernization & fit-out"],
    },
  ],
};

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants:Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

// --- Component ---
const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-36 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle Background Shapes for visual interest */}
      <div className="absolute top-0 left-1/4 -mt-20 w-96 h-96 bg-gold-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 right-1/4 -mb-20 w-72 h-72 bg-slate-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
        
        {/* Section Header */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-16 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h4 className="text-gold-400 font-bold uppercase tracking-widest text-sm">
            {servicesData.sectionTitle}
          </h4>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            {servicesData.heading}
          </h2>
        </motion.div>
        
        {/* Dynamic Services Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {servicesData.services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-gold-400 shadow-xl transition-all duration-300 group hover:-translate-y-2 hover:shadow-gold-400/10"
              variants={itemVariants}
            >
              {/* Icon and Title */}
              <service.icon className="w-10 h-10 text-gold-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              
              {/* Description (h-20 is for consistent card height) */}
              <p className="text-slate-400 text-sm mb-4 leading-relaxed h-16 min-h-[64px] line-clamp-3">
                {service.desc}
              </p>
              
              {/* Features List */}
              <ul className="space-y-2 text-xs text-slate-300 pt-3 border-t border-slate-700/50">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 mr-2 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;