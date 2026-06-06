"use client";

import React, { useState } from "react";
import { CreditCard, Check, Ticket, Loader2, Sparkles, Tv, ShieldAlert } from "lucide-react";

export default function TicketSection() {
  const [checkoutState, setCheckoutState] = useState<"idle" | "loading" | "success">("idle");
  const [loadingStep, setLoadingStep] = useState("");

  const handleCheckout = () => {
    setCheckoutState("loading");
    
    const steps = [
      "Securing connection...",
      "Configuring micro-payment gateway...",
      "Generating cryptographic ticket key...",
      "Authorizing stream allocation..."
    ];

    let currentStepIndex = 0;
    setLoadingStep(steps[currentStepIndex]);

    const interval = setInterval(() => {
      currentStepIndex++;
      if (currentStepIndex < steps.length) {
        setLoadingStep(steps[currentStepIndex]);
      } else {
        clearInterval(interval);
        setCheckoutState("success");
      }
    }, 900);
  };

  return (
    <section id="ticket" className="relative py-24 bg-black overflow-hidden">
      {/* Ambient Red Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-red-500 uppercase mb-3">
            Rent & Stream
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
            UNLOCK THE EXPERIENCE
          </h2>
          <p className="max-w-md text-zinc-400 text-xs md:text-sm font-light">
            Pay once, stream anytime within 48 hours. Secure digital access.
          </p>
        </div>

        {checkoutState === "idle" && (
          /* Single Pricing Card */
          <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/10 max-w-xl mx-auto shadow-2xl relative text-center flex flex-col gap-6">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-red-600 text-[10px] font-bold tracking-widest text-white uppercase border border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.4)]">
              Special Rental Rate
            </div>

            {/* Price display centered */}
            <div className="mt-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase block mb-1">
                Standard Web Rent
              </span>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-5xl font-black text-white">$1.00</span>
                <span className="text-zinc-500 text-sm font-light">/ 48h access</span>
              </div>
              <p className="text-zinc-400 text-xs mt-3 max-w-xs mx-auto font-light leading-relaxed">
                Stream the entire film instantly on any desktop, mobile, or smart TV screen.
              </p>
            </div>

            {/* What's Included */}
            <div className="bg-zinc-950/60 rounded-2xl p-6 border border-white/5 text-left">
              <h4 className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase mb-4 text-center">
                WHAT'S INCLUDED IN YOUR TICKET
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-zinc-300">
                <li className="flex items-center gap-2.5">
                  <div className="w-4.5 h-4.5 rounded-full bg-red-950/50 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-red-500" />
                  </div>
                  <span>Full Movie (1h 48m runtime)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-4.5 h-4.5 rounded-full bg-red-950/50 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-red-500" />
                  </div>
                  <span>Dolby Atmos 5.1 Surround</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-4.5 h-4.5 rounded-full bg-red-950/50 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-red-500" />
                  </div>
                  <span>1080p HD Video Quality</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <div className="w-4.5 h-4.5 rounded-full bg-red-950/50 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-red-500" />
                  </div>
                  <span>Multi-Device Compatibility</span>
                </li>
              </ul>
            </div>

            {/* Watch Full Movie button */}
            <button
              onClick={handleCheckout}
              className="group relative w-full glass-button py-4 rounded-2xl text-xs font-bold tracking-[0.2em] text-white uppercase flex items-center justify-center gap-3 overflow-hidden cursor-pointer"
            >
              {/* Inner glowing hover effect */}
              <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Continuous animated shimmer sweep */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none" />

              <CreditCard className="w-4.5 h-4.5 text-red-500" />
              <span>Watch Full Movie • $1.00</span>
            </button>

            <p className="text-[10px] text-zinc-500 font-light mt-1">
              Secure Checkout • Transactions processed instantly.
            </p>
          </div>
        )}

        {checkoutState === "loading" && (
          /* Checkout simulated loading state */
          <div className="glass-panel p-12 rounded-3xl border border-red-500/20 max-w-xl mx-auto shadow-2xl flex flex-col items-center justify-center min-h-[300px] text-center animate-fade-in-up">
            <Loader2 className="w-10 h-10 text-red-500 animate-spin mb-6" />
            <h3 className="font-heading text-lg font-bold text-white mb-2 uppercase tracking-widest">
              Processing Payment
            </h3>
            <div className="h-1.5 w-40 bg-zinc-900 rounded-full overflow-hidden mb-4 border border-white/5 relative">
              <div className="absolute top-0 bottom-0 left-0 bg-red-600 rounded-full animate-shimmer w-1/2" />
            </div>
            <p className="text-xs text-red-400 animate-pulse font-mono max-w-xs">
              {loadingStep}
            </p>
          </div>
        )}

        {checkoutState === "success" && (
          /* Checkout simulated success state - Digital ticket issued */
          <div className="glass-panel p-8 md:p-12 rounded-3xl border border-red-500/40 max-w-2xl mx-auto shadow-[0_0_40px_rgba(220,38,38,0.15)] text-center animate-fade-in-up">
            <div className="w-12 h-12 rounded-full bg-red-950/60 border border-red-500/30 flex items-center justify-center mb-6 mx-auto">
              <Sparkles className="w-6 h-6 text-red-500" />
            </div>

            <span className="text-[10px] font-bold tracking-[0.25em] text-red-400 uppercase mb-2 block">
              Payment Confirmed
            </span>
            <h3 className="font-heading text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-4">
              YOUR CINEMA TICKET IS ACTIVE!
            </h3>
            
            <p className="text-zinc-400 text-xs md:text-sm font-light max-w-md mx-auto mb-8">
              Thank you for supporting independent cinema. Your virtual ticket has been validated and you have unlimited access for the next 48 hours.
            </p>

            {/* Virtual Ticket Graphic */}
            <div className="bg-zinc-950 border border-white/5 rounded-2xl max-w-md mx-auto overflow-hidden relative mb-8">
              {/* Ticket Edge punch holes */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-black border-r border-white/5 rounded-r-full z-20" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-black border-l border-white/5 rounded-l-full z-20" />
              
              <div className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-left">
                  <span className="text-[8px] font-bold text-red-500 tracking-[0.3em] uppercase block mb-1">
                    ACCESS CODE
                  </span>
                  <span className="font-mono text-lg font-black text-white tracking-widest">
                    REDLINE-57B6-805D
                  </span>
                  <span className="text-[9px] font-medium text-zinc-500 block mt-1.5 uppercase">
                    Expires: June 8, 2026
                  </span>
                </div>
                <div className="flex flex-col items-end border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
                  <span className="text-[8px] font-bold text-zinc-500 tracking-[0.2em] uppercase block mb-1">
                    STREAM STATUS
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-950/50 border border-red-500/20 text-[9px] font-bold tracking-wider text-red-400 uppercase">
                    Ready to Play
                  </span>
                </div>
              </div>
            </div>

            {/* Play Movie Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  window.location.hash = "trailer";
                }}
                className="group relative glass-button px-8 py-3.5 rounded-xl text-xs font-bold tracking-[0.2em] text-white uppercase flex items-center gap-2 overflow-hidden cursor-pointer"
              >
                <Tv className="w-4 h-4 text-red-500" />
                <span>Launch Stream Now</span>
              </button>
              <button
                onClick={() => setCheckoutState("idle")}
                className="text-[10px] font-bold text-zinc-500 hover:text-zinc-300 uppercase tracking-widest transition-colors"
              >
                Reset Ticket Simulator
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
