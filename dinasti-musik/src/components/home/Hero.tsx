"use client";

import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  const handleShowroomClick = () => {
    const el = document.getElementById("tentang-toko");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden bg-[#000000] text-[#F5F5F7] pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Background Soft Lighting Wash */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(187,106,51,0.12)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000000]/50 to-[#000000]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        {/* Subtle Category Pill Tag */}
        <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#86868B] mb-4">
          Dinasti Musik Showroom
        </span>

        {/* Apple-style H1: Tight Letter Spacing (-0.035em), Pure Sans-Serif */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#F5F5F7] tracking-[-0.035em] leading-[1.05] max-w-4xl mx-auto">
          Instrumen Pilihan Musisi.
        </h1>

        {/* Short & Punchy Subtitle: Max 2 lines */}
        <p className="mt-4 sm:mt-6 text-base sm:text-xl md:text-2xl text-[#86868B] font-normal max-w-2xl mx-auto leading-relaxed tracking-[-0.015em]">
          Dikalibrasi presisi dan siap panggung. Tanpa perlu disetel ulang.
        </p>

        {/* Action Buttons: 2 Capsule Buttons (Solid & Outline) */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={onExplore}
            className="px-7 py-3 rounded-full bg-[#F5F5F7] hover:bg-white text-[#000000] font-semibold text-sm tracking-tight transition-all duration-200 active:scale-95 shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <span>Jelajahi Koleksi</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleShowroomClick}
            className="px-7 py-3 rounded-full bg-transparent hover:bg-white/10 text-[#F5F5F7] border border-white/25 font-semibold text-sm tracking-tight transition-all duration-200 active:scale-95 cursor-pointer"
          >
            Kunjungi Showroom
          </button>
        </div>

        {/* Hero Visual Asset Showcase */}
        <div className="mt-14 sm:mt-16 w-full max-w-4xl rounded-3xl overflow-hidden bg-[#161617] border border-white/[0.08] shadow-2xl group relative">
          <img
            src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1600&auto=format&fit=crop&q=80"
            alt="Studio Grade Music Instruments"
            className="w-full h-[320px] sm:h-[440px] md:h-[500px] object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161617] via-transparent to-transparent opacity-80 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
