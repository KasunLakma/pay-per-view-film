"use client";

import React from "react";
import { Film, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/5 py-12 md:py-16 relative overflow-hidden">
      {/* Subtle bottom dark red glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-red-950/20 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center gap-10">
        
        {/* Footer Top branding */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full border-b border-white/5 pb-10 gap-6">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-red-600" />
            <span className="font-heading text-base font-black tracking-widest text-white">
              THE<span className="text-red-600">RED</span>LINE
            </span>
          </div>

          {/* Social / Studio links */}
          <div className="flex items-center gap-6 text-xs text-zinc-500 font-medium">
            <a href="#" className="hover:text-white transition-colors duration-300">
              VIMEO
            </a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="hover:text-white transition-colors duration-300">
              YOUTUBE
            </a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="hover:text-white transition-colors duration-300">
              ARTSTATION
            </a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="hover:text-white transition-colors duration-300">
              INSTAGRAM
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-zinc-400 hover:text-white uppercase transition-colors group cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Footer Bottom copyright and disclaimer */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4 text-center md:text-left">
          <p className="text-[10px] md:text-xs text-zinc-400 font-light tracking-wide">
            © {currentYear} RG Graphic & Production. All Rights Reserved.
          </p>
          <p className="text-[9px] text-zinc-600 max-w-xs md:max-w-md md:text-right font-light leading-normal">
            This landing page is a showcase of high-end cinematic web development. Film assets, checkout processes, and access codes are simulated for demonstration.
          </p>
        </div>

      </div>
    </footer>
  );
}
