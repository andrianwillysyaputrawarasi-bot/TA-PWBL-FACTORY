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

interface LoginCardProps {
  initialMode?: 'login' | 'register';
  onClose?: () => void;
  onAuthSuccess?: (user: AuthUser) => void;
}

interface ApiAuthResponse {
  message?: string | string[];
  user?: AuthUser;
}

export default function LoginCard({
  initialMode = 'login',
  onClose,
  onAuthSuccess,
}: LoginCardProps) {
  const router = useRouter();
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('');