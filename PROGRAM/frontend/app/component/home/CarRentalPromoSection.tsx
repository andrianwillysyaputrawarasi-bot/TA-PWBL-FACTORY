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
const CAR_PROMO_DATA: CarPromoCard[] = [
  { id: 'bdl-sigra', area: 'Bandar Lampung', pickupParam: 'Area Kota Bandar Lampung', 
    serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Daihatsu Sigra', 
    seats: 7, luggage: 2, transmission: 'Manual', price: 'IDR 275.000', 
    imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80' },
    { id: 'bdl-calya', area: 'Bandar Lampung', pickupParam: 'Area Kota Bandar Lampung', 
    serviceLabel: 'Lepas Kunci', serviceParam: 'LEPAS_KUNCI', name: 'Toyota New Calya', 
    seats: 7, luggage: 2, transmission: 'Manual', price: 'IDR 299.000', 
    imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=700&q=80' },