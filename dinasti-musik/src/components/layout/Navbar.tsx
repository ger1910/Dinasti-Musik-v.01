"use client";
import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  User as UserIcon,
  LogOut,
  Search,
  Music2,
  Heart,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";
import { User } from "@/types";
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
    return `px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
      active
        ? "bg-[#111111] text-white"
        : "text-[#666662] hover:text-[#111111]"
    }`;
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (pathname !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBerandaClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const handleInfoTokoClick = () => {
    if (!user && pathname === "/") {
      scrollToSection("showroom");
      return;
    }
    if (onOpenOwnerSheet) {
      onOpenOwnerSheet();
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-4 z-40 px-4 max-w-[1160px] mx-auto w-full">
      <div className="backdrop-blur-md bg-white/80 border border-black/5 shadow-[0_4px_24px_rgba(17,17,17,0.06)] rounded-full px-4 sm:px-5 h-14 flex items-center justify-between text-[#111111]">
        {/* Brand Logo */}
        <Link href="/" onClick={handleBerandaClick} className="flex items-center gap-2.5 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Music2 className="w-4 h-4" />
          </div>
          <span className="font-sans font-semibold text-sm tracking-tight text-[#111111]">
            Dinasti Musik
          </span>
        </Link>

        {/* Center Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link href="/" onClick={handleBerandaClick} className={getLinkClass("/")}>
            Beranda
          </Link>

          {!user && (
            <>
              <button
                type="button"
                onClick={() => scrollToSection("kategori")}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#666662] hover:text-[#111111] transition-colors cursor-pointer"
              >
                Kategori
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("produk")}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#666662] hover:text-[#111111] transition-colors cursor-pointer"
              >
                Produk
              </button>
              <button
                type="button"
                onClick={handleInfoTokoClick}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#666662] hover:text-[#111111] transition-colors cursor-pointer"
              >
                Showroom
              </button>
            </>
          )}

          {user && user.role === "customer" && (
            <>
              <Link href="/catalog" className={getLinkClass("/catalog")}>
                Katalog
              </Link>
              <Link href="/wishlist" className={getLinkClass("/wishlist")}>
                <Heart className="w-3 h-3" />
                <span>Wishlist</span>
              </Link>
              <Link href="/dashboard" className={getLinkClass("/dashboard")}>
                <UserIcon className="w-3 h-3" />
                <span>Akun Saya</span>
              </Link>
            </>
          )}

          {user && user.role === "owner" && (
            <>
              <Link href="/admin" className={getLinkClass("/admin")}>
                <LayoutDashboard className="w-3.5 h-3.5" />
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
          {/* Quick Search Trigger */}
          <button
            type="button"
            onClick={() => (user ? (window.location.href = "/catalog") : scrollToSection("produk"))}
            className="p-2 rounded-full hover:bg-black/5 text-[#666662] hover:text-[#111111] transition-colors cursor-pointer"
            title="Cari Instrumen"
            aria-label="Cari Instrumen"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Keranjang Belanja */}
          {user && user.role === "customer" && (
            <button
              type="button"
              onClick={onOpenCart}
              className="relative p-2 rounded-full hover:bg-black/5 text-[#111111] transition-colors cursor-pointer"
              title="Keranjang Belanja"
              aria-label="Keranjang Belanja"
            >
              <ShoppingBag className="w-4 h-4" />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#111111] text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* User Auth Section (Preserved Google OAuth & Profile State) */}
          {user ? (
            <div className="flex items-center gap-2 bg-[#ECECE8] pl-3 pr-1.5 py-1 rounded-full border border-[#E2E2DD]">
              <span className="text-xs font-medium text-[#111111] hidden sm:inline">
                {user.name.split(" ")[0]}
              </span>
              {user.role === "owner" ? (
                <Link
                  href="/admin"
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#111111] text-white hover:bg-[#333333] transition"
                >
                  Admin
                </Link>
              ) : (
                <Link
                  href="/dashboard"
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white text-[#111111] border border-[#E2E2DD] hover:bg-[#111111] hover:text-white transition"
                >
                  Akun
                </Link>
              )}
              <button
                type="button"
                onClick={onLogout}
                className="p-1 rounded-full hover:bg-black/5 text-[#666662] hover:text-red-600 transition cursor-pointer"
                title="Keluar"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#111111] hover:bg-[#2A2A28] text-white text-xs font-medium transition-colors active:scale-[0.97] cursor-pointer"
            >
              <span>Masuk</span>
              <UserIcon className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-black/5 text-[#111111] transition-colors cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-3 bg-white/95 backdrop-blur-md border border-black/5 rounded-2xl shadow-lg flex flex-col gap-1 text-xs text-[#111111]">
          {!user && (
            <>
              <Link
                href="/"
                onClick={handleBerandaClick}
                className="px-3.5 py-2 rounded-xl text-left hover:bg-[#F7F7F5] transition"
              >
                Beranda
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection("kategori")}
                className="px-3.5 py-2 rounded-xl text-left hover:bg-[#F7F7F5] transition"
              >
                Kategori
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("produk")}
                className="px-3.5 py-2 rounded-xl text-left hover:bg-[#F7F7F5] transition"
              >
                Produk
              </button>
              <button
                type="button"
                onClick={handleInfoTokoClick}
                className="px-3.5 py-2 rounded-xl text-left hover:bg-[#F7F7F5] transition"
              >
                Showroom
              </button>
            </>
          )}

          {user && user.role === "customer" && (
            <>
              <Link
                href="/catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-[#F7F7F5] transition"
              >
                Katalog Produk
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-[#F7F7F5] transition"
              >
                Wishlist
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-[#F7F7F5] transition"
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
                className="px-3.5 py-2 rounded-xl hover:bg-[#F7F7F5] transition font-semibold"
              >
                Portal Admin
              </Link>
              <Link
                href="/catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 rounded-xl hover:bg-[#F7F7F5] transition"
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
