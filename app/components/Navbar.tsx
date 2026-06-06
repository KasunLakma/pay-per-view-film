"use client";

import React, { useState, useEffect } from "react";
import { Film, Menu, X, Play } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-4 bg-black/75 backdrop-blur-md border-b border-white/5"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative">
            <Film className="w-6 h-6 text-red-600 transition-transform duration-300 group-hover:rotate-12" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full" />
          </div>
          <span className="font-heading text-lg font-black tracking-widest text-white transition-colors duration-300 group-hover:text-red-500">
            THE<span className="text-red-600">RED</span>LINE
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-xs font-semibold tracking-widest text-zinc-400 hover:text-white uppercase transition-colors duration-300"
          >
            Home
          </a>
          <a
            href="#trailer"
            className="text-xs font-semibold tracking-widest text-zinc-400 hover:text-white uppercase transition-colors duration-300"
          >
            Trailer
          </a>
          <a
            href="#specs"
            className="text-xs font-semibold tracking-widest text-zinc-400 hover:text-white uppercase transition-colors duration-300"
          >
            Specifications
          </a>
          <a
            href="#ticket"
            className="text-xs font-semibold tracking-widest text-zinc-400 hover:text-white uppercase transition-colors duration-300"
          >
            Rent
          </a>
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="#ticket"
            className="glass-button text-xs font-bold tracking-widest uppercase py-2 px-5 rounded-full hover:glass-button-hover text-white flex items-center gap-2"
          >
            <Play className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            Rent Ticket
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-zinc-300 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-panel border-b border-white/10 animate-fade-in-up py-6 px-6 flex flex-col gap-5">
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-semibold tracking-widest text-zinc-300 hover:text-white uppercase transition-colors"
          >
            Home
          </a>
          <a
            href="#trailer"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-semibold tracking-widest text-zinc-300 hover:text-white uppercase transition-colors"
          >
            Trailer
          </a>
          <a
            href="#specs"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-semibold tracking-widest text-zinc-300 hover:text-white uppercase transition-colors"
          >
            Specifications
          </a>
          <a
            href="#ticket"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-semibold tracking-widest text-zinc-300 hover:text-white uppercase transition-colors"
          >
            Rent
          </a>
          <a
            href="#ticket"
            onClick={() => setMobileMenuOpen(false)}
            className="glass-button text-sm font-bold tracking-widest uppercase py-3 rounded-xl text-white flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 text-red-500 fill-red-500" />
            Rent Ticket • $1.00
          </a>
        </div>
      )}
    </nav>
  );
}
