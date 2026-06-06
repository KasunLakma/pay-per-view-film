import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Trailer from "./components/Trailer";
import BentoGrid from "./components/BentoGrid";
import TicketSection from "./components/TicketSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-zinc-100 font-body">
      {/* Global Background Layer */}
      <div className="absolute inset-0 bg-black pointer-events-none -z-10" />

      {/* Floating Ambient Accent Light (Large Subtle Background Glow) */}
      <div className="absolute top-[15vh] right-[10vw] w-[500px] h-[500px] bg-red-900/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Premium Glass Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main className="flex flex-col w-full relative z-10">
        {/* Main Hero & CTA Rental Area */}
        <Hero />

        {/* Cinematic Aspect-Video Trailer Player */}
        <Trailer />

        {/* Technical & Story Specifications Bento Grid */}
        <BentoGrid />

        {/* Interactive Payment rental gate & Access Key Sim */}
        <TicketSection />
      </main>

      {/* Minimalist Studio Footer */}
      <Footer />
    </div>
  );
}
