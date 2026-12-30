'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Briefcase, Settings2 } from 'lucide-react';
type PickupArea = 'Bandar Lampung' | 'Bandara Radin Inten II' | 'Metro' | 'Pringsewu' | 'Kalianda' | 'Bakauheni' | 'Kotabumi';
interface CarPromoCard {
  id: string; area: PickupArea; pickupParam: string; serviceLabel: 'Lepas Kunci' | 'Dengan Sopir';
  serviceParam: 'LEPAS_KUNCI' | 'DENGAN_SOPIR'; name: string; seats: number; luggage: number;
  transmission: 'Manual' | 'Otomatis'; price: string; imageUrl: string;
}
const PICKUP_AREAS: PickupArea[] = ['Bandar Lampung', 'Bandara Radin Inten II', 'Metro', 'Pringsewu', 'Kalianda', 
    'Bakauheni', 'Kotabumi'];
const CAR_PROMO_DATA: CarPromoCard[] = [
  { id: 'bdl-sigra', area: 'Bandar Lampung', pickupParam: 'Area Kota Bandar Lampung', 
    serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Daihatsu Sigra', 
    seats: 7, luggage: 2, transmission: 'Manual', price: 'IDR 275.000', 
    imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80' },
    { id: 'bdl-calya', area: 'Bandar Lampung', pickupParam: 'Area Kota Bandar Lampung', 
    serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Toyota New Calya', 
    seats: 7, luggage: 2, transmission: 'Manual', price: 'IDR 299.000', 
    imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=700&q=80' },
    { id: 'bdl-agya', area: 'Bandar Lampung', pickupParam: 'Stasiun Tanjungkarang', serviceLabel: 'Lepas Kunci', 
    serviceParam: 'LEPAS_KUNCI', name: 'Toyota Agya', seats: 5, luggage: 2, transmission: 'Otomatis', 
    price: 'IDR 300.000', imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=700&q=80' },
    { id: 'bdl-avanza', area: 'Bandar Lampung', pickupParam: 'Area Kota Bandar Lampung', 
    serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Toyota Avanza Veloz', 
    seats: 7, luggage: 3, transmission: 'Otomatis', price: 'IDR 350.000', 
    imageUrl: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=700&q=80' },
    { id: 'branti-avanza', area: 'Bandara Radin Inten II', pickupParam: 'Bandara Radin Inten II (Branti)', 
    serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Toyota Avanza G', seats: 7, luggage: 3, 
    transmission: 'Otomatis', price: 'IDR 350.000', imageUrl: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=700&q=80' },
    { id: 'branti-innova', area: 'Bandara Radin Inten II', pickupParam: 'Bandara Radin Inten II (Branti)', 
    serviceLabel: 'Dengan Sopir', serviceParam: 'DENGAN_SOPIR', name: 'Kijang Innova Reborn', seats: 7, 
    luggage: 4, transmission: 'Otomatis', price: 'IDR 550.000', imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80' },
    { id: 'metro-brio', area: 'Metro', pickupParam: 'Kota Metro', serviceLabel: 'Lepas Kunci', 
    serviceParam: 'LEPAS_KUNCI', name: 'Honda Brio RS', seats: 5, luggage: 2, transmission: 'Otomatis', 
    price: 'IDR 285.000', imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=700&q=80' },
    { id: 'pringsewu-sigra', area: 'Pringsewu', pickupParam: 'Pringsewu', serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', 
    name: 'Daihatsu Sigra', seats: 7, luggage: 2, transmission: 'Manual', price: 'IDR 265.000', 
    imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80' },
    { id: 'kalianda-xpander', area: 'Kalianda', pickupParam: 'Kalianda (Lampung Selatan)', serviceLabel: 'Lepas Kunci', 
    serviceParam: 'LEPAS_KUNCI', name: 'Mitsubishi Xpander', seats: 7, luggage: 3, transmission: 'Otomatis', 
    price: 'IDR 400.000', imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80' },
    { id: 'bakauheni-calya', area: 'Bakauheni', pickupParam: 'Pelabuhan Bakauheni', serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Toyota New Calya', seats: 7, luggage: 2, transmission: 'Manual', price: 'IDR 299.000', imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=700&q=80' },
  { id: 'kotabumi-avanza', area: 'Kotabumi', pickupParam: 'Kotabumi (Lampung Utara)', serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Toyota Avanza', seats: 7, luggage: 3, transmission: 'Manual', price: 'IDR 325.000', imageUrl: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=700&q=80' },
];
export default function CarRentalPromoSection() {
  const router = useRouter();
  const [selectedArea, setSelectedArea] = useState<PickupArea>('Bandar Lampung');
  const filteredCars = CAR_PROMO_DATA.filter((car) => car.area === selectedArea);
  const handleSelectCar = (car: CarPromoCard) => {
    const params = new URLSearchParams({ serviceType: car.serviceParam, pickupLocation: car.pickupParam, startDate: '2026-12-16', endDate: '2026-12-18' });
    router.push(`/rental/search?${params.toString()}`);
  };
return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6">
      <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Sewa Mobil Terhemat di Destinasi Terbaik</h2>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {PICKUP_AREAS.map((area) => {
          const isActive = selectedArea === area;
          return (<button key={area} type="button" onClick={() => setSelectedArea(area)} className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${isActive ? 'border-[#0064D2] bg-[#EBF4FF] text-[#0064D2]' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'}`}>{area}</button>);
        })}
      </div>
<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredCars.map((car) => (
          <div key={car.id} onClick={() => handleSelectCar(car)} className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
            <div className="relative h-44 w-full overflow-hidden bg-[#EEF2F7]">
              <span className="absolute left-2.5 top-2.5 z-10 rounded-md bg-[#DCEBFE] px-2.5 py-1 text-xs font-bold text-[#0064D2]">{car.serviceLabel}</span>
              <img src={car.imageUrl} alt={car.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
<div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{car.name}</h3>
                <div className="mt-2 flex items-center gap-3 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5 text-slate-400" />{car.seats}</span>
                  <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-slate-400" />{car.luggage}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"><Settings2 className="h-3.5 w-3.5 text-slate-400" /><span>{car.transmission}</span></div>
              </div>
              <div className="mt-3"><p className="text-xs text-slate-500">Mulai dari</p><p className="text-base font-extrabold text-[#D93829]">{car.price}</p></div>
            </div>
          </div>
        ))}
      </div>
<div className="mt-8 flex justify-center">
        <button type="button" onClick={() => router.push('/rental/search')} className="cursor-pointer rounded-xl bg-[#EBF4FF] px-10 py-3 text-sm font-bold text-[#0064D2] transition hover:bg-[#DCEBFE]">Cek Lokasi Lainnya</button>
      </div>
    </section>
  );
}

