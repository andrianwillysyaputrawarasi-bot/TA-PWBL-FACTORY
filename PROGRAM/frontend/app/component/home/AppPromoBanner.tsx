"use client";

import {
  Bus,
  Car,
  Sparkles,
  Smartphone,
  ShieldCheck,
  TicketPercent,
  Zap,
} from "lucide-react";

export default function AppPromoBanner() {
  return (
    <section className="my-4 w-full bg-gradient-to-r from-[#DCEEFF] via-[#E8F4FF] to-[#DCEEFF] py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex flex-col items-center justify-between gap-6 rounded-2xl border border-sky-200/90 bg-gradient-to-r from-white via-[#F5FAFF] to-[#D9EEFF] px-5 py-6 shadow-sm md:flex-row md:px-8 md:py-7">
          {/* Teks Promo & Badge Keunggulan */}
          <div className="z-10 flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <h3 className="text-base font-extrabold text-slate-800 sm:text-lg md:text-xl">
              Perjalanan keliling Lampung jadi lebih hemat &amp; praktis!
            </h3>

            <div className="relative mt-2.5 inline-flex items-center rounded-r-full rounded-tl-xl bg-gradient-to-r from-[#00B4F0] via-[#0095DA] to-[#0064D2] px-5 py-2.5 text-white shadow-md md:-ml-10 md:pl-10">
              <span className="pointer-events-none absolute -bottom-2 left-0 hidden h-2 w-2.5 rounded-bl-full bg-[#004494] md:block" />
              <p className="text-sm font-medium tracking-tight sm:text-lg md:text-xl">
                <span className="font-black">Hemat s.d. IDR 2jt</span>{" "}
                <span className="font-normal text-white/95">
                  untuk transaksi pertama di TravelGeh
                </span>
              </p>
            </div>

            <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
              Pesan tiket bus dan sewa mobil lebih cepat, klaim voucher eksklusif,
              serta pantau seluruh pesananmu dengan mudah dalam satu aplikasi.
            </p>

            {/* Keunggulan Singkat */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-700">
                <TicketPercent className="h-3.5 w-3.5 text-[#0064D2]" />
                Promo Harian
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-700">
                <Zap className="h-3.5 w-3.5 text-amber-500" />
                Booking Cepat
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Aman &amp; Terpercaya
              </span>
            </div>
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