"use client";
import React, { useState, useEffect } from "react";
import { OwnerStats } from "@/types";
import { formatRupiah, formatDate } from "@/lib/utils";
import { ProfitRevenueChart } from "@/components/admin/ProfitRevenueChart";

interface FinanceSummary {
  period: string;
  totalRevenue: number;
  pendingRevenue: number;
  totalExpenses: number;
  profit: number;
  totalOrders: number;
  completedOrders: number;
  pendingOrders: number;
  cancelledOrders: number;
  byPaymentMethod: Record<string, number>;
}

export function OwnerDashboardView() {
  const [stats, setStats] = useState<OwnerStats | null>(null);
  const [finance, setFinance] = useState<FinanceSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [statsRes, financeRes] = await Promise.all([
          fetch("/api/owner/stats"),
          fetch("/api/finance/summary"),
        ]);

        if (statsRes.ok) setStats(await statsRes.json());
        if (financeRes.ok) setFinance(await financeRes.json());
      } catch {
        // Gagal memuat data
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center">
        <div className="w-7 h-7 border-2 border-[#111111] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs font-medium text-[#666662]">
          Memuat ringkasan bisnis...
        </p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-8 text-center text-rose-700 bg-rose-50 border border-rose-200 rounded-2xl text-sm">
        Gagal memuat statistik toko.
      </div>
    );
  }

  const totalRevenue = finance?.totalRevenue ?? stats.totalRevenue ?? 0;
  const totalExpenses = finance?.totalExpenses ?? 15000000;
  const profit = finance?.profit ?? Math.max(0, totalRevenue - totalExpenses);
  const pendingRevenue =
    finance?.pendingRevenue ?? stats.pendingOrders * 12500000;

  const profitMargin =
    totalRevenue > 0 ? Math.round((profit / totalRevenue) * 100) : 0;

  const kpis = [
    {
      label: "Pendapatan Hari Ini",
      value: formatRupiah(0),
      subtext: `${stats.pendingOrders || 0} pesanan menunggu konfirmasi`,
    },
    {
      label: "Pendapatan Bulan Ini",
      value: formatRupiah(profit),
      subtext: `Margin laba bersih ${profitMargin}%`,
    },
    {
      label: "Total Omzet",
      value: formatRupiah(totalRevenue),
      subtext: `${stats.completedOrders || 0} pesanan selesai`,
    },
    {
      label: "Pelanggan & Katalog",
      value: `${stats.totalProducts || 0} Produk`,
      subtext: `${stats.lowStockCount || 0} produk stok menipis`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 Clean KPI Cards in a Single Responsive Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="p-5 bg-white border border-[#E5E5E0] rounded-2xl flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium text-[#666662] mb-2">
                {kpi.label}
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#111111] tracking-tight tabular-nums">
                {kpi.value}
              </h3>
            </div>
            <p className="text-xs text-[#666662] mt-4 pt-3 border-t border-[#E5E5E0]">
              {kpi.subtext}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue Chart & Financial Breakdown */}
      <ProfitRevenueChart
        totalRevenue={totalRevenue}
        totalExpenses={totalExpenses}
        profit={profit}
        pendingRevenue={pendingRevenue}
      />

      {/* Recent Transactions Table */}
      <div className="bg-white border border-[#E5E5E0] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E5E0] flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm text-[#111111]">
              Aktivitas Transaksi Terbaru
            </h3>
            <p className="text-xs text-[#666662] mt-0.5">
              10 pesanan terakhir yang masuk ke sistem
            </p>
          </div>
        </div>

        {!stats.recentOrders || stats.recentOrders.length === 0 ? (
          <p className="text-xs text-[#666662] text-center py-10">
            Belum ada pesanan terbaru tercatat.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E5E0] bg-[#F7F7F5]/60 text-[11px] font-medium text-[#666662]">
                  <th className="py-3 px-6">Order ID</th>
                  <th className="py-3 px-4">Pelanggan</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-6 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E0] text-xs">
                {stats.recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-[#F7F7F5]/50 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-medium text-[#111111] font-mono">
                      #{order.id}
                    </td>
                    <td className="py-3.5 px-4 text-[#111111] font-medium">
                      {order.customerName}
                    </td>
                    <td className="py-3.5 px-4 text-[#666662]">
                      {formatDate(order.date)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                          order.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : order.status === "Cancelled"
                            ? "bg-rose-50 text-rose-700 border-rose-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {order.status === "Completed"
                          ? "Selesai"
                          : order.status === "Cancelled"
                          ? "Batal"
                          : order.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right font-semibold text-[#111111] tabular-nums">
                      {formatRupiah(order.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
