"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Users, Home, Award, Settings } from "lucide-react";

// Dummy content (Updated for new design focus)
const aboutData = {
  sectionTitle: "Our Foundation",
  heading: "Building the Future with Precision & Integrity",
  description:
    "We are a leading construction and development firm, committed to delivering sustainable, high-quality projects. Our core values ensure transparency, security, and excellence from concept to completion.",
  features: [
    { icon: Users, title: "10+ Years Experience", desc: "A proven track record of successful projects." },
    { icon: Home, title: "Sustainable Design", desc: "Eco-friendly materials and energy-efficient building." },
    { icon: Award, title: "Client-Centric Approach", desc: "Prioritizing client satisfaction and clear communication." },
    { icon: Settings, title: "Advanced Technology", desc: "Utilizing modern engineering for durable results." },
  ],
  image: "https://picsum.photos/seed/precision/1000/1200", // Taller, professional image
  testimonial:
    '“The team at L&B Developers delivered our project ahead of schedule with remarkable quality. Their transparency and dedication are truly unmatched.”',
  author: "Sarah J., CEO of TechCorp",
};

// Animation variants for staggered features
const featureVariants:Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
};

const AboutRedesign = () => {
  return (
    <section id="about" className="py-24 lg:py-40 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        {/* Main Content Area: Text & Image */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
          
          {/* Left Column: Text & Testimonial */}
          <div className="lg:w-1/2 space-y-12">
            
            {/* Section Header */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-slate-800 font-semibold uppercase tracking-widest text-sm">
                {aboutData.sectionTitle}
              </h4>
              <h2 className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight">
                {aboutData.heading}
              </h2>
              <p className="text-slate-600 text-lg">{aboutData.description}</p>
            </motion.div>

            {/* Testimonial Block */}
            <motion.div
              className="p-8 bg-slate-50 border-l-4 border-gold-400 rounded-lg shadow-xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-slate-700 italic text-xl mb-4">
                {aboutData.testimonial}
              </p>
              <p className="text-slate-800 font-bold uppercase tracking-wide text-sm">
                — {aboutData.author}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Image */}
          <motion.div
            className="lg:w-1/2 relative min-h-[400px] lg:min-h-[600px] order-first lg:order-none"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            {/* Image Container with a slight background color for depth */}
            <div className="absolute inset-0 bg-slate-100 rounded-3xl z-0 transform translate-x-4 translate-y-4"></div>
            <img
              src={aboutData.image}
              alt="Professional Construction Project"
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl z-10"
              style={{ maxHeight: '600px', objectPosition: 'center' }}
            />
          </motion.div>
        </div>

        {/* Features Grid - positioned below the main block for a clean break */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.15 }}
        >
          {aboutData.features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="p-6 bg-white border-t-4 border-gold-400 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              variants={featureVariants}
            >
              <feature.icon className="w-8 h-8 text-gold-400 mb-4 transition-transform group-hover:scale-110" />
              <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutRedesign;