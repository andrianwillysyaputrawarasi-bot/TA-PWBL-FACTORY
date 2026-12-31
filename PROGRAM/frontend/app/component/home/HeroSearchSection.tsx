'use client';

import { useState } from 'react';
import { Bus, Car } from 'lucide-react';
import Navbar from '../shared/navbar';
import BusSearchForm from './BusSearchForm';
import CarRentalSearchForm from './CarRentalSearchForm';

type ServiceTab = 'bus' | 'car';

export default function HeroSearchSection() {
  const [activeTab, setActiveTab] = useState<ServiceTab>('bus');

  return (
    <section className="relative min-h-[540px] w-full">
      {/* Background Panorama & Gradient Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/45 to-slate-900/70" />
      </div>

      {/* Navbar Transparan */}
      <Navbar />

      {/* Konten Hero Tengah */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 md:pt-14">
        {/* Headline */}
        <div className="mb-10 text-center text-white">
          <h1 className="text-3xl font-normal tracking-tight sm:text-4xl md:text-[42px]">
            Mau ke mana, <span className="font-extrabold">keliling Lampung?</span>
          </h1>
          <p className="mt-2.5 text-sm text-white/90 sm:text-base">
            TravelGeh — Satu platform untuk pemesanan tiket bus & penyewaan mobil tepercaya.
          </p>
        </div>

        {/* Floating Pill Tabs (Hanya Tiket Bus & Sewa Mobil) */}
        <div className="relative z-20 mx-auto -mb-7 flex w-fit items-center gap-2 rounded-full border border-slate-100 bg-white px-3 py-1.5 shadow-lg">
          <button
            type="button"
            onClick={() => setActiveTab('bus')}
            className={`flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === 'bus'
                ? 'bg-blue-50 text-[#0064D2]'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Bus className="h-4 w-4 text-[#0064D2]" />
            Tiket Bus
            <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
              -20%
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('car')}
            className={`flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === 'car'
                ? 'bg-blue-50 text-[#0064D2]'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Car className="h-4 w-4 text-emerald-600" />
            Sewa Mobil
            <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
              Promo
            </span>
          </button>
        </div>

        {/* Kartu Pencarian Utama */}
        <div className="rounded-2xl bg-white px-5 pb-5 pt-11 shadow-2xl sm:px-7">
          {activeTab === 'bus' ? <BusSearchForm /> : <CarRentalSearchForm />}
        </div>
      </div>
    </section>
  );
}