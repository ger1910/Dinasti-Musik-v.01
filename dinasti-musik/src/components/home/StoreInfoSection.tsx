"use client";

import React from "react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  Award,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Sparkles,
} from "lucide-react";
import { StoreConfig } from "@/types";

interface StoreInfoSectionProps {
  config?: StoreConfig | null;
  onOpenAuth?: () => void;
}

export function StoreInfoSection({ config, onOpenAuth }: StoreInfoSectionProps) {
  const storeName = config?.name || "Dinasti Musik";
  const address = config?.address || "Jl. Pasir Rahayu IV, CC No. 22, Bandung";
  const hours = config?.openingHours || "Senin – Sabtu: 09.00 – 18.00 WIB";
  const whatsapp = config?.whatsapp || "628992221537";
  const email = config?.email || "admin@dinastimusik.com";
  const bio =
    config?.bio ||
    "Dedikasi menyajikan instrumen musik kualitas panggung dan rekaman, dikurasi langsung oleh telinga musisi.";

  const highlights = [
    {
      icon: ShieldCheck,
      title: "100% Orisinal & Bergaransi",
      desc: "Distribusi resmi pabrikan dengan serial number terverifikasi tanpa barang rekondisi.",
    },
    {
      icon: Award,
      title: "Setup & Intonasi Siap Pakai",
      desc: "Fret leveling, string action nyaman, dan intonasi presisi sebelum dikirim.",
    },
    {
      icon: Truck,
      title: "Packing Kayu Berasuransi",
      desc: "Proteksi peti kayu kokoh dan perlindungan asuransi penuh ke seluruh Indonesia.",
    },
    {
      icon: Sparkles,
      title: "Konsultasi Nada & Sound Check",
      desc: "Diskusi karakter tone dan rekomendasi gear langsung bersama musisi kami.",
    },
  ];

  return (
    <section
      id="tentang-toko"
      className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto w-full bg-[#000000] text-[#F5F5F7] scroll-mt-16"
      aria-label="Tentang Dinasti Musik"
    >
      {/* Header Section: Minimalis Apple Style */}
      <div className="max-w-3xl mb-16 sm:mb-20">
        <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#86868B] uppercase block mb-3">
          Tentang {storeName}
        </span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#F5F5F7] tracking-[-0.035em] leading-[1.08]">
          Dedikasi untuk Musisi.
        </h2>
        <p className="text-base sm:text-lg text-[#86868B] mt-4 font-normal leading-relaxed">
          {bio}
        </p>
      </div>

      {/* 4 Keunggulan: Minimalis Tanpa Border Kotak (Borderless Features Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-20">
        {highlights.map((h, i) => {
          const Icon = h.icon;
          return (
            <div key={i} className="space-y-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#161617] border border-white/[0.08] flex items-center justify-center text-[#F5F5F7]">
                <Icon className="w-5 h-5 text-[#F5F5F7]" />
              </div>
              <h3 className="text-lg font-bold text-[#F5F5F7] tracking-tight">{h.title}</h3>
              <p className="text-sm text-[#86868B] font-normal leading-relaxed">{h.desc}</p>
            </div>
          );
        })}
      </div>

      {/* 2 Kolom Besar: Showroom & Testing Room ala Apple Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Kolom Kiri: Bandung Showroom */}
        <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-[#161617] border border-white/[0.05] flex flex-col justify-between space-y-8 shadow-xl">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-wider text-[#86868B] uppercase block mb-2">
                Showroom Fisik
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F7] tracking-tight">
                Bandung Showroom
              </h3>
            </div>

            <div className="space-y-4 text-xs sm:text-sm font-normal text-[#86868B]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F5F5F7] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#F5F5F7] font-medium">Alamat</strong>
                  <span>{address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F5F5F7] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#F5F5F7] font-medium">Jam Operasional</strong>
                  <span>{hours}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#F5F5F7] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#F5F5F7] font-medium">WhatsApp Konsultasi</strong>
                  <span>+{whatsapp}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F5F5F7] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[#F5F5F7] font-medium">Email Resmi</strong>
                  <span>{email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <a
              href={`https://wa.me/${whatsapp}?text=Halo%20Dinasti%20Musik,%20saya%20tertarik%20dengan%20koleksi%20instrumen%20Anda.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-[#F5F5F7] hover:bg-white text-[#000000] font-semibold text-xs tracking-tight uppercase transition flex items-center justify-center gap-2 shadow-sm active:scale-98 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Hubungi via WhatsApp</span>
            </a>

            {onOpenAuth && (
              <button
                type="button"
                onClick={onOpenAuth}
                className="w-full py-3 rounded-full border border-white/20 hover:bg-white/10 text-[#F5F5F7] text-xs font-semibold tracking-tight transition cursor-pointer"
              >
                Masuk ke Akun Pelanggan
              </button>
            )}
          </div>
        </div>

        {/* Kolom Kanan: Testing Room Showcase */}
        <div className="lg:col-span-7 rounded-3xl bg-[#161617] border border-white/[0.05] overflow-hidden relative min-h-[380px] flex flex-col justify-between p-8 sm:p-10 shadow-xl">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1600&auto=format&fit=crop&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161617] via-[#161617]/70 to-transparent" />

          <div className="relative z-10 space-y-3 max-w-lg">
            <span className="text-xs font-semibold tracking-wider text-[#86868B] uppercase block">
              Acoustic Testing Booth
            </span>
            <h4 className="text-2xl sm:text-3xl font-bold text-[#F5F5F7] tracking-tight">
              Coba Langsung Instrumen Impian Anda
            </h4>
            <p className="text-sm text-[#86868B] font-normal leading-relaxed">
              Ruang kedap suara standar studio dengan amp dan pedalboard rig untuk menguji respon frekuensi sebelum membawa instrumen pulang.
            </p>
          </div>

          <div className="relative z-10 pt-8 flex flex-wrap gap-2.5 text-xs font-medium">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#F5F5F7]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F5F5F7]" />
              <span>Soundproof Testing Room</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#F5F5F7]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F5F5F7]" />
              <span>Multi-Amp &amp; Pedal Setup</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#F5F5F7]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F5F5F7]" />
              <span>Luthier Inspection</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StoreInfoSection;
