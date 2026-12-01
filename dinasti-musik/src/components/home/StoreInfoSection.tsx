"use client";

import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  ChevronDown,
  Music2,
  CheckCircle2,
} from "lucide-react";
import { StoreConfig } from "@/types";
import Link from "next/link";

interface StoreInfoSectionProps {
  config?: StoreConfig | null;
  onOpenAuth?: () => void;
}

const FAQS = [
  {
    q: "Apa yang membuat instrumen di Dinasti Musik berbeda?",
    a: "Setiap gitar, bass, keyboard, dan gear studio melewati inspeksi luthier serta penyetelan action senar dan intonasi mikro sebelum dikirim. Instrumen langsung siap pakai tanpa perlu disetel ulang.",
  },
  {
    q: "Apakah semua produk bergaransi resmi dan orisinal?",
    a: "Ya, 100% produk kami berasal dari distributor resmi dengan nomor seri terverifikasi pabrikan dan perlindungan garansi penuh.",
  },
  {
    q: "Bagaimana keamanan pengiriman ke luar kota Bandung?",
    a: "Kami menggunakan peti kayu khusus alat musik, pelapisan bubble wrap tebal, dan asuransi pengiriman penuh ke seluruh Indonesia.",
  },
  {
    q: "Bisakah mencoba instrumen langsung di showroom?",
    a: "Tentu! Anda dapat mengunjungi Bandung Showroom kami yang dilengkapi ruang akustik kedap suara, multi-amp, dan pedalboard untuk mencoba langsung karakter suara.",
  },
  {
    q: "Bagaimana cara berkonsultasi sebelum membeli?",
    a: "Anda bisa langsung menekan tombol WhatsApp untuk berdiskusi mengenai karakter tone, profil neck, dan rekomendasi gear bersama tim musisi kami.",
  },
];

