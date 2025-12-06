"use client"; // Required for framer-motion

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ShieldCheck, Zap, Handshake, CalendarCheck } from 'lucide-react';

// --- Dynamic Content Data ---
const whyUsData = {
    sectionTitle: "The L & B Advantage",
    heading: "Why Clients Choose Our Engineering-First Approach",
    description:
        "We prioritize ENGINEERING over shortcuts. Unlike many contractors, we strictly adhere to the Nepal National Building Code, utilizing seismic-resistant designs and ensuring complete legal and financial clarity for every project.",
    ctaText: "Explore Our Quality Standards",
    ctaLink: "#standards",
    features: [
        {
            icon: Handshake,
            title: "Legal & Financial Clarity",
            desc: "Total transparency. No hidden costs. We handle Naksa Pass, permits, and bank loan processes seamlessly.",
        },
        {
            icon: Zap,
            title: "Modern Engineering",
            desc: "Strict adherence to the Nepal National Building Code (NBC) with cutting-edge seismic-resistant designs.",
        },
        {
            icon: ShieldCheck,
            title: "Quality Materials Only",
            desc: "NS-certified cement, Fe500 grade TMT bars, and branded materials used exclusively. No compromises on safety.",
        },
        {
            icon: CalendarCheck,
            title: "Guaranteed On-Time Delivery",
            desc: "Rigorous project management schedules and frequent client reporting ensuring handover dates are met.",
        },
    ],
};

// --- Framer Motion Variants ---
const featureVariants:Variants = {
    initial: { opacity: 0, x: -30 },
    animate: (i) => ({
        opacity: 1,
        x: 0,
        transition: {
            delay: i * 0.15,
            duration: 0.6,
            ease: "easeOut",
        },
    }),
};

const textVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

// --- Component ---
const WhyUsRedesign = () => {
    return (
        <section id="why-us" className="py-24 lg:py-40 bg-white">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    
                    {/* Left Column: Feature Grid (Order 2 on Mobile, Order 1 on Desktop) */}
                    <motion.div
                        className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-10"
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        {whyUsData.features.map((feature, index) => (
                            <motion.div
                                key={index}
                                className="flex flex-col p-6 bg-slate-50 border-t-4 border-gold-400 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                                custom={index}
                                variants={featureVariants}
                            >
                                <feature.icon className="w-8 h-8 text-gold-400 mb-4 flex-shrink-0" />
                                <h3 className="text-xl font-bold text-slate-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Right Column: Main Content (Order 1 on Mobile, Order 2 on Desktop) */}
                    <div className="order-1 lg:order-2">
                        <motion.div
                            initial="initial"
                            whileInView="animate"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={textVariants}
                            className="space-y-6"
                        >
                            <h4 className="text-gold-400 font-bold uppercase tracking-widest text-sm">
                                {whyUsData.sectionTitle}
                            </h4>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                                {whyUsData.heading}
                            </h2>
                            <p className="text-slate-700 mb-8 text-lg">
                                {whyUsData.description}
                            </p>
                            
                            {/* Call to Action Button */}
                            <a
                                href={whyUsData.ctaLink}
                                className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold tracking-wide uppercase transition-all duration-300 ease-in-out border-2 border-slate-900 bg-slate-900 text-white hover:bg-transparent hover:text-slate-900 rounded-lg shadow-lg"
                            >
                                {whyUsData.ctaText}
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUsRedesign;