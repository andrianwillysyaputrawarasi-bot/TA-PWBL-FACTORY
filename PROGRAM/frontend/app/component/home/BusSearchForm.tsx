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

