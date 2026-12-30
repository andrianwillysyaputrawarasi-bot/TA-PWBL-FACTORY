'use client';
import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Bus, Car, Sparkles, Ticket } from 'lucide-react';

interface PromoItem {
  id: string; badge: string; category: 'BUS' | 'CAR' | 'ALL';
  title: string; subtitle: string; discountMain: string;
  discountUnit: string; promoCode: string; gradient: string; targetUrl: string;
}
const PROMO_LIST: PromoItem[] = [
  { id: 'promo-1212', badge: 'GEBYAR AKHIR TAHUN', category: 'ALL', title: 'Promo Spesial LampungTrans', subtitle: 'Diskon hingga + instant cashback', discountMain: '50', discountUnit: '%', promoCode: 'LAMPUNG50', gradient: 'from-[#0047AB] via-[#0064D2] to-[#1E88E5]', targetUrl: '/bus/search' },
