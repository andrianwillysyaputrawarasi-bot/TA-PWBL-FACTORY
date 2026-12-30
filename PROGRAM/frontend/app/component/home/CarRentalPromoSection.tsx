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
const PICKUP_AREAS: PickupArea[] = ['Bandar Lampung', 'Bandara Radin Inten II', 'Metro', 'Pringsewu', 'Kalianda', 'Bakauheni', 'Kotabumi'];