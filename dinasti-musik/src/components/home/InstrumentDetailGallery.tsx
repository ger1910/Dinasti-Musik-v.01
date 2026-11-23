"use client";

import React, { useState } from "react";
import { ChevronRight, ShieldCheck } from "lucide-react";

interface InstrumentDetail {
  id: string;
  category: "Gitar & Bass" | "Keys & Synth" | "Drum & Studio" | "Audio & Studio";
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  specs: { label: string; value: string }[];
}

const DETAILS_DATA: InstrumentDetail[] = [
  {
    id: "wood-grain",
    category: "Gitar & Bass",
    title: "Serat Tonewood & Fret Leveling",
    subtitle: "Selected Alder & Indian Rosewood",
    desc: "Finishing tipis satin lacquer menjaga resonansi kayu tetap murni. Fret dressing presisi untuk kenyamanan bermain solo berjam-jam.",
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=1200&auto=format&fit=crop&q=80",
    specs: [
      { label: "Profil Neck", value: "Modern C Shape (9.5\" Radius)" },
      { label: "Action Senar", value: "Low Action (1.5mm - 1.8mm)" },
      { label: "Material Nut", value: "Natural Bone 42mm" },
    ],
  },
  {
    id: "electronics",
    category: "Gitar & Bass",
    title: "Pickup Hand-Wound & Shielding",
    subtitle: "Alnico V Voicing & Low Noise Floor",
    desc: "Artikulasi nada transparan dengan dynamic range luas. Rongga elektronik berpelindung conductive tape untuk meredam dengung frekuensi tinggi.",
    image: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=1200&auto=format&fit=crop&q=80",
    specs: [
      { label: "Konfigurasi Magnet", value: "Alnico V Hand-Wound" },
      { label: "Potensiometer", value: "CTS 250k / 500k Smooth Sweep" },
      { label: "Noise Rejection", value: "Full Conductive Shielding" },
    ],
  },
  {
    id: "hardware",
    category: "Gitar & Bass",
    title: "Tremolo Steel Block & Tuners",
    subtitle: "Kestabilan Pitch & Sustain Maksimal",
    desc: "Tuning machine berasio 18:1 anti-slip untuk kestabilan nada saat bending ekstrem. Blok baja padat menyalurkan getaran senar secara optimal.",
    image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=1200&auto=format&fit=crop&q=80",
    specs: [
      { label: "Rasio Tuning Pegs", value: "18:1 Sealed Die-Cast" },
      { label: "Material Bridge", value: "Cold Rolled Solid Steel" },
      { label: "Kalibrasi Intonasi", value: "Micro-Tuned per Senar" },
    ],
  },
  {
    id: "keys-feel",
    category: "Keys & Synth",
    title: "Keybed Graded Hammer Action",
    subtitle: "Sentuhan Akustik Otentik Grand Piano",
    desc: "Bobot tuts bawah bergradasi ke oktaf atas persis piano akustik konser. Tri-sensor mendeteksi dinamika pianissimo hingga fortissimo secara instan.",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&auto=format&fit=crop&q=80",
    specs: [
      { label: "Mekanisme Tuts", value: "Graded Hammer Action II" },
      { label: "Sensitivitas", value: "Tri-Sensor Dynamic Velocity" },
      { label: "Tekstur Permukaan", value: "Ivory & Ebony Touch Feel" },
    ],
  },
  {
    id: "drum-studio",
    category: "Drum & Studio",
    title: "Birch Shell Acoustic Drums",
    subtitle: "Punch Kick Rapat & Resonansi Terkontrol",
    desc: "Kayu birch pilihan 6-ply dengan bearing edge 45 derajat. Menghasilkan respon attack yang tegas, fokus, dan bebas frekuensi liar.",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1200&auto=format&fit=crop&q=80",
    specs: [
      { label: "Konstruksi Shell", value: "6-Ply 100% Selected Birch" },
      { label: "Hoop", value: "2.3mm Triple-Flanged Steel" },
      { label: "Bearing Edge", value: "Precision 45° Hand-Cut" },
    ],
  },
  {
    id: "audio-studio",
    category: "Audio & Studio",
    title: "Studio Interface & DSP Engine",
    subtitle: "Konversi 24-bit/192kHz Resolusi Tinggi",
    desc: "Preamp transparan dengan dynamic range ultra-lebar untuk merekam vokal dan instrumen tanpa distorsi suara.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&auto=format&fit=crop&q=80",
    specs: [
      { label: "Resolusi Audio", value: "24-bit / 192 kHz Pristine" },
      { label: "Dynamic Range", value: "127 dB Ultra-Low Noise" },
      { label: "Konektivitas", value: "Thunderbolt & High-Speed USB" },
    ],
  },
];

