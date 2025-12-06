"use client"; // Required for framer-motion

import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

// --- Dynamic Content Data ---
const footerData = {
    branding: {
        companyName: "L & B",
        slogan: "Developers",
        description: "Engineered construction and transparent legal dealings in Goalpark, Nepal. Building trust, block by block.",
    },
    links: [
        {
            title: "Quick Links",
            items: [
                { label: "About Us", href: "#about" },
                { label: "Our Projects", href: "#portfolio" },
                { label: "Engineering Standards", href: "#engineering" },
                { label: "Client Testimonials", href: "#testimonials" },
            ],
        },
        {
            title: "Core Services",
            items: [
                { label: "Architectural Design", href: "#contact" },
                { label: "Complete Construction", href: "#contact" },
                { label: "Map Approval (Naksa)", href: "#contact" },
                { label: "Property Consulting", href: "#contact" },
            ],
        },
    ],
    social: [
        { icon: Facebook, href: "#", label: "Facebook" },
        { icon: Instagram, href: "#", label: "Instagram" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
    ],
    copyright: `© ${new Date().getFullYear()} L & B Developers. All rights reserved. | Developed by NexZenLab.`,
};

// --- Framer Motion Variants ---
const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

const linkGroupVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

const linkItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
};

// --- Component ---
const Footer = () => {
    return (
        <motion.footer
            id="footer"
            className="bg-slate-950 py-16"
            variants={footerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="container mx-auto px-4 md:px-6 max-w-7xl text-white">
                
                {/* Main Content Grid */}
                <motion.div
                    className="grid grid-cols-2 md:grid-cols-5 gap-10 border-b border-slate-900 pb-10 mb-10"
                    variants={linkGroupVariants}
                >
                    {/* Branding and Description */}
                    <motion.div className="col-span-2 md:col-span-2 space-y-4" variants={linkItemVariants}>
                        <div className="font-serif text-3xl font-extrabold tracking-tighter text-white">
                            {footerData.branding.companyName}{' '}
                            <span className="text-gold-400">{footerData.branding.slogan}</span>
                        </div>
                        <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                            {footerData.branding.description}
                        </p>
                    </motion.div>

                    {/* Quick Links & Services */}
                    {footerData.links.map((linkGroup, index) => (
                        <motion.div key={index} variants={linkItemVariants}>
                            <h4 className="text-lg font-bold text-gold-400 mb-5 border-b border-slate-800 pb-2">
                                {linkGroup.title}
                            </h4>
                            <ul className="space-y-3 text-sm text-slate-400">
                                {linkGroup.items.map((item, i) => (
                                    <li key={i}>
                                        <a href={item.href} className="hover:text-gold-400 transition-colors duration-200">
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}

                    {/* Follow Us */}
                    <motion.div variants={linkItemVariants}>
                        <h4 className="text-lg font-bold text-gold-400 mb-5 border-b border-slate-800 pb-2">
                            Follow Us
                        </h4>
                        <div className="flex space-x-4">
                            {footerData.social.map((socialItem, index) => (
                                <a
                                    key={index}
                                    href={socialItem.href}
                                    aria-label={`Follow us on ${socialItem.label}`}
                                    className="text-slate-400 hover:text-gold-400 transition-colors duration-200 p-1 rounded-full border border-slate-700 hover:border-gold-400"
                                >
                                    <socialItem.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Copyright */}
                <motion.div
                    className="text-center text-sm text-slate-500 pt-2"
                    variants={linkItemVariants}
                >
                    {footerData.copyright}
                </motion.div>
            </div>
        </motion.footer>
    );
};

export default Footer;