"use client";
import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  User as UserIcon,
  LogOut,
  ShieldCheck,
  Music2,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";
import { User } from "@/types";
import { useApp } from "@/components/layout/AppProvider";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  user: User | null;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenOwnerSheet?: () => void;
}

export function Navbar({
  user,
  cartCount,
  onOpenCart,
  onOpenAuth,
  onLogout,
  onOpenOwnerSheet,
}: NavbarProps) {
  const { theme, toggleTheme } = useApp();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isCurrent = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(path);
  };

  const getLinkClass = (path: string) => {
    const active = isCurrent(path);
    return `px-3.5 py-1.5 rounded-[8px] text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
      active
        ? "bg-white/15 text-[#E6E6E6]"
        : "text-[#94979E] hover:text-[#E6E6E6]"
    }`;
  };

  const brandHref = "/";

  const handleInfoTokoClick = (e: React.MouseEvent) => {
    if (!user && pathname === "/") {
      e.preventDefault();
      const el = document.getElementById("tentang-toko");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setMobileMenuOpen(false);
      return;
    }
    if (onOpenOwnerSheet) {
      onOpenOwnerSheet();
      setMobileMenuOpen(false);
    }
  };

  const handleBerandaClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-4 z-40 px-4 max-w-[1160px] mx-auto w-full transition-all">
      <div className="bg-black/75 backdrop-blur-[10px] border border-white/[0.07] shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-[17px] px-4 sm:px-5 h-16 flex items-center justify-between text-[#E6E6E6] transition-colors duration-200">
        {/* Brand Logo */}
        <Link href={brandHref} className="flex items-center gap-2.5 group text-left cursor-pointer">
          <div className="w-8 h-8 rounded-[8px] bg-white/10 border border-white/10 flex items-center justify-center text-[#E6E6E6] transition-transform duration-300 group-hover:scale-105">
            <Music2 className="w-4 h-4" />
          </div>
          <span className="font-sans font-bold text-sm sm:text-base tracking-[0.04em] text-[#E6E6E6] leading-tight">
            Dinasti Musik
          </span>
        </Link>

        {/* Center Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link href="/" onClick={handleBerandaClick} className={getLinkClass("/")}>
            Beranda
          </Link>

          {/* Kondisi 1: Belum Login */}
          {!user && (
            <>
              <a
                href="#sorotan-produk"
                className="px-3.5 py-1.5 rounded-[8px] text-xs font-medium text-[#94979E] hover:text-[#E6E6E6] transition-all cursor-pointer"
              >
                Produk
              </a>
              <a
                href="#pilihan-bulan-ini"
                className="px-3.5 py-1.5 rounded-[8px] text-xs font-medium text-[#94979E] hover:text-[#E6E6E6] transition-all cursor-pointer"
              >
                Pilihan Bulan Ini
              </a>
              <button
                type="button"
                onClick={handleInfoTokoClick}
                className="px-3.5 py-1.5 rounded-[8px] text-xs font-medium text-[#94979E] hover:text-[#E6E6E6] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Showroom</span>
              </button>
            </>
          )}

          {/* Kondisi 2: Login Pelanggan */}
          {user && user.role === "customer" && (
            <>
              <Link href="/catalog" className={getLinkClass("/catalog")}>
                Katalog
              </Link>
              <Link href="/wishlist" className={getLinkClass("/wishlist")}>
                <Heart className="w-3 h-3 text-[#E6E6E6]" />
                <span>Wishlist</span>
              </Link>
              <Link href="/dashboard" className={getLinkClass("/dashboard")}>
                <UserIcon className="w-3 h-3" />
                <span>Akun Saya</span>
              </Link>
            </>
          )}

          {/* Kondisi 3: Login Admin */}
          {user && user.role === "owner" && (
            <>
              <Link href="/admin" className={getLinkClass("/admin")}>
                <LayoutDashboard className="w-3.5 h-3.5 text-[#E6E6E6]" />
                <span>Portal Admin</span>
              </Link>
              <Link href="/catalog" className={getLinkClass("/catalog")}>
                <span>Katalog Produk</span>
              </Link>
            </>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Theme Switcher Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-[8px] bg-white/[0.06] hover:bg-white/[0.12] text-[#E6E6E6] transition active:scale-95 border border-white/[0.08] cursor-pointer"
            title={mounted && theme === "dark" ? "Ganti ke Tema Terang" : "Ganti ke Tema Gelap"}
            aria-label="Toggle Theme"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-3.5 h-3.5 text-amber-300" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-gray-300" />
            )}
          </button>

          {/* Keranjang Belanja */}
          {user && user.role === "customer" && (
            <button
              type="button"
              onClick={onOpenCart}
              className="relative p-2 rounded-[8px] bg-white/[0.06] hover:bg-white/[0.12] text-[#E6E6E6] transition active:scale-95 border border-white/[0.08] cursor-pointer"
              title="Keranjang Belanja"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#06C435] text-black text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* User Auth Section */}
          {user ? (
            <div className="flex items-center gap-2 bg-white/[0.06] pl-3 pr-1.5 py-1 rounded-[8px] border border-white/[0.08]">
              <span className="text-xs font-medium text-[#E6E6E6] hidden sm:inline">
                {user.role === "owner" ? "👑 " : ""}
                {user.name.split(" ")[0]}
              </span>
              {user.role === "owner" ? (
                <Link
                  href="/admin"
                  className="px-2.5 py-0.5 rounded-[6px] text-[10px] font-bold bg-[#06C435] text-black uppercase tracking-wider hover:bg-[#05ad2f] transition"
                >
                  Admin
                </Link>
              ) : (
                <Link
                  href="/dashboard"
                  className="px-2.5 py-0.5 rounded-[6px] text-[10px] font-bold bg-white/10 text-[#E6E6E6] hover:bg-white/20 transition"
                >
                  Akun
                </Link>
              )}
              <button
                type="button"
                onClick={onLogout}
                className="p-1 rounded-[6px] hover:bg-white/10 text-gray-400 hover:text-red-400 transition cursor-pointer"
                title="Keluar"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#E6E6E6] hover:bg-white text-[#000000] text-xs font-semibold tracking-tight transition active:scale-95 shadow-sm cursor-pointer"
            >
              <span>Masuk</span>
              <UserIcon className="w-3 h-3" />
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-[8px] bg-white/[0.06] hover:bg-white/[0.12] text-[#E6E6E6] transition active:scale-95 border border-white/[0.08]"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-3 bg-black/95 backdrop-blur-xl border border-white/[0.08] rounded-[14px] shadow-xl flex flex-col gap-1 text-xs text-[#E6E6E6]">
          {!user && (
            <>
              <Link
                href="/"
                onClick={handleBerandaClick}
                className="px-3.5 py-2 rounded-[8px] text-left hover:bg-white/5 transition"
              >
                Beranda
              </Link>
              <a
                href="#sorotan-produk"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-[8px] text-left hover:bg-white/5 transition"
              >
                Produk
              </a>
              <a
                href="#pilihan-bulan-ini"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-[8px] text-left hover:bg-white/5 transition"
              >
                Pilihan Bulan Ini
              </a>
              <button
                type="button"
                onClick={handleInfoTokoClick}
                className="px-3.5 py-2 rounded-[8px] text-left hover:bg-white/5 transition flex items-center justify-between"
              >
                <span>Showroom</span>
                <ShieldCheck className="w-3.5 h-3.5 text-[#94979E]" />
              </button>
            </>
          )}

          {user && user.role === "customer" && (
            <>
              <Link
                href="/catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-[8px] hover:bg-white/5 transition"
              >
                Katalog Produk
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-[8px] hover:bg-white/5 transition flex items-center justify-between"
              >
                <span>Wishlist</span>
                <Heart className="w-3.5 h-3.5 text-[#E6E6E6]" />
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-[8px] hover:bg-white/5 transition"
              >
                Akun Saya
              </Link>
            </>
          )}

          {user && user.role === "owner" && (
            <>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-[8px] hover:bg-white/5 transition font-semibold"
              >
                Portal Admin
              </Link>
              <Link
                href="/catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-[8px] hover:bg-white/5 transition"
              >
                Katalog Produk
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
