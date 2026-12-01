"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface MonthlyPickItem {
  id: string;
  tag: string;
  title: string;
  image: string;
  fallback: string;
}

const PICKS: MonthlyPickItem[] = [
  {
    id: "pick-1",
    tag: "3D-Setup Luthier",
    title: "Gitar Elektrik Custom",
    image: "https://i.pinimg.com/736x/e3/a1/ff/e3a1ffbc1a6e3593f8b2d0b78329cc10.jpg",
    fallback: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "pick-2",
    tag: "Hi-Quality",
    title: "Sistem Audio Studio",
    image: "https://i.pinimg.com/736x/92/6f/7d/926f7d9883c362b6ea2afb70fad692cd.jpg",
    fallback: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "pick-3",
    tag: "Pure Sound",
    title: "Monitoring & Vinyl",
    image: "https://i.pinimg.com/736x/18/50/23/18502312f69049a03d08b92f0ed5196e.jpg",
    fallback: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "pick-4",
    tag: "Stage-Ready",
    title: "Amp & Drum Rig",
    image: "https://i.pinimg.com/736x/60/8c/57/608c575a558c7ceb746c70a46be81166.jpg",
    fallback: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&auto=format&fit=crop&q=80",
  },
];

export function MonthlyPicksSection({ onExplore }: { onExplore: () => void }) {
  return (
    <section
      id="pilihan-bulan-ini"
      className="py-20 px-4 sm:px-6 bg-[#000000] text-[#E6E6E6] border-t border-white/[0.06]"
    >
      <div className="max-w-[1160px] mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[0.04em] text-[#E6E6E6]">
              Pilihan Bulan Ini
            </h2>
            <p className="text-base sm:text-lg text-[#94979E] font-normal max-w-xl leading-[1.7]">
              Kurasi instrumen &amp; teknologi suara mutakhir untuk performa yang menggerakkan panggung Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onExplore}
            className="text-xs font-semibold uppercase tracking-[2px] text-[#E6E6E6] hover:text-[#06C435] transition flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
          >
            <span>Lihat Semua</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Column Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PICKS.map((item) => (
            <div
              key={item.id}
              onClick={onExplore}
              className="group rounded-[16px] bg-[#0B0D10] border border-white/[0.08] hover:border-white/25 overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden bg-black">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.src = item.fallback;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#06C435] block">
                  {item.tag}
                </span>
                <h4 className="text-lg font-semibold text-[#E6E6E6] leading-snug group-hover:text-white transition-colors">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MonthlyPicksSection;
