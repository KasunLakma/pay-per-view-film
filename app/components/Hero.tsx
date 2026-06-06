"use client";

import React from "react";
import Image from "next/image";
import { Play, Calendar, Clock, Star, Tv } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20">
      {/* Backdrop Image Wrapper */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/movie_backdrop.png"
          alt="THE RED LINE Movie Backdrop"
          fill
          priority
          className="object-cover object-center opacity-45 scale-105 transition-transform duration-10000 ease-out"
        />
        {/* Cinematic Overlays */}
        {/* Top shadow gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black/90" />
        {/* Radial vignette overlay */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.95)_100%]" />
        {/* Horizontal screen line texture */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,6px_100%] opacity-20 pointer-events-none" />
      </div>

      {/* Ambient Crimson Glow Lights */}
      <div className="absolute top-[40%] left-[20%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-red-600/15 rounded-full blur-[110px] md:blur-[140px] mix-blend-screen animate-glow-pulse pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[10%] w-[250px] md:w-[450px] h-[250px] md:h-[450px] bg-red-800/10 rounded-full blur-[90px] md:blur-[120px] mix-blend-screen pointer-events-none z-0" style={{ animationDelay: "2s" }} />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 flex flex-col items-start text-left animate-fade-in-up">
          {/* Studio Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/20 backdrop-blur-sm mb-6">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
            <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-red-400 uppercase">
              RG Graphic & Production Presents
            </span>
          </div>

          {/* Ratings & Tags */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-300 mb-6">
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-4 h-4 fill-amber-500" />
              <span className="font-bold">8.9</span>
              <span className="text-zinc-500">(1.2k votes)</span>
            </div>
            <span className="text-zinc-600">•</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>2026 Release</span>
            </div>
            <span className="text-zinc-600">•</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>1h 48m</span>
            </div>
            <span className="text-zinc-600">•</span>
            <span className="px-2 py-0.5 rounded bg-zinc-800/80 text-[10px] font-bold tracking-wider text-zinc-300 border border-zinc-700/50 uppercase">
              Sci-Fi / Thriller
            </span>
          </div>

          {/* Film Title */}
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white mb-6 leading-[1.05]">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-400">
              THE RED
            </span>
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800 drop-shadow-[0_0_30px_rgba(220,38,38,0.3)] select-none">
              LINE
            </span>
          </h1>

          {/* Synopsis */}
          <p className="max-w-xl text-zinc-300 text-sm md:text-base lg:text-lg leading-relaxed mb-8 font-light">
            In the neon-drenched corridors of a dystopian grid, a rogue data runner stumbles upon a forbidden encrypted signal known only as <span className="text-red-400 font-semibold">The Red Line</span>. As the city syndicates close in, she must hack the code to survive—or delete herself from existence.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            {/* Watch Full Movie Premium Button */}
            <a
              href="#ticket"
              className="group relative glass-button px-8 py-4 rounded-xl text-sm font-bold tracking-[0.15em] text-white uppercase flex items-center justify-center gap-3 overflow-hidden"
            >
              {/* Inner glowing hover effect */}
              <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Continuous animated shimmer sweep */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer pointer-events-none" />

              <Tv className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform duration-300" />
              <span>Watch Full Movie • $1.00</span>
            </a>

            {/* Watch Trailer Button */}
            <a
              href="#trailer"
              className="px-8 py-4 rounded-xl text-sm font-bold tracking-[0.15em] text-zinc-300 hover:text-white uppercase flex items-center justify-center gap-2 border border-zinc-800 hover:border-zinc-700 bg-zinc-950/20 hover:bg-zinc-900/40 transition-all duration-300 backdrop-blur-sm"
            >
              <Play className="w-4 h-4 fill-zinc-400 group-hover:fill-white text-zinc-400 group-hover:text-white" />
              <span>Watch Trailer</span>
            </a>
          </div>
        </div>

        {/* Hero Poster Sidebar (Hidden on small, nice card visual on large) */}
        <div className="lg:col-span-4 hidden lg:flex justify-end animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative group w-80 h-[480px] rounded-2xl overflow-hidden border border-white/5 bg-zinc-950/50 shadow-2xl p-4 flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-10" />
            
            {/* Miniature backdrop image inside poster card */}
            <Image
              src="/movie_backdrop.png"
              alt="THE RED LINE Poster"
              fill
              className="object-cover opacity-60 scale-105 group-hover:scale-100 transition-transform duration-700"
            />

            {/* Glowing Accent Ring on Card */}
            <div className="absolute inset-0 border border-red-500/0 group-hover:border-red-500/25 rounded-2xl transition-colors duration-500 z-20 pointer-events-none" />

            {/* Top specs */}
            <div className="relative z-20 flex justify-between items-center w-full">
              <span className="text-[10px] font-black tracking-widest bg-red-600 text-white px-2 py-0.5 rounded">
                4K UHD
              </span>
              <span className="text-[10px] font-bold text-zinc-400 tracking-wider">
                ATMOS 5.1
              </span>
            </div>

            {/* Bottom title & tagline */}
            <div className="relative z-20 flex flex-col items-start gap-1">
              <span className="text-[9px] font-bold text-red-500 tracking-[0.3em] uppercase">
                A WEB FILM RENTAL
              </span>
              <h3 className="font-heading text-2xl font-black text-white leading-none tracking-tight">
                THE RED LINE
              </h3>
              <p className="text-[10px] text-zinc-400 mt-1.5 font-light">
                Secure stream. Watch instantly on any smart device.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
