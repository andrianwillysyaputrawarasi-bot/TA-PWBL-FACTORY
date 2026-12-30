'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Bus } from 'lucide-react';

type BusCategory = 'Bus Reguler' | 'Bus Eksekutif' | 'Bus Sleeper' | 'Bus Patas';