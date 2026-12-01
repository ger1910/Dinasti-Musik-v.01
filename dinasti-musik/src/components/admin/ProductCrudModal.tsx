"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Product } from "@/types";

interface ProductCrudModalProps {
  isOpen: boolean;
  initialProduct: Product | null;
  onClose: () => void;
  onSave: (productData: Partial<Product>) => Promise<void>;
}

type FormData = {
  name: string;
  brand: string;
  category: string;
  price: string;
  stock: string;
  image: string;
  description: string;
};

const CATEGORIES = [
  "Gitar",
  "Keyboard & Piano",
  "Drum & Perkusi",
  "Audio & Studio",
];

function buildFormData(p: Product | null): FormData {
  if (p) {
    return {
      name: p.name,
      brand: p.brand || "",
      category: p.category || "Gitar",
      price: p.price.toString(),
      stock: p.stock.toString(),
      image: p.image || "",
      description: p.description || "",
    };
  }
  return {
    name: "",
    brand: "",
    category: "Gitar",
    price: "",
    stock: "1",
    image: "",
    description: "",
  };
}

export function ProductCrudModal({
  isOpen,
  initialProduct,
  onClose,
  onSave,
}: ProductCrudModalProps) {
  const [form, setForm] = useState<FormData>(() => buildFormData(initialProduct));
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const set =
    (field: keyof FormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const [prevKey, setPrevKey] = useState<string | null>(null);
  const currentKey = isOpen ? `${initialProduct?.id || "new"}` : null;
  if (currentKey !== prevKey) {
    setPrevKey(currentKey);
    if (isOpen) {
      setForm(buildFormData(initialProduct));
      setErrorMsg("");
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      setErrorMsg("Nama dan harga wajib diisi.");
      return;
    }
    setLoading(true);
    setErrorMsg("");
    try {
      await onSave({
        name: form.name.trim(),
        brand: form.brand,
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock) || 0,
        image:
          form.image ||
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800",
        description: form.description,
      });
      onClose();
    } catch {
      setErrorMsg("Gagal menyimpan produk. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-[#E5E5E0] rounded-2xl max-w-lg w-full p-6 sm:p-8 text-[#111111] shadow-xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 p-2 rounded-full bg-[#F7F7F5] hover:bg-[#ECECE8] text-[#666662] hover:text-[#111111] border border-[#E5E5E0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-semibold text-lg text-[#111111] mb-1">
              {initialProduct ? "Edit Spesifikasi Instrumen" : "Tambah Instrumen Baru"}
            </h3>
            <p className="text-xs text-[#666662] mb-5">
              Kelola data katalog dan kuantitas stok inventaris Dinasti Musik.
            </p>

            {errorMsg && (
              <div className="p-3 mb-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-[#666662] block mb-1.5">
                  Nama Instrumen
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Contoh: Fender American Professional II"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] placeholder:text-[#666662]/60 focus:outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#666662] block mb-1.5">
                    Brand / Pabrikan
                  </label>
                  <input
                    type="text"
                    required
                    value={form.brand}
                    onChange={set("brand")}
                    placeholder="Fender, Yamaha, Roland..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] placeholder:text-[#666662]/60 focus:outline-none focus:border-[#111111] transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-[#666662] block mb-1.5">
                    Kategori
                  </label>
                  <select
                    value={form.category}
                    onChange={set("category")}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#666662] block mb-1.5">
                    Harga (IDR)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price}
                    onChange={set("price")}
                    placeholder="15000000"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] placeholder:text-[#666662]/60 focus:outline-none focus:border-[#111111] transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-[#666662] block mb-1.5">
                    Jumlah Stok
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.stock}
                    onChange={set("stock")}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#666662] block mb-1.5">
                  URL Foto Produk
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={set("image")}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] placeholder:text-[#666662]/60 focus:outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#666662] block mb-1.5">
                  Deskripsi Teknis
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={set("description")}
                  placeholder="Spesifikasi kayu, pickup, frets, kelengkapan..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] placeholder:text-[#666662]/60 focus:outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E5E0]">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-full border border-[#E5E5E0] text-xs font-medium text-[#666662] hover:text-[#111111] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-full bg-[#111111] hover:bg-[#2A2A28] text-white text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {loading ? "Menyimpan..." : "Simpan Produk"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
