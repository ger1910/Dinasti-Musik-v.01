"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
}

const HERO_SLIDES = [
  {
    badge: "SERIES 01",
    title: "Dinasti-40",
    subtitle: "Dengar Setiap Detail. Rasakan Setiap Nada.",
    trust: "Dipercaya 1.000+ Musisi & Produser Studio",
    image: "https://i.pinimg.com/736x/e3/a1/ff/e3a1ffbc1a6e3593f8b2d0b78329cc10.jpg",
    fallback: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=1200&auto=format&fit=crop&q=80",
    alt: "Koleksi Gitar Elektrik Premium Dinasti Musik",
  },
  {
    badge: "SERIES 02",
    title: "Studio-Pro",
    subtitle: "Kalibrasi Presisi. Siap Panggung & Rekaman.",
    trust: "Setup Luthier & Garansi Distributor Resmi",
    image: "https://i.pinimg.com/736x/60/8c/57/608c575a558c7ceb746c70a46be81166.jpg",
    fallback: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&auto=format&fit=crop&q=80",
    alt: "Gitar Elektrik Amplifier dan Drum Studio",
  },
  {
    badge: "SERIES 03",
    title: "Auris-Stage",
    subtitle: "Karakter Tone Murni untuk Musisi Indonesia.",
    trust: "Acoustic Testing Room di Bandung Showroom",
    image: "https://i.pinimg.com/736x/92/6f/7d/926f7d9883c362b6ea2afb70fad692cd.jpg",
    fallback: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&auto=format&fit=crop&q=80",
    alt: "Setup Keyboard dan Monitoring Audio Studio",
  },
];

const PARTNER_BRANDS = [
  "FENDER",
  "GIBSON",
  "YAMAHA",
  "ROLAND",
  "NEUMANN",
  "NORD",
  "MARTIN & CO",
];

export function Hero({ onExplore }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = HERO_SLIDES[activeSlide];

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const handleShowroom = () => {
    const el = document.getElementById("tentang-toko");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-[#000000] text-[#E6E6E6] pt-10 pb-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-[1160px] mx-auto space-y-12">
        {/* Top Carousel Controls & Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-[4px] text-[#B41337] block">
              DINASTI MUSIK • BANDUNG
            </span>
            <h2 className="text-xl sm:text-2xl font-medium tracking-[0.04em] text-[#E6E6E6]">
              Meningkatkan pengalaman suara bagi musisi &amp; audiophile.
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Slide sebelumnya"
              className="w-10 h-10 rounded-[8px] border border-white/15 bg-white/[0.04] hover:bg-white/10 flex items-center justify-center text-[#E6E6E6] transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide ? "w-6 bg-[#06C435]" : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Slide berikutnya"
              className="w-10 h-10 rounded-[8px] border border-white/15 bg-white/[0.04] hover:bg-white/10 flex items-center justify-center text-[#E6E6E6] transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bright Contrasting Spotlight Hero Card (Framer Auris-40 Style) */}
        <div className="rounded-[24px] bg-[#E6E6E6] text-[#0D1017] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-2xl overflow-hidden relative">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6 relative z-10">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[4px] text-[#B41337]">
              {current.badge}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-normal tracking-[0.04em] leading-[1.1] text-[#0D1017]">
              {current.title}
            </h1>

            <p className="text-base sm:text-lg text-[#0D1017]/80 font-normal leading-[1.6] max-w-md">
              {current.subtitle}
            </p>

            {/* Dual Framer-Style Buttons (radius 8px, height 48px) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onExplore}
                className="h-12 px-6 rounded-[8px] bg-[#052019] hover:bg-[#083328] text-[#E6E6E6] text-sm font-medium tracking-wide transition active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Belanja Produk</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleShowroom}
                className="h-12 px-6 rounded-[8px] bg-transparent hover:bg-[#0D1017]/5 text-[#0D1017] border-2 border-[#0D1017] text-sm font-medium tracking-wide transition active:scale-95 cursor-pointer"
              >
                Pelajari Lebih
              </button>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#0D1017]/65 pt-2">
              {current.trust}
            </p>
          </div>

          {/* Right Product Image */}
          <div className="lg:col-span-6">
            <div className="rounded-[18px] overflow-hidden bg-[#0D1017] aspect-[4/3] sm:aspect-[16/11] shadow-xl group">
              <img
                src={current.image}
                alt={current.alt}
                onError={(e) => {
                  e.currentTarget.src = current.fallback;
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {/* Partner / Brand Marquee Strip */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h3 className="text-sm sm:text-base font-medium text-[#94979E] shrink-0">
            Sudah dipercaya para musisi &amp; brand dunia
          </h3>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {PARTNER_BRANDS.map((brand) => (
              <span
                key={brand}
                className="text-xs sm:text-sm font-bold tracking-[0.2em] text-white/45 hover:text-[#E6E6E6] transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
