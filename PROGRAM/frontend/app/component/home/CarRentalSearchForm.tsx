'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tag } from 'lucide-react';

export default function CarRentalSearchForm() {
  const router = useRouter();
  const [serviceType, setServiceType] = useState<'LEPAS_KUNCI' | 'DENGAN_SOPIR'>('LEPAS_KUNCI');
  const [pickupLocation, setPickupLocation] = useState('Bandara Radin Inten II (Branti)');
  const [startDate, setStartDate] = useState('2026-12-16');
  const [endDate, setEndDate] = useState('2026-12-18');
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ serviceType, pickupLocation, startDate, endDate });
    router.push(`/rental/search?${params.toString()}`);
  };
