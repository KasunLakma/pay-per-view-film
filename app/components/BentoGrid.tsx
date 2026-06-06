"use client";

import React from "react";
import { Monitor, Volume2, Languages, Film, Users, ShieldCheck, Heart } from "lucide-react";

export default function BentoGrid() {
  return (
    <section id="specs" className="relative py-24 bg-black/95">
      {/* Background glow accents */}
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-red-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-red-500 uppercase mb-3 block">
              Specifications
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
              TECHNICAL DETAILS & SPECS
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm font-light">
              We deliver cinema-grade standards straight to your browser. Read about the visual and audio configurations of the film.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-zinc-900/40 border border-white/5 rounded-full px-4 py-2 backdrop-blur-sm self-start">
            <ShieldCheck className="w-4 h-4 text-red-500" />
            <span className="text-[10px] font-bold tracking-widest text-zinc-300 uppercase">
              Secure Stream Certified
            </span>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Main Story Detail (Col-span 2, Row-span 2) */}
          <div className="glass-card p-8 md:p-10 rounded-3xl md:col-span-2 flex flex-col justify-between min-h-[350px] relative overflow-hidden group hover:glass-card-hover hover:-translate-y-1">
            {/* Ambient background glow inside the card */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-red-600/10 rounded-full blur-[80px] group-hover:bg-red-600/15 transition-colors duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-red-950/50 border border-red-500/20 flex items-center justify-center mb-6">
                <Film className="w-5 h-5 text-red-500" />
              </div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase">
                The Narrative Theme
              </span>
              <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-white mt-2 mb-4">
                DECRYPTING THE FINAL FREQUENCY
              </h3>
              <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed max-w-xl">
                Set in a hyper-digitized metropolis, the film examines the boundaries between artificial intelligence and human recollection. Written and directed with a hyper-stylized focus, the narrative utilizes visual metaphors of high-contrast crimson and deep blacks to mirror the digital state of the characters' minds.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-white/5">
              <span className="text-[10px] font-bold text-zinc-400 tracking-wider">DIRECTOR:</span>
              <span className="text-[10px] font-extrabold text-white tracking-widest uppercase bg-zinc-900 px-3 py-1 rounded">
                René G.
              </span>
              <span className="text-zinc-700">•</span>
              <span className="text-[10px] font-bold text-zinc-400 tracking-wider">PRODUCTION:</span>
              <span className="text-[10px] font-extrabold text-white tracking-widest uppercase bg-zinc-900 px-3 py-1 rounded">
                RG Graphic
              </span>
            </div>
          </div>

          {/* Card 2: Quality (Col-span 1) */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-between min-h-[200px] group hover:glass-card-hover hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-center">
              <Monitor className="w-4 h-4 text-zinc-400 group-hover:text-red-500 transition-colors" />
            </div>
            <div className="mt-8">
              <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase">Resolution</span>
              <h4 className="font-heading text-xl font-bold text-white mt-1">1080P FULL HD</h4>
              <p className="text-zinc-400 text-[11px] font-light mt-1.5 leading-normal">
                Mastered at high bitrate with custom HDR color mapping.
              </p>
            </div>
          </div>

          {/* Card 3: Audio (Col-span 1) */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-between min-h-[200px] group hover:glass-card-hover hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-center">
              <Volume2 className="w-4 h-4 text-zinc-400 group-hover:text-red-500 transition-colors" />
            </div>
            <div className="mt-8">
              <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase">Sound Mix</span>
              <h4 className="font-heading text-xl font-bold text-white mt-1">DOLBY ATMOS 5.1</h4>
              <p className="text-zinc-400 text-[11px] font-light mt-1.5 leading-normal">
                Immersive surround sound profile optimized for headphones & smart TVs.
              </p>
            </div>
          </div>

          {/* Card 4: Cast Members (Col-span 2) */}
          <div className="glass-card p-8 rounded-3xl md:col-span-2 flex flex-col justify-between min-h-[200px] group hover:glass-card-hover hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-center">
                <Users className="w-4 h-4 text-zinc-400" />
              </div>
              <span className="text-[9px] font-bold tracking-widest text-red-500 uppercase">Lead Actors</span>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div>
                <h5 className="font-heading text-sm font-bold text-white">ELENA VANCE</h5>
                <p className="text-zinc-500 text-[10px]">as Lyra Vance</p>
              </div>
              <div>
                <h5 className="font-heading text-sm font-bold text-white">MARCUS THORNE</h5>
                <p className="text-zinc-500 text-[10px]">as Agent Kaelen</p>
              </div>
              <div>
                <h5 className="font-heading text-sm font-bold text-white">SARA COOPER</h5>
                <p className="text-zinc-500 text-[10px]">as The Architect</p>
              </div>
            </div>
          </div>

          {/* Card 5: Languages (Col-span 1) */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-between min-h-[200px] group hover:glass-card-hover hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-center">
              <Languages className="w-4 h-4 text-zinc-400 group-hover:text-red-500 transition-colors" />
            </div>
            <div className="mt-8">
              <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase">Subtitles</span>
              <h4 className="font-heading text-lg font-bold text-white mt-1">GLOBAL SUBTITLES</h4>
              <p className="text-zinc-400 text-[11px] font-light mt-1.5 leading-normal">
                Includes EN, ES, FR, DE, JP, KR, and 8 other languages.
              </p>
            </div>
          </div>

          {/* Card 6: Playback License (Col-span 1) */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-between min-h-[200px] group hover:glass-card-hover hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-center">
              <Heart className="w-4 h-4 text-red-500 fill-red-950/20" />
            </div>
            <div className="mt-8">
              <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase">Streaming Type</span>
              <h4 className="font-heading text-lg font-bold text-white mt-1">RENTAL GUARANTEE</h4>
              <p className="text-zinc-400 text-[11px] font-light mt-1.5 leading-normal">
                Enjoy 48 hours of unlimited access starting from your first click.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
