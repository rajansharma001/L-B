"use client";
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Quality", href: "#engineering" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#about");

  // Scroll effect for header background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section highlight
      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(link.href);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [mobileMenuOpen]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg py-3" : "bg-white py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center max-w-7xl">
        {/* Logo */}
        <div className="font-serif text-2xl font-bold tracking-tight text-slate-900 transition-colors">
          L & B <span className="text-gold-500">Developers</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 font-medium text-slate-800">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`hover:text-gold-500 transition-colors ${
                activeSection === link.href ? "text-gold-500" : ""
              }`}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold tracking-wide uppercase transition-all duration-300 ease-in-out bg-gold-500 hover:bg-gold-600 text-white rounded shadow-lg"
          >
            Book Consultation
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gold-500 focus:outline-none"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open Mobile Menu"
        >
          <Menu className="w-7 h-7" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl p-6 transition-transform duration-300 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          } flex flex-col`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="self-end mb-6 text-slate-700 hover:text-gold-500"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close Mobile Menu"
          >
            <X className="w-7 h-7" />
          </button>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 border-b border-slate-200 hover:text-gold-500 transition-colors ${
                  activeSection === link.href ? "text-gold-500 font-semibold" : ""
                }`}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 block text-center px-6 py-3 text-sm font-semibold tracking-wide uppercase bg-gold-500 hover:bg-gold-600 text-white rounded shadow-lg transition-all"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
