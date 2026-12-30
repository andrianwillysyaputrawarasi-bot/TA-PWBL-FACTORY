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
