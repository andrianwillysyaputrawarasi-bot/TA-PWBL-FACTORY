'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftRight, Users, ChevronDown, X, Tag } from 'lucide-react';

export default function BusSearchForm() {
const router = useRouter();
const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('one-way');
const [origin, setOrigin] = useState('Bandar Lampung (Rajabasa)');
const [destination, setDestination] = useState('Jakarta (Kp. Rambutan)');
const [departureDate, setDepartureDate] = useState('2026-12-16');
const [returnDate, setReturnDate] = useState('2026-12-17');
const [passengers, setPassengers] = useState(1);
const [busClass, setBusClass] = useState('Eksekutif');

const handleSwapLocation = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      origin,
      destination,
      date: departureDate,
      passengers: String(passengers),
      class: busClass,
    });
    if (tripType === 'round-trip' && returnDate) {
      params.set('returnDate', returnDate);
    }
    router.push(`/bus/search?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch}>
      <div className="mb-4 flex flex-wrap items-center gap-6 text-sm text-slate-700">
        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <input type="radio" name="tripType" checked={tripType === 'one-way'} onChange={() => setTripType('one-way')} className="h-4 w-4 accent-[#0064D2]" />
          Sekali Jalan
        </label>
        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <input type="radio" name="tripType" checked={tripType === 'round-trip'} onChange={() => setTripType('round-trip')} className="h-4 w-4 accent-[#0064D2]" />
          Pulang-Pergi
          <span className="rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">Hemat</span>
        </label>

<div className="flex items-center gap-2 border-l border-slate-200 pl-4 text-slate-600">
          <Users className="h-4 w-4 text-slate-500" />
          <select value={`${passengers}-${busClass}`} onChange={(e) => { const [pax, cls] = e.target.value.split('-'); setPassengers(Number(pax)); setBusClass(cls); }} className="cursor-pointer bg-transparent font-medium text-slate-800 focus:outline-none">
            <option value="1-Eksekutif">1 Penumpang, Eksekutif</option>
            <option value="2-Eksekutif">2 Penumpang, Eksekutif</option>
            <option value="1-Bisnis">1 Penumpang, Bisnis</option>
            <option value="1-Sleeper">1 Penumpang, Sleeper Bus</option>
          </select>
          <ChevronDown className="h-4 w-4 text-slate-400" />
        </div>
      </div>
<div className="grid grid-cols-1 items-center gap-2 lg:grid-cols-12">
        <div className="relative grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 transition focus-within:border-[#0064D2] focus-within:bg-white">
            <label className="block text-[11px] font-medium text-slate-400">Dari</label>
            <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="Kota atau Terminal Asal" className="w-full bg-transparent text-sm font-bold text-slate-800 focus:outline-none" required />
          </div>

<button type="button" onClick={handleSwapLocation} title="Tukar lokasi asal dan tujuan" className="absolute left-1/2 top-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0064D2] shadow-sm transition hover:bg-blue-50">
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
<div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 transition focus-within:border-[#0064D2] focus-within:bg-white sm:pl-6">
            <label className="block text-[11px] font-medium text-slate-400">Ke</label>
            <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Mau ke mana?" className="w-full bg-transparent text-sm font-bold text-slate-800 focus:outline-none" required />
          </div>
        </div>
<div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 lg:col-span-2">
          <label className="block text-[11px] font-medium text-slate-400">Berangkat</label>
          <input type="date" value={departureDate} onChange={(e) => setDepartureDate(e.target.value)} className="w-full bg-transparent text-sm font-bold text-slate-800 focus:outline-none" required />
        </div>

<div className={`relative rounded-xl border px-4 py-2.5 lg:col-span-3 ${tripType === 'round-trip' ? 'border-slate-200 bg-slate-50/80' : 'border-slate-100 bg-slate-50/40 opacity-65'}`}>
          <label className="block text-[11px] font-medium text-slate-400">Pulang <span className="text-emerald-600">• Lebih hemat!</span></label>
          <div className="flex items-center justify-between">
            <input type="date" value={returnDate} disabled={tripType === 'one-way'} onChange={(e) => { setTripType('round-trip'); setReturnDate(e.target.value); }} className="w-full bg-transparent text-sm font-bold text-slate-800 focus:outline-none disabled:cursor-not-allowed" />
            {tripType === 'round-trip' && (
              <button type="button" onClick={() => setTripType('one-way')} className="ml-1 cursor-pointer rounded-full bg-slate-200 p-0.5 text-slate-500 hover:bg-slate-300"><X className="h-3 w-3" /></button>
            )}
          </div>
        </div>
<div className="lg:col-span-2">
          <button type="submit" className="h-full w-full cursor-pointer rounded-xl bg-[#0064D2] px-5 py-4 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-[#0052ad]">Cari Tiket</button>
        </div>
      </div>
<div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-100 text-[#0064D2]"><Tag className="h-3.5 w-3.5" /></span>
        <span>Yuk, cek promo perjalanan Lampung–Jakarta & penyeberangan Bakauheni biar lebih hemat. <button type="button" onClick={() => router.push('/promo')} className="cursor-pointer font-semibold text-[#0064D2] hover:underline">Cek promonya sekarang!</button></span>
      </div>
    </form>
  );
}

// Komponen form pencarian tiket bus LampungTrans
