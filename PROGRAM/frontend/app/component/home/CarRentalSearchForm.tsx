'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tag } from 'lucide-react';

export default function CarRentalSearchForm() {
  const router = useRouter();
  const [serviceType, setServiceType] = useState<'LEPAS_KUNCI' | 'DENGAN_SOPIR'>('LEPAS_KUNCI');
  const [pickupLocation, setPickupLocation] = useState('Bandara Radin Inten II (Branti)');
