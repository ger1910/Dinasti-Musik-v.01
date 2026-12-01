"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { Hero } from "@/components/home/Hero";
import { MonthlyPicksSection } from "@/components/home/MonthlyPicksSection";
import { ImmersiveFeaturesSection } from "@/components/home/ImmersiveFeaturesSection";
import { StoreInfoSection } from "@/components/home/StoreInfoSection";
import { useApp } from "@/components/layout/AppProvider";

export default function HomePage() {
  const { storeConfig, openAuthModal } = useApp();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleExplore = () => {
    const target = document.getElementById("produk");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F7F5] text-[#111111] selection:bg-[#111111] selection:text-white">
      {/* 1. Editorial Split Hero Carousel + Brand Strip */}
      <Hero onExplore={handleExplore} />

      {/* 2. Shop by Category (4 Clean Visual Cards) */}
      <MonthlyPicksSection onExplore={handleExplore} />

      {/* 3. Sorotan Produk (Connected to existing DB Products) */}
      <ImmersiveFeaturesSection onOpenAuth={openAuthModal} />

      {/* 4. Bandung Showroom & Layanan Setup + Smooth FAQ + Minimalist Footer */}
      <StoreInfoSection config={storeConfig} onOpenAuth={openAuthModal} />
    </div>
  );
}
