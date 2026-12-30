'use client';
import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Bus, Car, Sparkles, Ticket } from 'lucide-react';

interface PromoItem {
  id: string; badge: string; category: 'BUS' | 'CAR' | 'ALL';
  title: string; subtitle: string; discountMain: string;
  discountUnit: string; promoCode: string; gradient: string; targetUrl: string;
}
