"use client"; // Required for framer-motion

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { CheckCircle2, Factory, HardHat, Zap, Key } from 'lucide-react';

// --- Dynamic Content Data ---
const engineeringData = {
    sectionTitle: "Quality Management System",
    heading: "Precision Engineering is Not an Accident",
    description: "Our rigorous, transparent, 4-stage process ensures your investment stands the test of time, built to international seismic standards.",
    process: [
        {
            step: 1,
            title: "Foundation & Substructure",
            desc: "The most critical phase for long-term stability and seismic resilience.",
            icon: Factory,
            checks: ["Soil Load Analysis Report", "RCC Compliance Check", "Reinforcement Installation Log"],
        },
        {
            step: 2,
            title: "Superstructure Framing",
            desc: "Building the skeleton with precision, ensuring perfect verticality and load bearing.",
            icon: HardHat,
            checks: ["Laser Rebar Alignment Test", "Concrete Mix Grade Test (M20+)", "Timed Water Curing Report"],
        },
        {
            step: 3,
            title: "Finishing & MEP",
            desc: "Ensuring functional excellence, aesthetic beauty, and utility system integrity.",
            icon: Zap,
            checks: ["Pressure Plumbing Leak Test", "Electrical Load Verification", "Plaster & Tile Level Checks"],
        },
        {
            step: 4,
            title: "Final Handover",
            desc: "Transparency and completeness until the very end, certifying structural integrity.",
            icon: Key,
            checks: ["Joint Walkthrough Sign-off", "Submission of As-Built Drawings", "Warranty Documentation"],
        },
    ],
};

// --- Framer Motion Variants ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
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
            stiffness: 80,
            damping: 10,
        },
    },
};

// --- Component ---
const Engineering = () => {
    return (
        <section id="engineering" className="py-24 lg:py-36 bg-slate-900 text-white relative overflow-hidden">
            {/* Subtle Background Shapes for depth */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-slate-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gold-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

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
                        {engineeringData.sectionTitle}
                    </h4>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                        {engineeringData.heading}
                    </h2>
                    <p className="text-slate-400 text-lg">
                        {engineeringData.description}
                    </p>
                </motion.div>
                
                {/* Process Timeline Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {engineeringData.process.map((stage, index) => (
                        <motion.div
                            key={index}
                            className="relative group h-full"
                            variants={itemVariants}
                        >
                            {/* Horizontal Line Connector (Hidden on Mobile, Visible on Desktop) */}
                            {index < engineeringData.process.length - 1 && (
                                <div className="hidden lg:block absolute top-[40px] left-[50%] w-[calc(100%+64px)] h-0.5 bg-slate-700 -z-10 translate-x-[-50%]"></div>
                            )}

                            <div className="flex flex-col items-center text-center h-full p-8 bg-slate-800 rounded-xl border border-slate-700 hover:border-gold-400 transition-colors duration-300 shadow-xl group-hover:shadow-gold-400/10">
                                
                                {/* Step Number/Icon */}
                                <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-gold-400 flex items-center justify-center text-2xl font-extrabold text-gold-400 mb-6 z-10 shadow-lg shadow-gold-400/10 transition-transform group-hover:scale-110">
                                    {stage.step}
                                </div>
                                
                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {stage.title}
                                </h3>
                                <p className="text-slate-400 text-sm mb-6 flex-grow">
                                    {stage.desc}
                                </p>
                                
                                {/* Checklist */}
                                <div className="w-full mt-auto">
                                    <h4 className="text-sm font-bold uppercase text-gold-400 mb-2 border-t border-slate-700 pt-4">
                                        Key Checks:
                                    </h4>
                                    <ul className="text-left space-y-2 text-xs text-slate-300">
                                        {stage.checks.map((check, cIdx) => (
                                            <li key={cIdx} className="flex items-start">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 mr-2 flex-shrink-0 mt-0.5" />
                                                {check}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Engineering;