"use client";

import { Bus, Car, Sparkles, Smartphone } from "lucide-react";

export default function AppPromoBanner() {
  return (
    <section className="my-4 w-full bg-gradient-to-r from-[#DCEEFF] via-[#E8F4FF] to-[#DCEEFF] py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex flex-col items-center justify-between gap-6 rounded-2xl border border-sky-200/90 bg-gradient-to-r from-white via-[#F5FAFF] to-[#D9EEFF] px-5 py-6 shadow-sm md:flex-row md:px-8 md:py-6">
          {/* Teks Promo */}
          <div className="z-10 flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <h3 className="text-sm font-extrabold text-slate-800 sm:text-base md:text-lg">
              Serbu promo dan benefit di aplikasi TravelGeh!
            </h3>
            <div className="relative mt-2.5 inline-flex items-center rounded-r-full rounded-tl-xl bg-gradient-to-r from-[#00B4F0] via-[#0095DA] to-[#0064D2] px-5 py-2.5 text-white shadow-md md:-ml-10 md:pl-10">
              <span className="pointer-events-none absolute -bottom-2 left-0 hidden h-2 w-2.5 rounded-bl-full bg-[#004494] md:block" />
              <p className="text-sm font-medium tracking-tight sm:text-lg md:text-xl">
                <span className="font-black">Hemat s.d. IDR 2jt</span>{" "}
                <span className="font-normal text-white/95">
                  untuk transaksi pertama
                </span>
              </p>
            </div>
          </div>

          {/* QR Code */}
          <div className="z-10 flex shrink-0 flex-col items-center rounded-xl border-[3px] border-[#0064D2] bg-white p-2 shadow-md">
            <svg
              viewBox="0 0 100 100"
              className="h-20 w-20 text-slate-900 sm:h-24 sm:w-24"
              aria-label="QR Code Download Aplikasi TravelGeh"
            >
              {/* Finder Kiri Atas */}
              <rect
                x="6"
                y="6"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
              />
              <rect x="14" y="14" width="10" height="10" fill="currentColor" />
              {/* Finder Kanan Atas */}
              <rect
                x="68"
                y="6"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
              />
              <rect x="76" y="14" width="10" height="10" fill="currentColor" />
              {/* Finder Kiri Bawah */}
              <rect
                x="6"
                y="68"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
              />
              <rect x="14" y="76" width="10" height="10" fill="currentColor" />
              {/* Pola Data Atas */}
              <rect x="40" y="8" width="6" height="6" fill="currentColor" />
              <rect x="52" y="8" width="8" height="6" fill="currentColor" />
              <rect x="44" y="20" width="6" height="10" fill="currentColor" />
              <rect x="56" y="22" width="6" height="6" fill="currentColor" />
              {/* Pola Data Tengah */}
              <rect x="8" y="42" width="10" height="6" fill="currentColor" />
              <rect x="24" y="40" width="6" height="12" fill="currentColor" />
              <rect x="38" y="38" width="10" height="10" fill="#0064D2" />
              <rect x="54" y="40" width="8" height="6" fill="currentColor" />
              <rect x="68" y="42" width="6" height="10" fill="currentColor" />
              <rect x="82" y="40" width="10" height="6" fill="currentColor" />
              {/* Pola Data Bawah */}
              <rect x="10" y="54" width="8" height="6" fill="currentColor" />
              <rect x="38" y="54" width="6" height="8" fill="currentColor" />
              <rect x="50" y="52" width="10" height="10" fill="currentColor" />
              <rect x="76" y="54" width="8" height="6" fill="currentColor" />
              <rect x="42" y="68" width="6" height="10" fill="currentColor" />
              <rect x="54" y="72" width="10" height="6" fill="currentColor" />
              <rect x="70" y="68" width="8" height="8" fill="currentColor" />
              <rect x="84" y="72" width="8" height="10" fill="currentColor" />
              <rect x="40" y="86" width="12" height="6" fill="currentColor" />
              <rect x="60" y="84" width="8" height="8" fill="currentColor" />
              <rect x="76" y="86" width="16" height="6" fill="currentColor" />
            </svg>
            <span className="mt-1 text-[10px] font-bold text-slate-600">
              Scan buat download
            </span>
          </div>

          {/* Ilustrasi Maskot */}
          <div className="relative hidden h-28 w-44 shrink-0 items-center justify-center lg:flex">
            <div className="absolute right-2 top-1 h-24 w-24 rounded-full bg-sky-200/60 blur-md" />
            <div className="absolute left-1 top-2 flex h-8 w-8 -rotate-12 items-center justify-center rounded-xl bg-[#0064D2] text-white shadow-md">
              <Bus className="h-4 w-4" />
            </div>
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-gradient-to-b from-yellow-300 to-amber-400 shadow-lg">
              <div className="absolute -right-2.5 h-12 w-5 rounded-r-xl bg-[#0064D2]" />
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-3 text-xs font-black text-slate-800">
                  <span>^</span>
                  <span>^</span>
                </div>
                <div className="mt-1 h-3 w-3 rounded-full bg-orange-600/80" />
              </div>
            </div>
            <div className="absolute bottom-1 right-2 z-20 flex h-8 w-10 items-center justify-center rounded-xl bg-rose-500 text-white shadow-md">
              <Car className="h-4 w-4" />
            </div>
            <Sparkles className="absolute right-1 top-1 h-4 w-4 text-amber-500" />
            <div className="absolute bottom-1 left-3 flex h-7 w-7 rotate-12 items-center justify-center rounded-lg bg-emerald-500 text-white shadow">
              <Smartphone className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}