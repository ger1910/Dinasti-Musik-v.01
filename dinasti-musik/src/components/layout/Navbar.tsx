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
    return `px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
      active
        ? "bg-white/15 text-[#F5F5F7]"
        : "text-[#86868B] hover:text-[#F5F5F7]"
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
    <header className="sticky top-4 z-40 px-4 max-w-7xl mx-auto w-full transition-all">
      <div className="bg-[#161617]/85 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-full px-5 py-2.5 flex items-center justify-between text-[#F5F5F7] transition-colors duration-200">
        {/* Brand Logo - Pure Sans-Serif Minimalis */}
        <Link href={brandHref} className="flex items-center gap-3 group text-left cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-[#F5F5F7] transition-transform duration-300 group-hover:scale-105">
            <Music2 className="w-4 h-4" />
          </div>
          <div>
            <span className="font-sans font-bold text-sm tracking-[-0.02em] block text-[#F5F5F7] leading-tight">
              Dinasti Musik
            </span>
          </div>
        </Link>

        {/* Center Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/[0.04] px-2 py-1 rounded-full border border-white/[0.06]">
          <Link href="/" onClick={handleBerandaClick} className={getLinkClass("/")}>
            Beranda
          </Link>

          {/* Kondisi 1: Belum Login */}
          {!user && (
            <button
              type="button"
              onClick={handleInfoTokoClick}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#86868B] hover:text-[#F5F5F7] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Info Toko</span>
            </button>
          )}

          {/* Kondisi 2: Login Pelanggan */}
          {user && user.role === "customer" && (
            <>
              <Link href="/catalog" className={getLinkClass("/catalog")}>
                Katalog
              </Link>
              <Link href="/wishlist" className={getLinkClass("/wishlist")}>
                <Heart className="w-3 h-3 text-[#F5F5F7]" />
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
                <LayoutDashboard className="w-3.5 h-3.5 text-[#F5F5F7]" />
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
            className="p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] transition active:scale-95 border border-white/[0.08] cursor-pointer"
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
              className="relative p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] transition active:scale-95 border border-white/[0.08] cursor-pointer"
              title="Keranjang Belanja"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#bb6a33] text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* User Auth Section */}
          {user ? (
            <div className="flex items-center gap-2 bg-white/[0.06] pl-3 pr-1.5 py-1 rounded-full border border-white/[0.08]">
              <span className="text-xs font-medium text-[#F5F5F7] hidden sm:inline">
                {user.role === "owner" ? "👑 " : ""}
                {user.name.split(" ")[0]}
              </span>
              {user.role === "owner" ? (
                <Link
                  href="/admin"
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#bb6a33] text-white uppercase tracking-wider hover:bg-[#A97E4F] transition"
                >
                  Admin
                </Link>
              ) : (
                <Link
                  href="/dashboard"
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-[#F5F5F7] hover:bg-white/20 transition"
                >
                  Akun
                </Link>
              )}
              <button
                type="button"
                onClick={onLogout}
                className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-red-400 transition cursor-pointer"
                title="Keluar"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-white text-[#000000] text-xs font-semibold tracking-tight transition active:scale-95 shadow-sm cursor-pointer"
            >
              <span>Masuk</span>
              <UserIcon className="w-3 h-3" />
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F5F7] transition active:scale-95 border border-white/[0.08]"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-3 bg-[#161617]/95 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-xl flex flex-col gap-1 text-xs text-[#F5F5F7]">
          {!user && (
            <>
              <Link
                href="/"
                onClick={handleBerandaClick}
                className="px-3.5 py-2 rounded-xl text-left hover:bg-white/5 transition"
              >
                Beranda
              </Link>
              <button
                type="button"
                onClick={handleInfoTokoClick}
                className="px-3.5 py-2 rounded-xl text-left hover:bg-white/5 transition flex items-center justify-between"
              >
                <span>Info Toko</span>
                <ShieldCheck className="w-3.5 h-3.5 text-[#86868B]" />
              </button>
            </>
          )}

          {user && user.role === "customer" && (
            <>
              <Link
                href="/catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-white/5 transition"
              >
                Katalog Produk
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-white/5 transition flex items-center justify-between"
              >
                <span>Wishlist</span>
                <Heart className="w-3.5 h-3.5 text-[#F5F5F7]" />
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-white/5 transition"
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
                className="px-3.5 py-2 rounded-xl hover:bg-white/5 transition font-semibold"
              >
                Portal Admin
              </Link>
              <Link
                href="/catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-white/5 transition"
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
