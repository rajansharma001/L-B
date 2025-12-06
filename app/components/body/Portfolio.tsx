"use client"; // Required for framer-motion and useState

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

// --- Dynamic Content Data ---
const allProjects = [
    {
        id: 1,
        title: "The Himalayan Villa",
        category: "residential",
        tag: "Residential",
        desc: "A 4500 sq.ft luxury residence combining traditional Nepali woodcraft with modern glass facades.",
        image: "https://picsum.photos/seed/arch1/800/600",
        specialType: "slider", // Marks this as the Before/After card
        beforeImage: "https://picsum.photos/seed/arch1before/800/600?grayscale",
        afterImage: "https://picsum.photos/seed/arch1/800/600",
    },
    {
        id: 2,
        title: "Goalpark Tower",
        category: "commercial ongoing",
        tag: "Commercial / Ongoing",
        desc: "A modern office and retail complex set to complete by Q3 2026, featuring smart energy systems.",
        image: "https://picsum.photos/seed/arch2/800/600",
        status: "ONGOING",
    },
    {
        id: 3,
        title: "The Vastu Residences",
        category: "residential",
        tag: "Residential",
        desc: "A collection of 6 semi-detached homes designed strictly according to Vastu Shastra principles.",
        image: "https://picsum.photos/seed/arch3/800/600",
    },
    {
        id: 4,
        title: "Luxury Car Showroom",
        category: "commercial",
        tag: "Commercial",
        desc: "A high-spec commercial project focusing on expansive glass facades and open floor planning.",
        image: "https://picsum.photos/seed/arch4/800/600",
    },
    {
        id: 5,
        title: "Pokhara Lakeside Hotel",
        category: "commercial",
        tag: "Hospitality",
        desc: "A sustainable resort development focusing on low ecological impact and panoramic lake views.",
        image: "https://picsum.photos/seed/arch5/800/600",
    },
    {
        id: 6,
        title: "Hillside Retreat Renovation",
        category: "residential ongoing",
        tag: "Residential / Ongoing",
        desc: "Comprehensive retrofitting and expansion of a historic residential property.",
        image: "https://picsum.photos/seed/arch6/800/600",
        status: "ONGOING",
    },
];

const categories = [
    { label: "All", filter: "all" },
    { label: "Residential", filter: "residential" },
    { label: "Commercial", filter: "commercial" },
    { label: "Ongoing", filter: "ongoing" },
];

// --- Framer Motion Variants ---
const projectContainerVariants = {
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const projectItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
        },
    },
    exit: {
        opacity: 0,
        scale: 0.8,
        transition: {
            duration: 0.3,
        },
    },
};

// --- Component ---
const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredProjects = allProjects.filter(project => {
        if (activeFilter === 'all') return true;
        return project.category.includes(activeFilter);
    });

    return (
        <section id="projects" className="py-24 lg:py-40 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                
                {/* Header and Filters */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 space-y-6 lg:space-y-0">
                    <motion.div
                        className="max-w-3xl space-y-2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h4 className="text-gold-400 font-bold uppercase tracking-widest text-sm">
                            Our Portfolio
                        </h4>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                            A Portfolio of Excellence
                        </h2>
                        <p className="text-slate-600 text-lg">
                            Explore our curated selection of completed and ongoing projects.
                        </p>
                    </motion.div>
                    
                    {/* Filter Buttons */}
                    <div className="flex flex-wrap gap-2" id="project-filters">
                        {categories.map(cat => (
                            <button
                                key={cat.filter}
                                onClick={() => setActiveFilter(cat.filter)}
                                className={`px-5 py-2 text-sm font-semibold rounded-full transition-colors duration-300 shadow-md ${
                                    activeFilter === cat.filter
                                        ? 'bg-gold-400 text-slate-900 shadow-gold-400/30'
                                        : 'bg-white text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-10"
                    variants={projectContainerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <AnimatePresence>
                        {filteredProjects.map(project => (
                            <motion.div
                                key={project.id}
                                className="project-card group relative overflow-hidden rounded-xl shadow-2xl bg-white"
                                variants={projectItemVariants}
                                layout
                            >
                                {project.specialType === 'slider' ? (
                                    // Special Card: Before/After Slider Structure (Simplified for design)
                                    <div className="w-full h-80 relative slider-container select-none">
                                        <img src={project.afterImage} alt="After" className="absolute top-0 left-0 w-full h-full object-cover select-none" draggable="false" />
                                        
                                        {/* The Before Wrapper (Simulated fixed width for static presentation) */}
                                        <div 
                                            className="before-wrapper absolute top-0 left-0 h-full overflow-hidden border-r-2 border-gold-400 shadow-[0_0_20px_rgba(0,0,0,0.5)]" 
                                            style={{ width: '50%' }}
                                        >
                                            <img src={project.beforeImage} alt="Before" className="before-image absolute top-0 left-0 max-w-none h-full object-cover select-none" draggable="false" style={{ width: '200%' }}/>
                                            <div className="absolute top-4 left-4 bg-slate-900/80 text-white text-[10px] font-bold px-3 py-1.5 rounded-full backdrop-blur-md z-10 pointer-events-none tracking-widest border border-slate-700 shadow-lg">BEFORE <span className="text-gold-400 ml-1">अघि</span></div>
                                        </div>

                                        {/* Slider Handle (Visual only) */}
                                        <div className="slider-handle absolute top-0 bottom-0 w-1 bg-transparent z-20" style={{ left: '50%' }}>
                                            <div className="slider-handle-btn absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gold-400 rounded-full flex items-center justify-center border-2 border-white transition-transform transform group-hover:scale-110 shadow-lg">
                                                <MoveHorizontal className="text-white w-4 h-4" />
                                            </div>
                                        </div>
                                        <div className="absolute top-4 right-4 bg-slate-900/80 text-white text-[10px] font-bold px-3 py-1.5 rounded-full backdrop-blur-md z-10 pointer-events-none tracking-widest border border-slate-700 shadow-lg">AFTER <span className="text-gold-400 ml-1">पछि</span></div>
                                    </div>
                                ) : (
                                    // Standard Image Card
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                )}
                                
                                {/* Overlay Content */}
                                <div className="absolute bottom-0 left-0 p-6 lg:p-8 z-20 pointer-events-none w-full bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent">
                                    <span className="text-gold-400 text-xs font-bold uppercase tracking-wider">
                                        {project.tag}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                    <p className="text-slate-200 text-sm line-clamp-2">{project.desc}</p>
                                </div>
                                
                                {/* Ongoing Badge */}
                                {project.status === 'ONGOING' && (
                                    <div className="absolute top-4 right-4 bg-gold-400 text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full z-10 tracking-widest shadow-lg">
                                        ONGOING
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
                
                {/* CTA Button */}
                <div className="text-center mt-20">
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center px-10 py-3 text-base font-semibold tracking-wide uppercase transition-all duration-300 ease-in-out border-2 border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-slate-900 rounded-lg shadow-md hover:shadow-xl"
                    >
                        Request Full Portfolio
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;