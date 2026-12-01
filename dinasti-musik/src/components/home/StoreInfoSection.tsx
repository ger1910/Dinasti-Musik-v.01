"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ChevronDown,
  Music2,
  Wrench,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { StoreConfig } from "@/types";
import Link from "next/link";

interface StoreInfoSectionProps {
  config?: StoreConfig | null;
  onOpenAuth?: () => void;
}

const FAQS = [
  {
    q: "Apakah setiap gitar dan instrumen sudah di-setup sebelum dikirim?",
    a: "Ya. Teknisi luthier kami melakukan pemeriksaan neck relief, fret leveling, penyetelan action senar, serta intonasi mikro sebelum unit dikemas. Instrumen siap langsung dimainkan.",
  },
  {
    q: "Apakah semua merek yang dijual bergaransi resmi?",
    a: "Seluruh produk Fender, Gibson, Yamaha, Roland, Neumann, dan Nord yang kami jual merupakan unit orisinal dari distributor resmi dengan nomor seri terverifikasi.",
  },
  {
    q: "Bagaimana keamanan pengiriman ke luar kota Bandung?",
    a: "Untuk pengiriman luar kota, instrumen dikemas menggunakan peti kayu pelindung, peredam benturan berlapis, serta asuransi pengiriman penuh.",
  },
  {
    q: "Bisakah mencoba instrumen langsung di Bandung Showroom?",
    a: "Tentu. Anda dapat mengunjungi showroom kami di Bandung untuk mencoba karakter suara gitar, keyboard, maupun perangkat audio studio secara langsung.",
  },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function StoreInfoSection({ config, onOpenAuth }: StoreInfoSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const storeName = config?.name || "Dinasti Musik";
  const address = config?.address || "Jl. Pasir Rahayu IV, CC No. 22, Bandung";
  const hours = config?.openingHours || "Senin – Sabtu: 09.00 – 18.00 WIB";
  const whatsapp = config?.whatsapp || "628992221537";

  return (
    <div className="bg-[#F7F7F5] text-[#111111]">
      {/* 5. Bandung Showroom & Layanan Setup */}
      <section
        id="showroom"
        className="py-20 px-4 sm:px-6 border-t border-[#E2E2DD] scroll-mt-20"
      >
        <div className="max-w-[1160px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left Column: Showroom Info & Free Setup Details */}
            <div className="lg:col-span-5 p-8 sm:p-10 rounded-[24px] bg-white border border-[#E2E2DD] flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[#666662] block">
                    Showroom &amp; Workshop Bandung
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111111]">
                    Bandung Showroom &amp; Layanan Setup
                  </h2>
                  <p className="text-sm text-[#666662] leading-relaxed">
                    Kunjungi ruang uji akustik kami atau konsultasikan kebutuhan instrumen dan setup panggung bersama tim teknisi kami.
                  </p>
                </div>

                {/* Showroom Details */}
                <div className="space-y-3.5 text-sm text-[#666662]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#111111] font-medium">Alamat</strong>
                      <span>{address}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#111111] font-medium">Jam Operasional</strong>
                      <span>{hours}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#111111] font-medium">WhatsApp</strong>
                      <span>+{whatsapp}</span>
                    </div>
                  </div>
                </div>

                {/* Concise Store Guarantees */}
                <div className="pt-4 border-t border-[#E2E2DD] space-y-2.5 text-xs text-[#666662]">
                  <div className="flex items-center gap-2.5">
                    <Wrench className="w-4 h-4 text-[#111111] shrink-0" />
                    <span>Free Setup &amp; Intonasi Luthier di setiap pembelian</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#111111] shrink-0" />
                    <span>100% produk orisinal bergaransi distributor resmi</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-[#111111] shrink-0" />
                    <span>Packing peti kayu &amp; asuransi pengiriman nasional</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={`https://wa.me/${whatsapp}?text=Halo%20Dinasti%20Musik,%20saya%20ingin%20berkonsultasi%20mengenai%20instrumen.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-full bg-[#111111] hover:bg-[#2A2A28] text-white font-medium text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat WhatsApp Showroom</span>
                </motion.a>

                {onOpenAuth && (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={onOpenAuth}
                    className="w-full h-11 rounded-full bg-[#F7F7F5] hover:bg-[#ECECE8] border border-[#E2E2DD] text-[#111111] text-xs font-medium transition-colors cursor-pointer"
                  >
                    Masuk ke Akun Pelanggan
                  </motion.button>
                )}
              </div>
            </div>

            {/* Right Column: Clean Showroom Photography */}
            <div className="lg:col-span-7 rounded-[24px] bg-[#ECECE8] border border-[#E2E2DD] overflow-hidden relative min-h-[360px] flex flex-col justify-end p-8 sm:p-10 group">
              <img
                src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1400&auto=format&fit=crop&q=80"
                alt="Ruang uji akustik dan koleksi gitar Dinasti Musik Bandung"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/25 to-transparent" />

              <div className="relative z-10 max-w-md space-y-2 text-white">
                <span className="text-xs font-medium text-white/80 block">
                  Acoustic Testing Room
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  Coba Langsung Karakter Suara Sebelum Membeli
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Tersedia ruang dengar kedap suara lengkap dengan amplifier tabung dan monitor studio.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Clean Smooth FAQ Accordion */}
      <section id="faq" className="py-20 px-4 sm:px-6 border-t border-[#E2E2DD]">
        <div className="max-w-3xl mx-auto space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="text-center space-y-2"
          >
            <span className="text-xs font-medium text-[#666662] block">
              Informasi Pelanggan
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111111]">
              Pertanyaan yang Sering Diajukan
            </h2>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                  className="rounded-[16px] bg-white border border-[#E2E2DD] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left gap-4 hover:bg-[#F7F7F5]/60 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#111111]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#666662] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#111111]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-2 text-sm text-[#666662] leading-relaxed border-t border-[#E2E2DD]/70">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="bg-[#ECECE8] border-t border-[#E2E2DD] py-14 px-4 sm:px-6">
        <div className="max-w-[1160px] mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center">
                  <Music2 className="w-4 h-4" />
                </div>
                <span className="font-semibold text-base tracking-tight text-[#111111]">
                  {storeName}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#666662] max-w-sm leading-relaxed">
                Toko alat musik orisinal dan workshop kalibrasi luthier di Bandung sejak 2018.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h4 className="text-xs font-semibold text-[#111111]">Navigasi</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#666662]">
                <li>
                  <a href="#kategori" className="hover:text-[#111111] transition-colors">
                    Kategori
                  </a>
                </li>
                <li>
                  <a href="#produk" className="hover:text-[#111111] transition-colors">
                    Sorotan Produk
                  </a>
                </li>
                <li>
                  <a href="#showroom" className="hover:text-[#111111] transition-colors">
                    Showroom Bandung
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#111111] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <h4 className="text-xs font-semibold text-[#111111]">Akun &amp; Katalog</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#666662]">
                <li>
                  <Link href="/catalog" className="hover:text-[#111111] transition-colors">
                    Katalog Lengkap
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-[#111111] transition-colors">
                    Wishlist Saya
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-[#111111] transition-colors">
                    Dashboard Pelanggan
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E2E2DD] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#666662]">
            <span>&copy; {new Date().getFullYear()} {storeName}. Seluruh hak cipta dilindungi.</span>
            <span>{address}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default StoreInfoSection;
