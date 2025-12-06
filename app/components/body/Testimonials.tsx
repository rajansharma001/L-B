"use client"; // Required for framer-motion

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Quote } from 'lucide-react';

// --- Dynamic Content Data ---
const testimonialsData = {
    sectionTitle: "Client Trust",
    heading: "What Our Clients Say About Our Work",
    description: "Hearing is believing. Our reputation is built on satisfaction and word-of-mouth recommendations.",
    testimonials: [
        {
            id: 1,
            quote: "The entire process was shockingly transparent. The quality of cement and steel was verified by me, and the adherence to the timeline was perfect. L & B is the gold standard for construction in Nepal.",
            name: "Mr. Ramesh Bhattarai",
            role: "Residential Client, Lalitpur",
            image: "https://picsum.photos/seed/person1/80/80",
        },
        {
            id: 2,
            quote: "As an investor, the clear legal documentation and map approval guarantee were non-negotiable. L & B delivered a seamless, professional experience from contract signing to final handover.",
            name: "Ms. Aruna Sharma",
            role: "Commercial Investor, Kathmandu",
            image: "https://picsum.photos/seed/person2/80/80",
        },
        {
            id: 3,
            quote: "The seismic engineering standards they use are simply the best. They didn't just build a house; they built a safe home. Highly recommend L & B for quality and peace of mind.",
            name: "Dr. Binod Thapa",
            role: "Home Builder, Goalpark",
            image: "https://picsum.photos/seed/person3/80/80",
        },
    ],
};

// --- Framer Motion Variants ---
const containerVariants:Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants:Variants = {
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

// --- Component ---
const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 lg:py-40 bg-white">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                
                {/* Section Header */}
                <motion.div
                    className="text-center max-w-3xl mx-auto mb-16 space-y-4"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <h4 className="text-gold-400 font-bold uppercase tracking-widest text-sm">
                        {testimonialsData.sectionTitle}
                    </h4>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                        {testimonialsData.heading}
                    </h2>
                    <p className="text-slate-600 text-lg">
                        {testimonialsData.description}
                    </p>
                </motion.div>
                
                {/* Dynamic Testimonials Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {testimonialsData.testimonials.map((testimonial) => (
                        <motion.div
                            key={testimonial.id}
                            className="bg-slate-50 p-8 rounded-xl border border-slate-200 shadow-xl flex flex-col hover:shadow-2xl transition-shadow duration-300"
                            variants={itemVariants}
                        >
                            <Quote className="w-8 h-8 text-gold-400 mb-6 flex-shrink-0" />
                            
                            {/* Quote Content */}
                            <p className="italic text-slate-700 mb-8 text-md flex-grow leading-relaxed">
                                "{testimonial.quote}"
                            </p>
                            
                            {/* Author Info */}
                            <div className="flex items-center mt-auto border-t border-slate-200 pt-6">
                                <img 
                                    src={testimonial.image} 
                                    alt={testimonial.name} 
                                    className="w-14 h-14 rounded-full mr-4 object-cover ring-2 ring-gold-400 flex-shrink-0"
                                />
                                <div>
                                    <p className="font-bold text-slate-900 text-lg">{testimonial.name}</p>
                                    <p className="text-sm text-gold-400 font-medium">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;