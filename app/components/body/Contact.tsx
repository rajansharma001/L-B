"use client"; // Required for framer-motion

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

// --- Dynamic Content Data ---
const contactData = {
    header: {
        title: "Get in Touch",
        heading: "Let's Build Your Legacy.",
    },
    info: [
        {
            icon: MapPin,
            label: "Head Office",
            value: "Goalpark Main Street, Ward No. 4, Kathmandu, Nepal",
        },
        {
            icon: Phone,
            label: "Contact Number",
            value: "+977 9841-XXXXXX",
        },
        {
            icon: Mail,
            label: "Email",
            value: "consult@lbdevelopers.com.np",
        },
    ],
    form: {
        heading: "Book Your Free Consultation",
        services: [
            { label: "Complete Construction", value: "construction" },
            { label: "Land Joint Venture", value: "joint-venture" },
            { label: "Architectural Design", value: "design" },
            { label: "Renovation", value: "renovation" },
            { label: "Property Consulting", value: "consulting" },
        ],
        buttonText: "Send Enquiry",
    },
};

// --- Framer Motion Variants ---
const infoVariants:Variants = {
    initial: { opacity: 0, x: -30 },
    animate: (i) => ({
        opacity: 1,
        x: 0,
        transition: {
            delay: i * 0.2,
            duration: 0.7,
        },
    }),
};

const formVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3 } },
};

// --- Component ---
const Contact = () => {
    return (
        <section id="contact" className="py-24 lg:py-40 bg-slate-900 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-12">
                    
                    {/* Left Column: Contact Information */}
                    <div className="text-white space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="space-y-4"
                        >
                            <h4 className="text-gold-400 font-bold uppercase tracking-widest text-sm">
                                {contactData.header.title}
                            </h4>
                            <h2 className="text-4xl font-extrabold text-white leading-tight">
                                {contactData.header.heading}
                            </h2>
                        </motion.div>
                        
                        <div className="space-y-8">
                            {contactData.info.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-start"
                                    custom={index}
                                    variants={infoVariants}
                                    initial="initial"
                                    whileInView="animate"
                                    viewport={{ once: true }}
                                >
                                    <item.icon className="w-6 h-6 text-gold-400 mr-4 flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-bold text-lg text-white">{item.label}</p>
                                        <p className="text-slate-400 text-base">{item.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <motion.div
                        className="lg:col-span-2 bg-slate-800 p-8 md:p-12 rounded-xl shadow-2xl shadow-slate-900/50 border border-slate-700"
                        variants={formVariants}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-8">
                            {contactData.form.heading}
                        </h3>
                        <form action="#" method="POST" className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <input
                                    type="text"
                                    placeholder="Your Full Name"
                                    required
                                    className="w-full px-5 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-700 rounded-lg focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-colors duration-200"
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email Address"
                                    required
                                    className="w-full px-5 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-700 rounded-lg focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-colors duration-200"
                                />
                            </div>
                            <input
                                type="tel"
                                placeholder="Phone Number (e.g. 9841xxxxxx)"
                                required
                                className="w-full px-5 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-700 rounded-lg focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-colors duration-200"
                            />
                            
                            {/* Select Dropdown */}
                            <select 
                                className="w-full px-5 py-3 bg-slate-700 text-slate-400 border border-slate-700 rounded-lg focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-colors duration-200 cursor-pointer"
                                defaultValue=""
                            >
                                <option value="" disabled>Select Service of Interest</option>
                                {contactData.form.services.map((service, index) => (
                                    <option key={index} value={service.value} className='text-white bg-slate-800'>
                                        {service.label}
                                    </option>
                                ))}
                            </select>
                            
                            <textarea
                                placeholder="Tell us about your project and requirements..."
                                rows={5}
                                required
                                className="w-full px-5 py-3 bg-slate-700 text-white placeholder-slate-400 border border-slate-700 rounded-lg focus:border-gold-400 focus:ring-1 focus:ring-gold-400 outline-none transition-colors duration-200 resize-none"
                            ></textarea>
                            
                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full flex items-center justify-center px-8 py-3 text-lg font-bold tracking-wide uppercase transition-all duration-300 ease-in-out border border-transparent bg-gold-400 hover:bg-gold-500 text-slate-900 hover:shadow-2xl hover:shadow-gold-400/30 rounded-lg mt-6"
                            >
                                <Send className="w-5 h-5 mr-3" />
                                {contactData.form.buttonText}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;