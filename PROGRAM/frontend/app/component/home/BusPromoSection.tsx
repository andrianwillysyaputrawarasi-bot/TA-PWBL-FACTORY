'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Bus } from 'lucide-react';

type BusCategory = 'Bus Reguler' | 'Bus Eksekutif' | 'Bus Sleeper' | 'Bus Patas';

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

const BUS_CATEGORIES: BusCategory[] = ['Bus Reguler', 'Bus Eksekutif', 'Bus Sleeper', 'Bus Patas'];
const BUS_PROMO_DATA: BusPromoCard[] = [
  {
    id: 'lmp-jkt-damri', category: 'Bus Reguler', origin: 'Bandar Lampung', originParam: 'Bandar Lampung (Rajabasa)',
    destination: 'Jakarta', destinationParam: 'Jakarta (Kp. Rambutan)', operator: 'DAMRI', rating: '4,5/5',
    originalPrice: 'IDR 285.000', promoPrice: 'IDR 235.000', promoLabel: 'Year-End Promo',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80', date: '2026-12-16',
  },

