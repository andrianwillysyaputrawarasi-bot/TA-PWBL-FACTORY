'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftRight, Users, ChevronDown, X, Tag } from 'lucide-react';

export default function BusSearchForm() {
const router = useRouter();
const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('one-way');
const [origin, setOrigin] = useState('Bandar Lampung (Rajabasa)');
const [destination, setDestination] = useState('Jakarta (Kp. Rambutan)');
const [departureDate, setDepartureDate] = useState('2026-12-16');
const [returnDate, setReturnDate] = useState('2026-12-17');
const [passengers, setPassengers] = useState(1);
const [busClass, setBusClass] = useState('Eksekutif');

const handleSwapLocation = () => {
    setOrigin(destination);
    setDestination(origin);
  };