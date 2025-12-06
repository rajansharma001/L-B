'use client';

import React, { useState } from 'react';
import Hero from './components/body/Hero';
import About from './components/body/About';
import Services from './components/body/Services';
import WhyUs from './components/body/WhyUs';
import Engineering from './components/body/Engineering';
import Portfolio from './components/body/Portfolio';
import Testimonials from './components/body/Testimonials';
import Contact from './components/body/Contact';

export default function Home() {

  return (
   <div className='' id='home'>
    <Hero />
    <About />
    <Services />
    <WhyUs />
    <Engineering />
    <Portfolio />
    <Testimonials />
    <Contact />
   </div>
  );
}