"use client";

import React from "react";
import { Sliders, ShieldCheck, Truck, Star, ArrowUpRight } from "lucide-react";
import { useApp } from "@/components/layout/AppProvider";
import { formatRupiah } from "@/lib/utils";
import Link from "next/link";

interface ImmersiveFeaturesSectionProps {
  onOpenAuth: () => void;
}

const FEATURES = [
  {
    icon: Sliders,
    title: "Setup & Intonasi Presisi Tanpa Kompromi",
    desc: "Setiap gitar dan instrumen disetel fret leveling, action senar, hingga intonasi mikro sebelum tiba di tangan Anda.",
  },
  {
    icon: ShieldCheck,
    title: "Kenyamanan & Tonewood Pilihan Terbaik",
    desc: "Material kayu pilihan dengan proteksi kelistrikan anti-dengung, nyaman dimainkan berjam-jam di panggung maupun studio.",
  },
  {
    icon: Truck,
    title: "Garansi Resmi & Packing Kayu Aman",
    desc: "Seluruh unit masuk dari distributor resmi bergaransi, dikirim menggunakan peti kayu pelindung dan asuransi penuh.",
  },
];

export function ImmersiveFeaturesSection({ onOpenAuth }: ImmersiveFeaturesSectionProps) {
  const { products, user, addToCart } = useApp();

  const spotlightProducts = products.slice(0, 4);

  const handleOrderClick = (productId: string) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    addToCart(productId, 1);
    window.location.href = "/catalog";
  };

  return (
    <section className="py-24 px-4 sm:px-6 bg-[#000000] text-[#E6E6E6] border-t border-white/[0.06]">
      <div className="max-w-[1160px] mx-auto space-y-24">
        {/* Part 1: IMMERSIVE 3-Column Feature Grid */}
        <div className="space-y-14">
          <div className="text-center max-w-[700px] mx-auto space-y-4">
            <span className="text-sm sm:text-base font-bold uppercase tracking-[4px] text-[#B41337] block">
              IMMERSIVE
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[0.04em] leading-[1.3] text-[#E6E6E6]">
              Rasakan Kualitas Suara Terbaik Bersama Dinasti Musik
            </h2>
            <p className="text-base sm:text-lg text-[#94979E] font-normal leading-[1.7]">
              Dari ruang latihan hingga panggung konser, setiap instrumen kami kurasi agar menghadirkan artikulasi nada yang jernih dan nyaman dimainkan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="p-7 rounded-[16px] bg-[#0B0D10] border border-white/[0.08] space-y-4 hover:border-white/20 transition-colors"
                >
                  <div className="w-11 h-11 rounded-[10px] bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#06C435]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-medium text-[#E6E6E6] leading-[1.4]">
                    {f.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#94979E] font-normal leading-[1.6]">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenAuth}
              className="h-12 px-6 rounded-[8px] bg-[#052019] hover:bg-[#083328] text-[#E6E6E6] text-sm font-medium border border-white/10 transition cursor-pointer"
            >
              Mulai Jelajah Gratis
            </button>
            <a
              href="#sorotan-produk"
              className="h-12 px-6 rounded-[8px] border-2 border-white/20 hover:border-white/50 text-[#E6E6E6] text-sm font-medium flex items-center transition cursor-pointer"
            >
              Lihat Produk
            </a>
          </div>
        </div>

        {/* Part 2: Products Spotlight (E-Commerce Grid linked to real DB products) */}
        <div id="sorotan-produk" className="space-y-10 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-sm font-bold uppercase tracking-[4px] text-[#B41337] block">
                EXPERIENCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[0.04em] text-[#E6E6E6]">
                Sorotan Produk
              </h2>
              <p className="text-base sm:text-lg text-[#94979E] font-normal leading-[1.7]">
                Jelajahi koleksi instrumen dan perlengkapan audio pilihan kami.
              </p>
            </div>

            {user ? (
              <Link
                href="/catalog"
                className="text-sm font-medium text-[#E6E6E6] hover:text-[#06C435] flex items-center gap-1.5 transition"
              >
                <span>Lihat Semua</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-sm font-medium text-[#E6E6E6] hover:text-[#06C435] flex items-center gap-1.5 transition cursor-pointer self-start md:self-auto"
              >
                <span>Lihat Semua</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {spotlightProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-[16px] bg-[#0B0D10] border border-white/[0.08] hover:border-white/20 p-4 flex flex-col justify-between space-y-4 transition-all duration-300 group"
              >
                <div className="space-y-3">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-[#E6E6E6] font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {(product.rating ?? 5.0).toFixed(1)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#B41337]/15 text-[#B41337] font-bold text-[10px] uppercase tracking-wider">
                      Original
                    </span>
                  </div>

                  {/* Product Photo */}
                  <div className="aspect-[4/3] rounded-[12px] overflow-hidden bg-black">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://i.pinimg.com/736x/e3/a1/ff/e3a1ffbc1a6e3593f8b2d0b78329cc10.jpg";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-base font-semibold text-[#E6E6E6] line-clamp-2 leading-snug">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#94979E]">
                      {product.category} • Siap kirim (Bandung)
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] space-y-3">
                  <div className="text-lg font-bold text-[#E6E6E6]">
                    {formatRupiah(product.price)}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOrderClick(product.id)}
                    className="w-full py-2.5 px-4 rounded-[8px] bg-[#06C435] hover:bg-[#05ad2f] text-[#000000] font-bold text-xs uppercase tracking-wider transition active:scale-95 shadow-[0_0_0_1px_rgba(0,85,255,0.12)] cursor-pointer"
                  >
                    Pesan Sekarang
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

export default ImmersiveFeaturesSection;
