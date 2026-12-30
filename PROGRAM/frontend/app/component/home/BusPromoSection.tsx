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
