'use client';

import { useRouter } from 'next/navigation';
import { Handshake, ShieldCheck, Award, CheckCircle2 } from 'lucide-react';
import TravelGehLogo from '../TravelGehLogo';

const PAYMENT_PARTNERS = [
    { name: 'QRIS', color: 'text-slate-900' },
    { name: 'BCA', color: 'text-[#0060AF]' },
    { name: 'Mandiri', color: 'text-[#003D79]' },
    { name: 'BRI', color: 'text-[#00529C]' },
    ];

    const ABOUT_LINKS = [
  { label: 'Cara Pesan', path: '/cara-pesan' },
  { label: 'Hubungi Kami', path: '/hubungi-kami' },
  { label: 'Pusat Bantuan', path: '/bantuan' },
  { label: 'Tentang Kami', path: '/tentang-kami' },
    ];