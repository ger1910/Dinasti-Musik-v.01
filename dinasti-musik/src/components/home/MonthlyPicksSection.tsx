"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: "gitar-bass",
    title: "Gitar & Bass",
    subtitle: "Elektrik, akustik, dan bass solid-body siap panggung.",
    image:
      "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=900&auto=format&fit=crop&q=80",
    alt: "Gitar listrik Fender Stratocaster",
  },
  {
    id: "audio-studio",
    title: "Sistem Audio Studio",
    subtitle: "Mikrofon kondensor, interface, dan monitor referensi.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=900&auto=format&fit=crop&q=80",
    alt: "Mikrofon kondensor studio profesional",
  },
  {
    id: "keys-synth",
    title: "Keys & Synth",
    subtitle: "Upright piano, stage keyboard, dan synthesizer analog.",
    image:
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=900&auto=format&fit=crop&q=80",
    alt: "Piano akustik hitam klasik",
  },
  {
    id: "drum-perkusi",
    title: "Drum & Perkusi",
    subtitle: "Kit drum elektrik V-Drums, shell akustik, dan amplifier.",
    image:
      "https://i.pinimg.com/736x/60/8c/57/608c575a558c7ceb746c70a46be81166.jpg",
    alt: "Set drum, amplifier, dan gitar elektrik di studio",
  },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function MonthlyPicksSection({ onExplore }: { onExplore: () => void }) {
  return (
    <section
      id="kategori"
      className="py-20 px-4 sm:px-6 bg-[#F7F7F5] text-[#111111]"
    >
      <div className="max-w-[1160px] mx-auto space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-medium text-[#666662] block">
              Kategori Instrumen
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#111111]">
              Belanja Berdasarkan Kategori
            </h2>
          </div>

          <button
            type="button"
            onClick={onExplore}
            className="text-xs font-medium text-[#111111] hover:text-[#666662] transition-colors flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
          >
            <span>Lihat Sorotan Produk</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* 4 Clean Visual Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_OUT }}
              whileHover={{ y: -4 }}
              onClick={onExplore}
              className="group rounded-[20px] bg-white border border-[#E2E2DD] overflow-hidden cursor-pointer flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(17,17,17,0.06)]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#ECECE8]">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="p-5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[#111111] tracking-tight">
                    {cat.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#666662] group-hover:text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="text-xs text-[#666662] leading-relaxed">
                  {cat.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MonthlyPicksSection;
