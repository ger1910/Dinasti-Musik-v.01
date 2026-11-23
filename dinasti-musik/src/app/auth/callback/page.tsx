"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function GoogleAuthCallbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState("Memproses otentikasi akun Google...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function handleAuth() {
      try {
        // Ambil parameter dari hash fragment (#...) dan query search (?...)
        const hash = window.location.hash.replace(/^#/, "");
        const hashParams = new URLSearchParams(hash);
        const searchParams = new URLSearchParams(window.location.search);

        const idToken = hashParams.get("id_token") || searchParams.get("id_token");
        const accessToken = hashParams.get("access_token") || searchParams.get("access_token");
        const code = searchParams.get("code") || hashParams.get("code");
        const authError = searchParams.get("error") || hashParams.get("error");
        const errorDesc = searchParams.get("error_description") || hashParams.get("error_description");

        if (authError) {
          setError(`Google menolak otentikasi: ${errorDesc || authError}`);
          return;
        }

        // 1. Implicit flow (token / id_token di hash)
        if (idToken || accessToken) {
          setStatus("Menghubungkan profil Google ke Dinasti Musik...");

          let profile = { email: "", name: "", image: "" };

          if (accessToken) {
            try {
              const userinfoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                headers: { Authorization: `Bearer ${accessToken}` },
              });
              if (userinfoRes.ok) {
                const info = await userinfoRes.json();
                profile = {
                  email: info.email || "",
                  name: info.name || (info.email ? info.email.split("@")[0] : ""),
                  image: info.picture || "",
                };
              }
            } catch (fetchErr) {
              console.warn("Gagal mengambil userinfo langsung:", fetchErr);
            }
          }

          const res = await fetch("/api/auth/google", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              credential: idToken || undefined,
              email: profile.email || undefined,
              name: profile.name || undefined,
              image: profile.image || undefined,
            }),
          });

          const data = await res.json();
          if (res.ok) {
            setStatus("Berhasil masuk! Mengarahkan ke katalog musik...");
            const targetUrl = data.user?.role === "owner" ? "/admin" : "/catalog";
            window.location.href = targetUrl;
          } else {
            setError(data.error || "Gagal verifikasi dengan server.");
          }
        } else if (code) {
          // 2. Authorization Code flow (code query param)
          setStatus("Menukarkan kode otentikasi Google...");
          const tokenRes = await fetch("/api/auth/google", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              code,
              redirect_uri: `${window.location.origin}/auth/callback`,
            }),
          });

          const tokenData = await tokenRes.json();
          if (tokenRes.ok) {
            setStatus("Berhasil masuk! Mengarahkan ke katalog musik...");
            const targetUrl = tokenData.user?.role === "owner" ? "/admin" : "/catalog";
            window.location.href = targetUrl;
          } else {
            setError(tokenData.error || "Gagal menukarkan kode Google.");
          }
        } else {
          setError("Tidak menemukan token atau kode otentikasi dari Google.");
        }
      } catch (err) {
        console.error(err);
        setError("Terjadi kesalahan sistem saat memproses login Google.");
      }
    }

    handleAuth();
  }, [router]);

  return (
    <div className="min-h-screen bg-[#080F0F] flex items-center justify-center p-4 text-white">
      <div className="bg-[#141414] border border-[#292929] max-w-md w-full p-8 rounded-2xl text-center shadow-2xl">
        <div className="w-12 h-12 rounded-full bg-[#bb6a33]/10 text-[#bb6a33] flex items-center justify-center mx-auto mb-4 font-bold text-xl">
          DM
        </div>

        {error ? (
          <div>
            <h2 className="text-lg font-bold text-red-400 mb-2">Gagal Masuk Google</h2>
            <p className="text-xs text-gray-400 mb-6">{error}</p>
            <button
              onClick={() => (window.location.href = "/")}
              className="px-6 py-2.5 bg-[#bb6a33] hover:bg-[#a55a29] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        ) : (
          <div>
            <div className="w-6 h-6 border-2 border-[#bb6a33] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h2 className="text-base font-bold text-white mb-2">Login dengan Google</h2>
            <p className="text-xs text-gray-400">{status}</p>
          </div>
        )}
      </div>
    </div>
  );
}
