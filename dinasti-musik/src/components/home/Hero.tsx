"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
}

const HERO_SLIDES = [
  {
    id: "gitar-bass",
    label: "Koleksi Gitar & Bass Pilihan",
    title: "Gitar & Bass Terkalibrasi Presisi.",
    subtitle:
      "Setiap unit Fender, Gibson, dan Martin disetel langsung oleh teknisi luthier sebelum dikirim ke studio atau panggung Anda.",
    ctaPrimary: "Jelajahi Koleksi",
    ctaSecondary: "Showroom Bandung",
    image:
      "https://images.unsplash.com/photo-1550985616-10810253b84d?w=1400&auto=format&fit=crop&q=85",
    alt: "Gitar listrik Gibson Les Paul dengan finishing kayu hangat",
  },
  {
    id: "studio-recording",
    label: "Setup Studio & Recording",
    title: "Perangkat Audio Berstandar Rekaman.",
    subtitle:
      "Mikrofon kondensor, audio interface, dan synthesizer pilihan untuk menjaga kejernihan sinyal di setiap sesi tracking dan mixing.",
    ctaPrimary: "Lihat Gear Studio",
    ctaSecondary: "Konsultasi Teknis",
    image:
      "https://i.pinimg.com/736x/92/6f/7d/926f7d9883c362b6ea2afb70fad692cd.jpg",
    alt: "Keyboard studio dan headphone monitoring di meja kerja audio",
  },
  {
    id: "drum-perkusi",
    label: "Drum & Perkusi Panggung",
    title: "Respon Dinamis untuk Panggung Live.",
    subtitle:
      "Kit drum akustik dan elektrik Roland V-Drums dengan tuning akurat untuk kebutuhan latihan harian maupun konser skala penuh.",
    ctaPrimary: "Eksplorasi Drum",
    ctaSecondary: "Coba di Showroom",
    image:
      "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1400&auto=format&fit=crop&q=85",
    alt: "Set drum panggung dan simbal dengan pencahayaan studio hangat",
  },
];

const BRANDS = [
  "Fender",
  "Gibson",
  "Yamaha",
  "Roland",
  "Neumann",
  "Nord",
  "Martin & Co",
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function Hero({ onExplore }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (nextIdx: number) => {
    setDirection(nextIdx > activeSlide ? 1 : -1);
    setActiveSlide(nextIdx);
  };

  const nextSlide = () => {
    setDirection(1);
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const scrollToShowroom = () => {
    const el = document.getElementById("showroom");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="pt-8 pb-16 px-4 sm:px-6 bg-[#F7F7F5] text-[#111111]">
      <div className="max-w-[1160px] mx-auto space-y-12">
        {/* Top Row: Editorial Tagline + Animated Pill Progress & Arrow Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-medium tracking-wide text-[#666662]">
              Dinasti Musik Bandung • Est. 2018
            </span>
            <p className="text-sm sm:text-base font-medium text-[#111111]">
              Instrumen musik orisinal dan perangkat audio profesional.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {/* Animated Pill Progress Indicator */}
            <div className="flex items-center gap-1.5 bg-[#ECECE8] px-3 py-2 rounded-full border border-[#E2E2DD]">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Pilih slide ${slide.label}`}
                  className="relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer"
                  style={{ width: idx === activeSlide ? 28 : 8 }}
                >
                  <span
                    className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                      idx === activeSlide ? "bg-[#111111]" : "bg-[#111111]/20 hover:bg-[#111111]/40"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <motion.button
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={prevSlide}
                aria-label="Slide sebelumnya"
                className="w-9 h-9 rounded-full bg-white border border-[#E2E2DD] hover:border-[#111111]/30 flex items-center justify-center text-[#111111] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={nextSlide}
                aria-label="Slide berikutnya"
                className="w-9 h-9 rounded-full bg-white border border-[#E2E2DD] hover:border-[#111111]/30 flex items-center justify-center text-[#111111] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Editorial Split Hero Showcase inside Soft Stone Gray (#ECECE8) Container */}
        <div className="rounded-[28px] bg-[#ECECE8] border border-[#E2E2DD] p-6 sm:p-10 lg:p-14 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Text Column */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-block text-xs font-medium text-[#666662] tracking-wide">
                  0{activeSlide + 1} / {current.label}
                </span>

                <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111111]">
                  {current.title}
                </h1>

                <p className="text-base sm:text-lg text-[#666662] leading-relaxed max-w-lg">
                  {current.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={onExplore}
                    className="h-12 px-6 rounded-full bg-[#111111] hover:bg-[#2A2A28] text-white text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>{current.ctaPrimary}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={scrollToShowroom}
                    className="h-12 px-6 rounded-full bg-white/70 hover:bg-white text-[#111111] border border-[#E2E2DD] text-sm font-medium transition-colors cursor-pointer"
                  >
                    {current.ctaSecondary}
                  </motion.button>
                </div>
              </div>

              {/* Right Hardware Image with Subtle Scale Settle */}
              <div className="lg:col-span-6">
                <div className="rounded-[20px] overflow-hidden bg-white border border-[#E2E2DD] aspect-[4/3] shadow-sm">
                  <motion.img
                    key={`img-${current.id}`}
                    src={current.image}
                    alt={current.alt}
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: EASE_OUT }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Authentic Brand Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="pt-6 border-t border-[#E2E2DD] flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <span className="text-xs font-medium text-[#666662]">
            Distributor &amp; kurator merek instrumen resmi
          </span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {BRANDS.map((brand) => (
              <span
                key={brand}
                className="text-sm sm:text-base font-semibold tracking-tight text-[#111111]/60 hover:text-[#111111] transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
