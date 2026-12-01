"use client";

import React from "react";
import { Hero } from "@/components/home/Hero";
import { MonthlyPicksSection } from "@/components/home/MonthlyPicksSection";
import { ImmersiveFeaturesSection } from "@/components/home/ImmersiveFeaturesSection";
import { InstrumentDetailGallery } from "@/components/home/InstrumentDetailGallery";
import { StoreInfoSection } from "@/components/home/StoreInfoSection";
import { useApp } from "@/components/layout/AppProvider";

export default function HomePage() {
  const { storeConfig, openAuthModal } = useApp();

  const handleExplore = () => {
    const target = document.getElementById("sorotan-produk");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({
        top: window.innerHeight * 0.85,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#000000] text-[#E6E6E6] selection:bg-[#06C435] selection:text-black">
      {/* 1. Hero Spotlight Carousel & Partner Strip */}
      <Hero onExplore={handleExplore} />

      {/* 2. Pilihan Bulan Ini (4-Column Showcase) */}
      <MonthlyPicksSection onExplore={handleExplore} />

      {/* 3. Immersive Features & Sorotan Produk (Terhubung ke Database Produk) */}
      <ImmersiveFeaturesSection onOpenAuth={openAuthModal} />

      {/* 4. Studio Spotlight #2, Promo Banner & 3-Card Studio Showcase */}
      <InstrumentDetailGallery onOpenAuth={openAuthModal} />

      {/* 5. FAQ Accordion, Bandung Showroom, Newsletter & Footer */}
      <StoreInfoSection config={storeConfig} onOpenAuth={openAuthModal} />
    </div>
  );
}