export function InstrumentDetailGallery() {
  const [activeItem, setActiveItem] = useState<InstrumentDetail>(DETAILS_DATA[0]);

  // Fallback image in case of broken link
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src =
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&auto=format&fit=crop&q=80";
  };

  return (
    <section
      id="galeri-detail"
      className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto w-full bg-[#000000] text-[#F5F5F7]"
      aria-label="Detail Instrumen Pilihan"
    >
      {/* Section Header: Sans-Serif Minimalis ala Apple */}
      <div className="max-w-3xl mb-16 sm:mb-20">
        <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#86868B] uppercase block mb-3">
          Rekayasa &amp; Detail Material
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#F5F5F7] tracking-[-0.035em] leading-[1.08]">
          Detail Instrumen Resolusi Tinggi.
        </h2>
        <p className="text-base sm:text-lg text-[#86868B] mt-4 font-normal leading-relaxed">
          Setiap detail dipersiapkan langsung di workshop kami untuk performa panggung maksimal.
        </p>
      </div>

      {/* Featured Detail Stage: Tanpa Teks Menumpuk di Atas Foto */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#161617] rounded-3xl p-6 sm:p-10 mb-16 border border-white/[0.05]">
        {/* Left: Foto Bersih, Tajam & Utuh Tanpa Badge Menumpuk */}
        <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-[#0A0A0A] aspect-[16/10] relative group">
          <img
            src={activeItem.image}
            alt={activeItem.title}
            onError={handleImageError}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
          />
        </div>

        {/* Right: Spesifikasi dengan Garis Pemisah Tipis 1px */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#86868B] uppercase block mb-2">
              {activeItem.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F7] tracking-tight leading-snug">
              {activeItem.title}
            </h3>
            <p className="text-sm text-[#86868B] mt-2 mb-6 font-normal leading-relaxed">
              {activeItem.desc}
            </p>
          </div>

          {/* Specs List with Subtle 1px Divider Lines */}
          <div className="space-y-0 border-t border-white/10 pt-1">
            {activeItem.specs.map((spec, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-3 border-b border-white/10 text-xs sm:text-sm"
              >
                <span className="text-[#86868B] font-normal">{spec.label}</span>
                <span className="text-[#F5F5F7] font-medium tracking-tight">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2.5 text-xs text-[#86868B]">
            <ShieldCheck className="w-4 h-4 text-[#F5F5F7] shrink-0" />
            <span>Telah melalui kalibrasi teknisi luthier Dinasti Musik.</span>
          </div>
        </div>
      </div>

      {/* Bento Grid 2 Kolom Simetris (Apple Style 2-Column Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DETAILS_DATA.map((item) => {
          const isSelected = activeItem.id === item.id;
          return (
            <div
              key={item.id}
              onClick={() => {
                setActiveItem(item);
                const el = document.getElementById("galeri-detail");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className={`p-7 sm:p-9 rounded-3xl cursor-pointer transition-all duration-300 flex flex-col justify-between group border ${
                isSelected
                  ? "bg-[#1C1C1E] border-white/20 shadow-xl"
                  : "bg-[#161617] border-white/[0.04] hover:bg-[#1A1A1B] hover:border-white/10"
              }`}
            >
              {/* Header Kartu: Label, Judul, Subjudul Singkat */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold tracking-wider text-[#86868B] uppercase block">
                  {item.category}
                </span>
                <h4 className="text-xl sm:text-2xl font-bold text-[#F5F5F7] tracking-tight group-hover:text-white transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#86868B] line-clamp-1 font-normal">
                  {item.subtitle}
                </p>
              </div>

              {/* Gambar Besar & Bersih di Bagian Bawah Kartu */}
              <div className="mt-6 rounded-2xl overflow-hidden bg-[#0A0A0A] aspect-[16/10] relative">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={handleImageError}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>

              {/* Footer Tombol Interaktif Tipis */}
              <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold">
                <span className="text-[#86868B]">Pelajari Spesifikasi</span>
                <span className="text-[#F5F5F7] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Buka</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default InstrumentDetailGallery;
