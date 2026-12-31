
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Bus } from 'lucide-react';

type BusCategory =
  | 'Bus Reguler'
  | 'Bus Eksekutif'
  | 'Bus Sleeper'
  | 'Bus Patas';

interface BusPromoCard {
  id: string;
  category: BusCategory;
  origin: string;
  originParam: string;
  destination: string;
  destinationParam: string;
  operator: string;
  rating: string;
  originalPrice: string;
  promoPrice: string;
  promoLabel: string;
  imageUrl: string;
  date: string;
}

const BUS_CATEGORIES: BusCategory[] = [
  'Bus Reguler',
  'Bus Eksekutif',
  'Bus Sleeper',
  'Bus Patas',
];

const BUS_PROMO_DATA: BusPromoCard[] = [
  {
    id: 'lmp-jkt-damri',
    category: 'Bus Reguler',
    origin: 'Bandar Lampung',
    originParam: 'Bandar Lampung (Rajabasa)',
    destination: 'Jakarta',
    destinationParam: 'Jakarta (Kp. Rambutan)',
    operator: 'DAMRI',
    rating: '4,5/5',
    originalPrice: 'IDR 285.000',
    promoPrice: 'IDR 235.000',
    promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    date: '2026-12-16',
  },
  {
    id: 'lmp-plm-puspa',
    category: 'Bus Reguler',
    origin: 'Bandar Lampung',
    originParam: 'Bandar Lampung (Rajabasa)',
    destination: 'Palembang',
    destinationParam: 'Palembang (Alang-Alang Lebar)',
    operator: 'Puspa Jaya',
    rating: '4,6/5',
    originalPrice: 'IDR 220.000',
    promoPrice: 'IDR 185.000',
    promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    date: '2026-12-16',
  },
  {
    id: 'lmp-bdg-pahala',
    category: 'Bus Reguler',
    origin: 'Bandar Lampung',
    originParam: 'Bandar Lampung (Rajabasa)',
    destination: 'Bandung',
    destinationParam: 'Bandung (Leuwi Panjang)',
    operator: 'Pahala Kencana',
    rating: '4,4/5',
    originalPrice: 'IDR 350.000',
    promoPrice: 'IDR 310.000',
    promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=80',
    date: '2026-12-16',
  },
  {
    id: 'bkh-jogja-damri',
    category: 'Bus Reguler',
    origin: 'Bakauheni',
    originParam: 'Pelabuhan Bakauheni',
    destination: 'Yogyakarta',
    destinationParam: 'Yogyakarta (Giwangan)',
    operator: 'DAMRI',
    rating: '4,5/5',
    originalPrice: 'IDR 490.000',
    promoPrice: 'IDR 445.000',
    promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=800&q=80',
    date: '2026-12-16',
  },
  {
    id: 'eks-jkt-1',
    category: 'Bus Eksekutif',
    origin: 'Bandar Lampung',
    originParam: 'Bandar Lampung (Rajabasa)',
    destination: 'Jakarta',
    destinationParam: 'Jakarta (Pulo Gebang)',
    operator: 'Puspa Jaya Eksekutif',
    rating: '4,7/5',
    originalPrice: 'IDR 340.000',
    promoPrice: 'IDR 295.000',
    promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    date: '2026-12-16',
  },
  {
    id: 'slp-jkt-1',
    category: 'Bus Sleeper',
    origin: 'Bandar Lampung',
    originParam: 'Bandar Lampung (Rajabasa)',
    destination: 'Jakarta',
    destinationParam: 'Jakarta (Kp. Rambutan)',
    operator: 'DAMRI Royal Sleeper',
    rating: '4,8/5',
    originalPrice: 'IDR 460.000',
    promoPrice: 'IDR 415.000',
    promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    date: '2026-12-16',
  },
  {
    id: 'pts-kotabumi-1',
    category: 'Bus Patas',
    origin: 'Bandar Lampung',
    originParam: 'Bandar Lampung (Rajabasa)',
    destination: 'Kotabumi',
    destinationParam: 'Terminal Kotabumi',
    operator: 'Trans Lampung Patas',
    rating: '4,3/5',
    originalPrice: 'IDR 65.000',
    promoPrice: 'IDR 50.000',
    promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=800&q=80',
    date: '2026-12-16',
  },
];

export default function BusPromoSection() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] =
    useState<BusCategory>('Bus Reguler');

  const filteredRoutes = BUS_PROMO_DATA.filter(
    (item) => item.category === selectedCategory
  );

  const handleSelectCard = (item: BusPromoCard) => {
    const params = new URLSearchParams({
      origin: item.originParam,
      destination: item.destinationParam,
      date: item.date,
      passengers: '1',
      class: item.category,
    });

    router.push(`/bus/search?${params.toString()}`);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6">
      <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
        Jalan-jalan hemat naik bus
      </h2>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {BUS_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? 'border-[#0064D2] bg-[#EBF4FF] text-[#0064D2]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredRoutes.map((item) => (
          <div
            key={item.id}
            onClick={() => handleSelectCard(item)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative h-40 w-full overflow-hidden bg-slate-100">
              <img
                src={item.imageUrl}
                alt={`${item.origin} ke ${item.destination}`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-extrabold tracking-tight text-[#0064D2] shadow-sm">
                {item.operator}
              </div>

              <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg bg-white/95 text-[#0064D2] shadow-sm">
                <Bus className="h-4 w-4" />
              </div>

              <div className="absolute bottom-0 right-0 rounded-tl-xl bg-[#E84C3D] px-3 py-1 text-xs font-bold text-white shadow">
                {item.promoLabel}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 sm:text-[15px]">
                  {item.origin}{' '}
                  <span className="mx-0.5 text-slate-500">→</span>{' '}
                  {item.destination}
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  {item.operator}
                </p>

                <div className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-slate-600">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{item.rating}</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-400 line-through">
                  {item.originalPrice}
                </p>

                <p className="text-base font-extrabold text-[#D93829]">
                  {item.promoPrice}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
