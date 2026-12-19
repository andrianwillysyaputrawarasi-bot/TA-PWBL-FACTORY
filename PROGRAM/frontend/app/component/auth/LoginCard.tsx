'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Mail, Lock, User, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2, X,
} from 'lucide-react';
import TravelGehLogo from '../TravelGehLogo';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}