export function StoreInfoSection({ config, onOpenAuth }: StoreInfoSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const storeName = config?.name || "Dinasti Musik";
  const address = config?.address || "Jl. Pasir Rahayu IV, CC No. 22, Bandung";
  const hours = config?.openingHours || "Senin – Sabtu: 09.00 – 18.00 WIB";
  const whatsapp = config?.whatsapp || "628992221537";
  const email = config?.email || "admin@dinastimusik.com";
  const bio =
    config?.bio ||
    "Dedikasi menyajikan instrumen musik kualitas panggung dan rekaman, dikurasi langsung oleh telinga musisi.";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <div id="tentang-toko" className="bg-[#000000] text-[#E6E6E6] border-t border-white/[0.06] scroll-mt-16">
      <section className="py-24 px-4 sm:px-6 max-w-[1160px] mx-auto space-y-24">
        {/* 1. FAQ Accordion (Mirrors Auris "Welcome to Beyond FAQ!") */}
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-sm font-bold uppercase tracking-[4px] text-[#B41337] block">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[0.04em] text-[#E6E6E6]">
              Pertanyaan yang Sering Diajukan
            </h2>
            <h3 className="text-base sm:text-lg font-medium text-[#94979E]">
              Semua yang Perlu Anda Ketahui Tentang {storeName}
            </h3>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-[12px] bg-[#0B0D10] border border-white/[0.08] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left gap-4 hover:bg-white/[0.02] transition cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#E6E6E6]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#94979E] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#06C435]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#94979E] leading-relaxed border-t border-white/[0.05] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Bandung Showroom & Testing Room */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 p-8 rounded-[20px] bg-[#0B0D10] border border-white/[0.08] flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[3px] text-[#B41337] block mb-2">
                  KUNJUNGI KAMI
                </span>
                <h3 className="text-2xl sm:text-3xl font-normal tracking-[0.03em] text-[#E6E6E6]">
                  Bandung Showroom
                </h3>
                <p className="text-sm text-[#94979E] mt-2 leading-relaxed">{bio}</p>
              </div>

              <div className="space-y-3.5 text-sm text-[#94979E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#06C435] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#E6E6E6] font-medium">Alamat</strong>
                    <span>{address}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#06C435] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#E6E6E6] font-medium">Jam Operasional</strong>
                    <span>{hours}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#06C435] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#E6E6E6] font-medium">WhatsApp Konsultasi</strong>
                    <span>+{whatsapp}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#06C435] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#E6E6E6] font-medium">Email Resmi</strong>
                    <span>{email}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/[0.08]">
              <a
                href={`https://wa.me/${whatsapp}?text=Halo%20Dinasti%20Musik,%20saya%20tertarik%20dengan%20koleksi%20instrumen%20Anda.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-[8px] bg-[#06C435] hover:bg-[#05ad2f] text-[#000000] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi via WhatsApp</span>
              </a>

              {onOpenAuth && (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="w-full h-11 rounded-[8px] border border-white/20 hover:bg-white/5 text-[#E6E6E6] text-xs font-semibold tracking-wide transition cursor-pointer"
                >
                  Masuk ke Akun Pelanggan
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[20px] bg-[#0B0D10] border border-white/[0.08] overflow-hidden relative min-h-[380px] flex flex-col justify-between p-8 sm:p-10">
            <img
              src="https://i.pinimg.com/236x/ac/dc/7f/acdc7fc09be8ac5d6059ee0e6bbdf95f.jpg"
              alt="Showroom Dinasti Musik"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1600&auto=format&fit=crop&q=80";
              }}
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/65 to-transparent" />

            <div className="relative z-10 space-y-3 max-w-lg">
              <span className="text-xs font-bold uppercase tracking-[3px] text-[#06C435] block">
                SHOWROOM &amp; TESTING ROOM
              </span>
              <h4 className="text-2xl sm:text-3xl font-normal tracking-[0.03em] text-[#E6E6E6]">
                Coba Langsung Instrumen Impian Anda
              </h4>
              <p className="text-sm text-[#94979E] leading-relaxed">
                Ruang kedap suara standar studio dengan ampli dan pedalboard rig untuk menguji karakter frekuensi sebelum membawa pulang instrumen pilihan Anda.
              </p>
            </div>

            <div className="relative z-10 pt-8 flex flex-wrap gap-2.5 text-xs font-medium">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[8px] bg-black/75 backdrop-blur-md border border-white/10 text-[#E6E6E6]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#06C435]" />
                <span>Soundproof Testing Room</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[8px] bg-black/75 backdrop-blur-md border border-white/10 text-[#E6E6E6]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#06C435]" />
                <span>Multi-Amp &amp; Pedal Setup</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[8px] bg-black/75 backdrop-blur-md border border-white/10 text-[#E6E6E6]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#06C435]" />
                <span>Luthier Inspection</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Newsletter CTA (Mirrors Auris "Get Notifications For Each Fresh Post") */}
        <div className="rounded-[20px] bg-[#0B0D10] border border-white/[0.08] p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-normal tracking-[0.04em] text-[#E6E6E6]">
            Dapatkan Notifikasi Stok &amp; Rilisan Terbaru
          </h2>
          <p className="text-sm sm:text-base text-[#94979E] max-w-lg mx-auto">
            Jadilah yang pertama tahu saat gitar custom, synth, atau perlengkapan studio langka tiba di Bandung Showroom.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#06C435]/15 border border-[#06C435]/30 text-[#06C435] text-sm font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>Terima kasih! Email Anda sudah terdaftar.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="email@anda.com"
                className="w-full h-12 px-5 rounded-[8px] bg-[#000000] border border-white/20 text-white placeholder-[#94979E] text-sm focus:outline-none focus:border-white/60 transition"
              />
              <button
                type="submit"
                className="w-full sm:w-36 h-12 rounded-[8px] bg-[#E6E6E6] hover:bg-white text-[#000000] font-semibold text-sm transition shrink-0 cursor-pointer"
              >
                Kirim
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 4. Framer-Style Minimalist Footer */}
      <footer className="bg-[#000000] border-t border-white/10 py-16 px-6 md:px-10">
        <div className="max-w-[1160px] mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-[8px] bg-white/10 border border-white/15 flex items-center justify-center text-[#E6E6E6]">
                  <Music2 className="w-4 h-4" />
                </div>
                <span className="font-bold text-lg tracking-[0.04em] text-[#E6E6E6]">
                  {storeName}
                </span>
              </div>
              <p className="text-sm text-[#94979E] max-w-sm leading-relaxed">
                Creative music store &amp; workshop kalibrasi instrumen profesional di Bandung sejak 2018.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[2px] text-[#E6E6E6]">
                Bagian
              </h4>
              <ul className="space-y-2 text-sm text-[#94979E]">
                <li>
                  <a href="#sorotan-produk" className="hover:text-[#E6E6E6] transition">
                    Produk
                  </a>
                </li>
                <li>
                  <a href="#pilihan-bulan-ini" className="hover:text-[#E6E6E6] transition">
                    Pilihan Bulan Ini
                  </a>
                </li>
                <li>
                  <a href="#galeri-detail" className="hover:text-[#E6E6E6] transition">
                    Studio Quality
                  </a>
                </li>
                <li>
                  <a href="#tentang-toko" className="hover:text-[#E6E6E6] transition">
                    Showroom
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[2px] text-[#E6E6E6]">
                Halaman
              </h4>
              <ul className="space-y-2 text-sm text-[#94979E]">
                <li>
                  <Link href="/" className="hover:text-[#E6E6E6] transition">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link href="/catalog" className="hover:text-[#E6E6E6] transition">
                    Katalog Instrumen
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-[#E6E6E6] transition">
                    Dashboard Pelanggan
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94979E]">
            <span>&copy; {new Date().getFullYear()} {storeName}. Seluruh hak cipta dilindungi.</span>
            <span>Bandung, Indonesia • Jl. Pasir Rahayu IV, CC No. 22</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default StoreInfoSection;
