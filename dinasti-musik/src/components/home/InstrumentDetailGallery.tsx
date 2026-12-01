"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface StudioCard {
  id: string;
  series: string;
  title: string;
  desc: string;
  image: string;
  fallback: string;
}

const STUDIO_CARDS: StudioCard[] = [
  {
    id: "card-1",
    series: "SERI REKAMAN",
    title: "Vinyl & Headphone Monitoring",
    desc: "Akurasi frekuensi netral untuk mixing, mastering, dan sesi dengar analog.",
    image: "https://i.pinimg.com/736x/18/50/23/18502312f69049a03d08b92f0ed5196e.jpg",
    fallback: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "card-2",
    series: "SERI AKUSTIK",
    title: "Grand Piano & Studio Keys",
    desc: "Respon tuts Graded Hammer Action dengan dinamika natural seperti piano konser.",
    image: "https://i.pinimg.com/236x/17/c0/3c/17c03c9f62703bb3aad1b5c9d0cc3e0b.jpg",
    fallback: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "card-3",
    series: "SERI SHOWROOM",
    title: "Koleksi Lengkap Instrumen",
    desc: "Gitar, bass, ampli, dan mikrofon siap uji langsung di ruang akustik Bandung.",
    image: "https://i.pinimg.com/236x/cd/27/1a/cd271a59d84157d679713dfc454cd600.jpg",
    fallback: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=80",
  },
];

export function InstrumentDetailGallery({ onOpenAuth }: { onOpenAuth?: () => void }) {
  const scrollToStore = () => {
    const el = document.getElementById("tentang-toko");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="galeri-detail"
      className="py-20 px-4 sm:px-6 bg-[#000000] text-[#E6E6E6] border-t border-white/[0.06]"
      aria-label="Spotlight & Studio Showcase"
    >
      <div className="max-w-[1160px] mx-auto space-y-24">
        {/* 1. Second Spotlight Card (Framer Auris-50 Style) */}
        <div className="rounded-[24px] bg-[#101216] border border-white/[0.08] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-2xl overflow-hidden">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[4px] text-[#B41337]">
              STUDIO EDITION
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-[56px] font-normal tracking-[0.04em] leading-[1.1] text-[#E6E6E6]">
              Dinasti-50
            </h2>

            <p className="text-base sm:text-lg text-[#94979E] font-normal leading-[1.6] max-w-md">
              Dengar Setiap Detail. Rasakan Setiap Ketukan. Dirancang untuk produser musik dan musisi panggung.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => (onOpenAuth ? onOpenAuth() : scrollToStore())}
                className="h-12 px-6 rounded-[8px] bg-[#06C435] hover:bg-[#05ad2f] text-[#000000] text-sm font-bold tracking-wide transition active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <span>Belanja Sekarang</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToStore}
                className="h-12 px-6 rounded-[8px] bg-transparent hover:bg-white/5 text-[#E6E6E6] border-2 border-white/25 text-sm font-medium tracking-wide transition active:scale-95 cursor-pointer"
              >
                Pelajari Detail
              </button>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#94979E] pt-1">
              Dipercaya 1.000+ Musisi &amp; Produser Studio Indonesia
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[18px] overflow-hidden bg-black aspect-[4/3] border border-white/10 group">
              <img
                src="https://i.pinimg.com/736x/92/6f/7d/926f7d9883c362b6ea2afb70fad692cd.jpg"
                alt="Dinasti-50 Studio Setup"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&auto=format&fit=crop&q=80";
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {/* 2. Immersive Promo Banner (Framer 3D-Surround Promo Section) */}
        <div className="rounded-[24px] bg-[#0B0D10] border border-white/[0.08] p-8 sm:p-12 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-sm font-bold uppercase tracking-[4px] text-[#B41337] block">
              IMMERSIVE
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[0.04em] text-[#E6E6E6]">
              Jelajahi Pengalaman Audio &amp; Instrumen Studio
            </h2>
            <p className="text-base text-[#94979E] font-normal leading-[1.7]">
              Dapatkan nilai tambah eksklusif di setiap pembelian instrumen musik di Bandung Showroom maupun pemesanan online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            <div className="p-6 rounded-[16px] bg-black/70 border border-white/10 text-left space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#06C435]/15 text-[#06C435] text-xs font-bold tracking-wider uppercase">
                GRATIS SETUP
              </span>
              <h3 className="text-xl font-semibold text-[#E6E6E6]">
                Kalibrasi Luthier &amp; Intonasi
              </h3>
              <p className="text-sm text-[#94979E]">
                Penyetelan action senar, neck relief, dan cek kelistrikan gratis senilai Rp 350.000.
              </p>
            </div>

            <div className="p-6 rounded-[16px] bg-black/70 border border-white/10 text-left space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#B41337]/15 text-[#B41337] text-xs font-bold tracking-wider uppercase">
                PROTEKSI PENUH
              </span>
              <h3 className="text-xl font-semibold text-[#E6E6E6]">
                Packing Kayu &amp; Asuransi
              </h3>
              <p className="text-sm text-[#94979E]">
                Pengemasan peti kayu khusus alat musik yang aman dikirim ke seluruh kota di Indonesia.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#sorotan-produk"
              className="h-12 px-6 rounded-[8px] bg-[#06C435] hover:bg-[#05ad2f] text-[#000000] text-sm font-bold flex items-center gap-2 transition"
            >
              <span>Belanja Sekarang</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => (onOpenAuth ? onOpenAuth() : scrollToStore())}
              className="h-12 px-6 rounded-[8px] border-2 border-white/20 hover:border-white/50 text-[#E6E6E6] text-sm font-medium transition cursor-pointer"
            >
              Lihat Katalog
            </button>
          </div>
        </div>

        {/* 3. Studio Audio Quality (3-Card Showcase) */}
        <div className="space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[0.04em] text-[#E6E6E6]">
              Temukan Kualitas Audio Studio
            </h2>
            <p className="text-base sm:text-lg text-[#94979E] font-normal leading-[1.7]">
              Nikmati pilihan instrumen dan gear studio yang telah dikurasi dengan standar profesional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDIO_CARDS.map((card) => (
              <div
                key={card.id}
                className="rounded-[16px] bg-[#0B0D10] border border-white/[0.08] hover:border-white/25 overflow-hidden flex flex-col justify-between group transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={card.image}
                    alt={card.title}
                    onError={(e) => {
                      e.currentTarget.src = card.fallback;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#B41337] block">
                      {card.series}
                    </span>
                    <h4 className="text-xl font-semibold text-[#E6E6E6]">{card.title}</h4>
                    <p className="text-sm text-[#94979E] leading-relaxed">{card.desc}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => (onOpenAuth ? onOpenAuth() : scrollToStore())}
                    className="pt-2 text-xs font-semibold uppercase tracking-[2px] text-[#E6E6E6] hover:text-[#06C435] flex items-center gap-1.5 transition cursor-pointer self-start"
                  >
                    <span>Pelajari Lebih</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default InstrumentDetailGallery;
