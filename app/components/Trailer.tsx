"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Play, Volume2, VolumeX, RotateCcw } from "lucide-react";

export default function Trailer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayClick = () => {
    setIsPlaying(true);
    // Delay play to allow video element to render in DOM
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch((err) => {
          console.log("Auto-play blocked or failed", err);
        });
      }
    }, 150);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const restartVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  return (
    <section id="trailer" className="relative py-24 bg-black overflow-hidden">
      {/* Background glowing spots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-red-500 uppercase mb-3">
            Official Teaser
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mb-4">
            EXPERIENCE THE TRAILER
          </h2>
          <p className="max-w-md text-zinc-400 text-xs md:text-sm font-light">
            Watch the official cinematic teaser and step into the high-stakes world of the Red Line.
          </p>
        </div>

        {/* Video Player Container */}
        <div className="relative w-full aspect-video rounded-2xl border border-white/5 bg-zinc-950 overflow-hidden shadow-2xl group transition-all duration-700 hover:border-red-500/40 hover:shadow-[0_0_50px_rgba(220,38,38,0.25)]">
          {!isPlaying ? (
            /* Thumbnail / Preview State */
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center cursor-pointer" onClick={handlePlayClick}>
              {/* Cover Image */}
              <Image
                src="/movie_backdrop.png"
                alt="Trailer Cover"
                fill
                className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-500" />

              {/* Pulsing Play Button */}
              <div className="relative z-30 flex items-center justify-center">
                {/* Ping rings */}
                <div className="absolute w-24 h-24 rounded-full bg-red-600/20 animate-ping pointer-events-none" />
                <div className="absolute w-20 h-20 rounded-full bg-red-600/30 pointer-events-none" />
                
                {/* Main button core */}
                <button
                  className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110"
                  aria-label="Play Trailer"
                >
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </button>
              </div>

              {/* Details Tag */}
              <span className="absolute bottom-6 left-6 z-30 inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-zinc-300 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5 uppercase">
                Play Teaser • 1:32 Min
              </span>
            </div>
          ) : (
            /* Native Active Video Player */
            <div className="relative w-full h-full bg-black">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
                controls={false}
                loop
                playsInline
              />

              {/* Custom Overlay Controls */}
              <div className="absolute bottom-4 right-4 z-30 flex items-center gap-3">
                {/* Mute/Unmute */}
                <button
                  onClick={toggleMute}
                  className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-zinc-300 hover:text-white border border-white/5 backdrop-blur-sm transition-all duration-300"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {/* Restart */}
                <button
                  onClick={restartVideo}
                  className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-zinc-300 hover:text-white border border-white/5 backdrop-blur-sm transition-all duration-300"
                  title="Restart"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Stop / Back to poster */}
                <button
                  onClick={() => setIsPlaying(false)}
                  className="px-3 py-1.5 rounded-full bg-red-950/60 hover:bg-red-900/80 text-red-400 hover:text-white border border-red-500/20 backdrop-blur-sm text-[10px] font-bold tracking-widest uppercase transition-all duration-300"
                >
                  Close Player
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
