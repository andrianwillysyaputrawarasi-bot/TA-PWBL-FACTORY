'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tag } from 'lucide-react';

export default function CarRentalSearchForm() {
  const router = useRouter();
  const [serviceType, setServiceType] = useState<'LEPAS_KUNCI' | 'DENGAN_SOPIR'>('LEPAS_KUNCI');
  const [pickupLocation, setPickupLocation] = useState('Bandara Radin Inten II (Branti)');
  const [startDate, setStartDate] = useState('2026-12-16');
  const [endDate, setEndDate] = useState('2026-12-18');
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ serviceType, pickupLocation, startDate, endDate });
    router.push(`/rental/search?${params.toString()}`);
  };
return (
    <form onSubmit={handleSearch}>
      <div className="mb-4 flex flex-wrap items-center gap-6 text-sm text-slate-700">
        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <input type="radio" name="serviceType" checked={serviceType === 'LEPAS_KUNCI'} onChange={() => setServiceType('LEPAS_KUNCI')} className="h-4 w-4 accent-[#0064D2]" />
          Lepas Kunci
          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">Wajib KTP & SIM A</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <input type="radio" name="serviceType" checked={serviceType === 'DENGAN_SOPIR'} onChange={() => setServiceType('DENGAN_SOPIR')} className="h-4 w-4 accent-[#0064D2]" />
          Dengan Sopir
        </label>
      </div>
      <div className="grid grid-cols-1 items-center gap-2 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 lg:col-span-5">
          <label className="block text-[11px] font-medium text-slate-400">Lokasi Pengambilan Unit</label>
          <select value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} className="w-full bg-transparent text-sm font-bold text-slate-800 focus:outline-none">
            <option value="Bandara Radin Inten II (Branti)">Bandara Radin Inten II (Branti)</option>
            <option value="Stasiun Tanjungkarang">Stasiun Tanjungkarang</option>
            <option value="Area Kota Bandar Lampung">Area Kota Bandar Lampung</option>
            <option value="Pelabuhan Bakauheni">Pelabuhan Bakauheni</option>
          </select>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 lg:col-span-2">
          <label className="block text-[11px] font-medium text-slate-400">Mulai Sewa</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full bg-transparent text-sm font-bold text-slate-800 focus:outline-none" required />
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 lg:col-span-3">
          <label className="block text-[11px] font-medium text-slate-400">Selesai Sewa</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full bg-transparent text-sm font-bold text-slate-800 focus:outline-none" required />
        </div>
        <div className="lg:col-span-2">
          <button type="submit" className="h-full w-full cursor-pointer rounded-xl bg-[#0064D2] px-5 py-4 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-[#0052ad]">Cari Mobil</button>
        </div>
      </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-100 text-[#0064D2]"><Tag className="h-3.5 w-3.5" /></span>
        <span>Gratis antar-jemput unit di Bandara Radin Inten II untuk sewa minimal 2 hari. <button type="button" onClick={() => router.push('/promo')} className="cursor-pointer font-semibold text-[#0064D2] hover:underline">Lihat syarat & ketentuan!</button></span>
      </div>
    </form>
  );
}

