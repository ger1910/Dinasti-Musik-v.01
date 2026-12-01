"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OwnerDashboardView } from "@/components/admin/OwnerDashboardView";
import { ProductCrudModal } from "@/components/admin/ProductCrudModal";
import { AdminSettingsView } from "@/components/admin/AdminSettingsView";
import { useApp } from "@/components/layout/AppProvider";
import { Product, Order } from "@/types";
import {
  BarChart3,
  Package,
  ShoppingBag,
  Settings,
  Plus,
  Edit2,
  CreditCard,
  Search,
  RefreshCw,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { formatRupiah, formatDate } from "@/lib/utils";

function ProductThumbnail({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="w-11 h-11 rounded-lg border border-[#E5E5E0] bg-[#F7F7F5] flex items-center justify-center text-[#666662] shrink-0">
        <Package className="w-4 h-4" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-11 h-11 object-cover rounded-lg border border-[#E5E5E0] bg-[#F7F7F5] shrink-0"
    />
  );
}

export default function AdminPage() {
  const { user, products, fetchData } = useApp();
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "products" | "orders" | "settings"
  >("dashboard");

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [orderFilter, setOrderFilter] = useState<string>("all");
  const [orderSearch, setOrderSearch] = useState<string>("");
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Products CRUD State
  const [isCrudOpen, setIsCrudOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      setOrdersLoading(true);
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error("Gagal memuat pesanan:", err);
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    if (user?.role === "owner") {
      fetch("/api/orders")
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => {
          if (active) setOrders(data);
        })
        .catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [user]);

  if (!user || user.role !== "owner") {
    return (
      <div className="min-h-[75vh] bg-[#F7F7F5] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mb-4">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-semibold text-[#111111] mb-2">
          Akses Terbatas
        </h2>
        <p className="text-xs text-[#666662] max-w-sm">
          Halaman ini khusus diperuntukkan bagi Pengelola Toko Dinasti Musik.
        </p>
      </div>
    );
  }

  // Update order status: 3 choices (Completed, Pending, Cancelled)
  const handleUpdateOrderStatus = async (
    orderId: string,
    newStatus: "Completed" | "Pending" | "Cancelled"
  ) => {
    setUpdatingOrderId(orderId);
    setActionMessage(null);

    const paymentStatus =
      newStatus === "Completed"
        ? "Paid"
        : newStatus === "Pending"
        ? "Unpaid"
        : undefined;

    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, paymentStatus }),
      });

      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: newStatus,
                  paymentStatus: paymentStatus || o.paymentStatus,
                }
              : o
          )
        );
        setActionMessage(
          `Status pesanan #${orderId} berhasil diubah ke ${
            newStatus === "Completed"
              ? "Selesai"
              : newStatus === "Cancelled"
              ? "Batal"
              : "Pending"
          }.`
        );
        setTimeout(() => setActionMessage(null), 3500);
      } else {
        const err = await res.json();
        setActionMessage(
          `Gagal mengubah status: ${err.error || "Terjadi kesalahan"}`
        );
      }
    } catch {
      setActionMessage("Gagal menghubungi server.");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleSaveProduct = async (productData: Partial<Product>) => {
    const url = editingProduct
      ? `/api/products/${editingProduct.id}`
      : "/api/products";
    const method = editingProduct ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    if (res.ok) {
      await fetchData();
      setIsCrudOpen(false);
      setEditingProduct(null);
    }
  };

  const handleDeleteProduct = async (productId: string, productName: string) => {
    if (!window.confirm(`Yakin ingin menghapus "${productName}" dari katalog?`))
      return;
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchData();
        setActionMessage(`Produk "${productName}" berhasil dihapus.`);
        setTimeout(() => setActionMessage(null), 3500);
      } else {
        const err = await res.json();
        setActionMessage(
          `Gagal menghapus produk: ${err.error || "Terjadi kesalahan"}`
        );
      }
    } catch {
      setActionMessage("Gagal menghubungi server untuk menghapus produk.");
    }
  };

  // Live counts per status tab
  const pendingCount = orders.filter(
    (o) =>
      o.status === "Pending" ||
      o.status === "Confirmed" ||
      o.status === "Processing"
  ).length;
  const completedCount = orders.filter((o) => o.status === "Completed").length;
  const cancelledCount = orders.filter((o) => o.status === "Cancelled").length;

  // Fixed Order Search Filter: partial order ID (ignoring leading #), name, email, and item names
  const normalizedSearch = orderSearch.trim().replace(/^#/, "").toLowerCase();

  const filteredOrders = orders.filter((o) => {
    const matchesFilter =
      orderFilter === "all"
        ? true
        : orderFilter === "completed"
        ? o.status === "Completed"
        : orderFilter === "pending"
        ? o.status === "Pending" ||
          o.status === "Confirmed" ||
          o.status === "Processing"
        : orderFilter === "cancelled"
        ? o.status === "Cancelled"
        : true;

    if (!normalizedSearch) return matchesFilter;

    const matchesId = (o.id || "").toLowerCase().includes(normalizedSearch);
    const matchesName = (o.customerName || "")
      .toLowerCase()
      .includes(normalizedSearch);
    const matchesEmail = (o.customerEmail || "")
      .toLowerCase()
      .includes(normalizedSearch);
    const matchesItems = (o.items || []).some((item) =>
      (item.name || "").toLowerCase().includes(normalizedSearch)
    );

    return (
      matchesFilter &&
      (matchesId || matchesName || matchesEmail || matchesItems)
    );
  });

  const tabs = [
    { id: "dashboard" as const, label: "Ringkasan", icon: BarChart3 },
    { id: "products" as const, label: "Produk", icon: Package },
    {
      id: "orders" as const,
      label: "Order",
      icon: ShoppingBag,
      count: orders.length,
    },
    { id: "settings" as const, label: "Pengaturan", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111111]">
      <div className="max-w-[1280px] mx-auto py-8 px-4 sm:px-6">
        {/* Clean Editorial Admin Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 mb-8 pb-6 border-b border-[#E5E5E0]">
          <div>
            <h1 className="font-semibold text-2xl sm:text-3xl tracking-tight text-[#111111]">
              Workspace Dinasti Musik
            </h1>
            <p className="text-xs sm:text-sm text-[#666662] mt-1">
              Kelola ringkasan penjualan, inventaris instrumen, pesanan pelanggan, dan profil toko.
            </p>
          </div>

          {/* Minimalist Segmented Tab Navigation */}
          <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-xl border border-[#E5E5E0]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "bg-[#111111] text-white"
                      : "text-[#666662] hover:text-[#111111] hover:bg-[#F7F7F5]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {typeof tab.count === "number" && tab.count > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#F7F7F5] text-[#666662]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Message Alert */}
        {actionMessage && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium flex items-center justify-between">
            <span>{actionMessage}</span>
            <button
              type="button"
              onClick={() => setActionMessage(null)}
              className="text-emerald-700 hover:text-emerald-900 font-semibold ml-4 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Smooth Tab Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* TAB 1: RINGKASAN */}
            {activeTab === "dashboard" && <OwnerDashboardView />}

            {/* TAB 2: PRODUK (Inventory Table with Thumbnails) */}
            {activeTab === "products" && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:px-6 rounded-2xl border border-[#E5E5E0]">
                  <div>
                    <h2 className="font-semibold text-base text-[#111111]">
                      Inventaris Produk
                    </h2>
                    <p className="text-xs text-[#666662] mt-0.5">
                      {products.length} instrumen terdaftar dalam katalog
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setIsCrudOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-full bg-[#111111] hover:bg-[#2A2A28] text-white text-xs font-medium transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Produk</span>
                  </button>
                </div>

                <div className="bg-white border border-[#E5E5E0] rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E5E5E0] bg-[#F7F7F5]/60 text-[11px] font-medium text-[#666662]">
                          <th className="py-3 px-6">Produk</th>
                          <th className="py-3 px-4">Harga</th>
                          <th className="py-3 px-4">Stok</th>
                          <th className="py-3 px-6 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E5E0] text-xs">
                        {products.map((p) => (
                          <tr
                            key={p.id}
                            className="hover:bg-[#F7F7F5]/50 transition-colors"
                          >
                            <td className="py-3.5 px-6">
                              <div className="flex items-center gap-3.5">
                                <ProductThumbnail src={p.image} alt={p.name} />
                                <div className="min-w-0">
                                  <h4 className="font-semibold text-sm text-[#111111] truncate max-w-xs sm:max-w-sm">
                                    {p.name}
                                  </h4>
                                  <span className="text-[11px] text-[#666662] block mt-0.5">
                                    {p.brand} • {p.category}
                                  </span>
                                </div>
                              </div>
                            </td>

                            <td className="py-3.5 px-4 font-semibold text-sm text-[#111111] tabular-nums whitespace-nowrap">
                              {formatRupiah(p.price)}
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border tabular-nums ${
                                  p.stock <= 0
                                    ? "bg-rose-50 text-rose-700 border-rose-200"
                                    : p.stock <= 2
                                    ? "bg-amber-50 text-amber-700 border-amber-200"
                                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                                }`}
                              >
                                {p.stock <= 0
                                  ? "Habis"
                                  : p.stock <= 2
                                  ? `Menipis (${p.stock})`
                                  : `Ready (${p.stock})`}
                              </span>
                            </td>

                            <td className="py-3.5 px-6 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingProduct(p);
                                    setIsCrudOpen(true);
                                  }}
                                  className="px-2.5 py-1.5 rounded-lg bg-[#F7F7F5] hover:bg-[#ECECE8] border border-[#E5E5E0] text-[#111111] text-xs font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
                                  title="Edit Produk"
                                >
                                  <Edit2 className="w-3 h-3" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteProduct(p.id, p.name)
                                  }
                                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-50 border border-[#E5E5E0] hover:border-rose-200 text-[#666662] hover:text-rose-700 text-xs font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
                                  title="Hapus Produk"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Hapus</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ORDER (Fixed Search & Compact Status Dropdown Pill) */}
            {activeTab === "orders" && (
              <div className="space-y-5">
                {/* Controls Bar */}
                <div className="p-4 bg-white border border-[#E5E5E0] rounded-2xl flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3">
                  <div className="relative w-full md:w-80">
                    <Search className="w-4 h-4 text-[#666662] absolute left-3.5 top-2.5" />
                    <input
                      type="text"
                      placeholder="Cari nomor order, nama, email, produk..."
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl text-xs text-[#111111] placeholder:text-[#666662] focus:outline-none focus:bg-white focus:border-[#111111] transition-colors"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                    {[
                      { id: "all", label: "Semua", count: orders.length },
                      { id: "pending", label: "Pending", count: pendingCount },
                      {
                        id: "completed",
                        label: "Selesai",
                        count: completedCount,
                      },
                      {
                        id: "cancelled",
                        label: "Batal",
                        count: cancelledCount,
                      },
                    ].map((f) => {
                      const active = orderFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setOrderFilter(f.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                            active
                              ? "bg-[#111111] text-white border-[#111111]"
                              : "bg-[#F7F7F5] text-[#666662] border-[#E5E5E0] hover:text-[#111111]"
                          }`}
                        >
                          {f.label} ({f.count})
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={fetchOrders}
                      disabled={ordersLoading}
                      className="p-2 rounded-full bg-[#F7F7F5] border border-[#E5E5E0] hover:bg-[#ECECE8] text-[#666662] hover:text-[#111111] transition-colors ml-auto cursor-pointer"
                      title="Refresh pesanan"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          ordersLoading ? "animate-spin" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Orders List */}
                {ordersLoading && orders.length === 0 ? (
                  <div className="py-20 flex flex-col items-center justify-center bg-white border border-[#E5E5E0] rounded-2xl">
                    <div className="w-7 h-7 border-2 border-[#111111] border-t-transparent rounded-full animate-spin mb-3" />
                    <p className="text-xs font-medium text-[#666662]">
                      Memuat daftar pesanan...
                    </p>
                  </div>
                ) : filteredOrders.length === 0 ? (
                  <div className="p-12 bg-white border border-[#E5E5E0] rounded-2xl text-center">
                    <ShoppingBag className="w-9 h-9 text-[#666662]/50 mx-auto mb-3" />
                    <p className="text-sm font-semibold text-[#111111]">
                      Tidak ada pesanan ditemukan
                    </p>
                    <p className="text-xs text-[#666662] mt-1">
                      Sesuaikan kata kunci pencarian atau filter status transaksi.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredOrders.map((order) => {
                      const isUpdating = updatingOrderId === order.id;
                      const currentSelectValue =
                        order.status === "Completed"
                          ? "Completed"
                          : order.status === "Cancelled"
                          ? "Cancelled"
                          : "Pending";

                      const statusPillClass =
                        currentSelectValue === "Completed"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : currentSelectValue === "Cancelled"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-amber-50 text-amber-700 border-amber-200";

                      return (
                        <div
                          key={order.id}
                          className="p-5 sm:p-6 bg-white border border-[#E5E5E0] rounded-2xl"
                        >
                          {/* Header Row */}
                          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E5E5E0]">
                            <div>
                              <div className="flex items-center gap-2.5">
                                <span className="font-semibold text-sm text-[#111111] font-mono">
                                  #{order.id}
                                </span>
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${statusPillClass}`}
                                >
                                  {currentSelectValue === "Completed"
                                    ? "Selesai"
                                    : currentSelectValue === "Cancelled"
                                    ? "Batal"
                                    : order.status}
                                </span>
                              </div>
                              <p className="text-xs text-[#666662] mt-1.5">
                                Pemesan:{" "}
                                <strong className="text-[#111111] font-medium">
                                  {order.customerName}
                                </strong>{" "}
                                ({order.customerEmail})
                                {order.customerPhone &&
                                  ` • WA: ${order.customerPhone}`}
                              </p>
                              <p className="text-[11px] text-[#666662] mt-0.5">
                                {formatDate(order.date)}
                              </p>
                            </div>

                            {/* Compact Status Dropdown Pill */}
                            <div className="flex items-center gap-2">
                              <label
                                htmlFor={`status-${order.id}`}
                                className="text-[11px] font-medium text-[#666662]"
                              >
                                Status:
                              </label>
                              <select
                                id={`status-${order.id}`}
                                disabled={isUpdating}
                                value={currentSelectValue}
                                onChange={(e) =>
                                  handleUpdateOrderStatus(
                                    order.id,
                                    e.target.value as
                                      | "Completed"
                                      | "Pending"
                                      | "Cancelled"
                                  )
                                }
                                className={`px-3 py-1.5 rounded-full text-xs font-medium border focus:outline-none cursor-pointer transition-colors disabled:opacity-50 ${statusPillClass}`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Completed">Selesai</option>
                                <option value="Cancelled">Batal</option>
                              </select>
                            </div>
                          </div>

                          {/* Order Items Details */}
                          <div className="py-3.5 space-y-2">
                            {order.items.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between text-xs"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="px-2 py-0.5 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] font-medium text-[#111111] text-[11px] tabular-nums">
                                    {item.qty}x
                                  </span>
                                  <span className="text-[#111111]">
                                    {item.name}
                                  </span>
                                </div>
                                <span className="text-[#666662] tabular-nums">
                                  {formatRupiah(item.price * item.qty)}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Footer Row */}
                          <div className="pt-3.5 border-t border-[#E5E5E0] flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                            <div className="text-xs text-[#666662] flex items-center gap-2">
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>
                                {order.paymentMethod} •{" "}
                                <strong
                                  className={
                                    order.paymentStatus === "Paid"
                                      ? "text-emerald-700 font-medium"
                                      : "text-amber-700 font-medium"
                                  }
                                >
                                  {order.paymentStatus}
                                </strong>
                              </span>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-2">
                              <span className="text-xs text-[#666662]">
                                Total Tagihan:
                              </span>
                              <span className="font-semibold text-sm text-[#111111] tabular-nums">
                                {formatRupiah(order.total)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: PENGATURAN */}
            {activeTab === "settings" && <AdminSettingsView />}
          </motion.div>
        </AnimatePresence>

        {/* Product Add/Edit Modal */}
        <ProductCrudModal
          isOpen={isCrudOpen}
          initialProduct={editingProduct}
          onClose={() => {
            setIsCrudOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      </div>
    </div>
  );
}
