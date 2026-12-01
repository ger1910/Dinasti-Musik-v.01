"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus, ArrowUpRight, Check } from "lucide-react";
import { useApp } from "@/components/layout/AppProvider";
import { formatRupiah } from "@/lib/utils";
import Link from "next/link";

interface ImmersiveFeaturesSectionProps {
  onOpenAuth: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ImmersiveFeaturesSection({ onOpenAuth }: ImmersiveFeaturesSectionProps) {
  const { products, user, addToCart } = useApp();
  const [addedId, setAddedId] = React.useState<string | null>(null);

  const spotlightProducts = products.slice(0, 4);

  const handleAddToCart = (productId: string) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    addToCart(productId, 1);
    setAddedId(productId);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section
      id="produk"
      className="py-20 px-4 sm:px-6 bg-[#F7F7F5] text-[#111111] border-t border-[#E2E2DD] scroll-mt-20"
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
              Katalog Pilihan
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#111111]">
              Sorotan Produk
            </h2>
            <p className="text-sm sm:text-base text-[#666662] leading-relaxed">
              Unit instrumen dan perangkat studio orisinal yang siap kirim dari Bandung.
            </p>
          </div>

          {user ? (
            <Link
              href="/catalog"
              className="text-xs font-medium text-[#111111] hover:text-[#666662] transition-colors flex items-center gap-1.5 self-start md:self-auto"
            >
              <span>Lihat Semua Katalog</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="text-xs font-medium text-[#111111] hover:text-[#666662] transition-colors flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
            >
              <span>Masuk untuk Lihat Semua</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
        </motion.div>

        {/* 4-Column Boutique Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {spotlightProducts.map((product, idx) => {
            const isAdded = addedId === product.id;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_OUT }}
                whileHover={{ y: -4 }}
                className="group rounded-[20px] bg-white border border-[#E2E2DD] p-4 flex flex-col justify-between space-y-4 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(17,17,17,0.06)]"
              >
                <div className="space-y-3.5">
                  {/* Product Photo */}
                  <div className="aspect-[4/3] rounded-[14px] overflow-hidden bg-[#ECECE8]">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&auto=format&fit=crop&q=80";
                      }}
                      className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Category Label + Title */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium text-[#666662] block">
                      {product.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-[#111111] line-clamp-2 leading-snug tracking-tight">
                      {product.name}
                    </h3>
                  </div>
                </div>

                {/* Price + Tactile + Keranjang CTA */}
                <div className="pt-3 border-t border-[#E2E2DD] space-y-3">
                  <div className="text-base font-semibold text-[#111111] tracking-tight">
                    {formatRupiah(product.price)}
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => handleAddToCart(product.id)}
                    className={`w-full h-10 rounded-full text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      isAdded
                        ? "bg-[#ECECE8] text-[#111111] border border-[#E2E2DD]"
                        : "bg-[#111111] hover:bg-[#2A2A28] text-white"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Ditambahkan</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Keranjang</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ImmersiveFeaturesSection;
