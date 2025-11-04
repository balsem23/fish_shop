import React from "react";
import FishScene from "./3d/FishScene";

export default function Hero() {
  return (
    <section className="relative">
      {/* sea-like background with reflection */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#0EA5E9_0%,#0B1730_45%,#060B18_100%)]" />
        <div className="absolute inset-0 opacity-30 sea-sheen" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(60%_40%_at_50%_0%,transparent_30%,#060B18_95%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-40 lg:pb-56">
        <div className="grid grid-cols-1 lg:grid-cols-[520px_1fr] gap-10 items-center">
          {/* left copy */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Fresh Seafood <span className="text-cyan-300">From Italy Directly yo your Table</span>
            </h1>
            <p className="mt-4 text-lg text-slate-200/90 max-w-prose">
            Your Premium Destination For Authentic Italian Seafood 
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="rounded-2xl px-5 py-3 bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-300/30"
              >
                Shop Now
              </a>
              <a
                href="#"
                className="rounded-2xl px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/15"
              >
                Browse Categories
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-300/80">
              The fish on the right swims naturally and reacts subtly to your mouse.
            </p>
          </div>

          {/* right: free 3D area */}
          <div className="relative">
            <FishScene />
          </div>
        </div>
      </div>

      {/* decorative wave divider */}
      <div className="relative -mt-24 h-24">
        <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
          <path fill="url(#wave)" d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" />
          <defs>
            <linearGradient id="wave" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#060B18" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
