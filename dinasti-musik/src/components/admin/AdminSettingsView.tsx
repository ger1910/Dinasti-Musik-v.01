"use client";
import React, { useState } from "react";
import { StoreConfig } from "@/types";
import { useApp } from "@/components/layout/AppProvider";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const DEFAULT_CONFIG: Partial<StoreConfig> = {
  name: "Dinasti Musik",
  whatsapp: "628992221537",
  email: "admin@dinastimusik.com",
  address: "Jl. Pasir Rahayu IV, CC No. 22, Bandung",
  bio: "Dedikasi menyajikan instrumen musik kualitas dunia dan layanan profesional bagi musisi Indonesia.",
  established: 2018,
  city: "Bandung",
  openingHours: "Senin-Sabtu: 09.00-18.00 WIB",
};

export function AdminSettingsView() {
  const { storeConfig, fetchData } = useApp();
  const [formData, setFormData] = useState<Partial<StoreConfig>>(() => ({
    ...DEFAULT_CONFIG,
    ...(storeConfig || {}),
  }));

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        await fetchData();
        setMessage({
          text: "Pengaturan toko berhasil diperbarui!",
          type: "success",
        });
        setTimeout(() => setMessage(null), 4000);
      } else {
        const err = await res.json();
        setMessage({
          text: err.error || "Gagal menyimpan konfigurasi",
          type: "error",
        });
      }
    } catch {
      setMessage({
        text: "Terjadi kesalahan jaringan saat menyimpan.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {message && (
        <div
          className={`p-3.5 rounded-xl text-xs font-medium flex items-center gap-2 border ${
            message.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-rose-50 border-rose-200 text-rose-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identitas Bisnis Toko */}
        <div className="p-6 sm:p-8 bg-white border border-[#E5E5E0] rounded-2xl space-y-5">
          <div className="pb-4 border-b border-[#E5E5E0] flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#111111]" />
            <h3 className="text-sm font-semibold text-[#111111]">
              Identitas Toko
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#666662] block mb-1.5">
                Nama Toko
              </label>
              <input
                type="text"
                required
                value={formData.name || ""}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#666662] block mb-1.5">
                Tahun Berdiri
              </label>
              <input
                type="number"
                value={formData.established || 2018}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    established: parseInt(e.target.value) || 2018,
                  })
                }
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#666662] block mb-1.5">
              Deskripsi Singkat / Bio Toko
            </label>
            <textarea
              rows={3}
              value={formData.bio || ""}
              onChange={(e) =>
                setFormData({ ...formData, bio: e.target.value })
              }
              className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
            />
          </div>
        </div>

        {/* Kontak & Operasional Toko */}
        <div className="p-6 sm:p-8 bg-white border border-[#E5E5E0] rounded-2xl space-y-5">
          <div className="pb-4 border-b border-[#E5E5E0] flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#111111]" />
            <h3 className="text-sm font-semibold text-[#111111]">
              Kontak &amp; Lokasi Showroom
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#666662] mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Nomor WhatsApp Resmi
              </label>
              <input
                type="text"
                required
                value={formData.whatsapp || ""}
                onChange={(e) =>
                  setFormData({ ...formData, whatsapp: e.target.value })
                }
                placeholder="628..."
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#666662] mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Email Layanan
              </label>
              <input
                type="email"
                required
                value={formData.email || ""}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#666662] mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Alamat Showroom
              </label>
              <input
                type="text"
                required
                value={formData.address || ""}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#666662] mb-1.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Jam Operasional
              </label>
              <input
                type="text"
                value={formData.openingHours || ""}
                onChange={(e) =>
                  setFormData({ ...formData, openingHours: e.target.value })
                }
                placeholder="Senin-Sabtu: 09.00-18.00 WIB"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E5E0] rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E5E0] flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#2A2A28] text-white text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Menyimpan..." : "Simpan Pengaturan"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
