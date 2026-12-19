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

  {onClose && (
  <button
    type="button"
    onClick={onClose}
    aria-label="Tutup jendela login"
    className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/85 text-slate-600 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-slate-900"
  >
    <X className="h-4 w-4" />
  </button>
)}

<div className="relative overflow-hidden bg-gradient-to-br from-[#DCF7EC] via-[#DFF2FF] to-[#CBE7FF] px-7 pb-9 pt-7 sm:px-8">
  <div className="relative z-10 flex items-center justify-between gap-3">
    <div className="max-w-[245px]">
      <TravelGehLogo size="sm" className="mb-2.5" />
      <h1 className="text-[22px] font-extrabold leading-[1.22] tracking-tight text-slate-900 sm:text-2xl">
        {authMode === 'login' ? 'Masuk ke akun TravelGeh' : 'Buat akun TravelGeh baru'}
      </h1>
    </div>
  </div>
  <svg
    viewBox="0 0 460 28"
    preserveAspectRatio="none"
    className="pointer-events-none absolute bottom-0 left-0 h-7 w-full"
    aria-hidden="true"
  >
    <path d="M0,18 Q230,-4 460,18 L460,28 L0,28 Z" fill="#FFFFFF" />
  </svg>
</div>

<svg
  viewBox="0 0 150 110"
  className="h-[92px] w-[124px] shrink-0 sm:h-[100px] sm:w-[136px]"
  aria-label="Ilustrasi perjalanan TravelGeh"
>
  <path d="M8 94 L40 42 L68 94 Z" fill="#B6E1FB" />
  <path d="M36 94 L66 50 L96 94 Z" fill="#9ED6F7" />
  <rect x="86" y="8" width="46" height="84" rx="9" fill="#0064D2" />
  <rect x="91" y="15" width="36" height="66" rx="5" fill="#F8FAFC" />
  <g transform="translate(36, 18)">
    <circle cx="38" cy="18" r="7.5" fill="#FED7AA" />
    <path d="M29 15 C31 8, 45 8, 47 15 Z" fill="#EA580C" />
  </g>
</svg>

<div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-slate-100 p-1 text-xs font-bold">
  <button
    type="button"
    onClick={() => switchMode('login')}
    className={`cursor-pointer rounded-full py-2 transition ${
      authMode === 'login' ? 'bg-white text-[#0064D2] shadow-sm' : 'text-slate-500 hover:text-slate-700'
    }`}
  >
    Login
  </button>
  <button
    type="button"
    onClick={() => switchMode('register')}
    className={`cursor-pointer rounded-full py-2 transition ${
      authMode === 'register' ? 'bg-white text-[#0064D2] shadow-sm' : 'text-slate-500 hover:text-slate-700'
    }`}
  >
    Register
  </button>
</div>

{authMode === 'register' && (
  <div className="grid gap-1.5">
    <label htmlFor="auth-name" className="text-xs font-bold text-slate-700">
      Nama Lengkap
    </label>
    <div className="relative">
      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        id="auth-name"
        type="text"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nama lengkap Anda"
        required
        minLength={2}
        className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#0094F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0094F0]/20"
      />
    </div>
  </div>
)}

<div className="grid gap-1.5">
  <label htmlFor="auth-email" className="text-xs font-bold text-slate-700">
    Email
  </label>
  <div className="relative">
    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    <input
      id="auth-email"
      type="email"
      autoComplete="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="nama@email.com"
      required
      className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#0094F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0094F0]/20"
    />
  </div>
</div>

<div className="relative">
  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
  <input
    id="auth-password"
    type={showPassword ? 'text' : 'password'}
    autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder={authMode === 'register' ? 'Minimal 8 karakter' : '••••••••'}
    required
    minLength={authMode === 'register' ? 8 : undefined}
    className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 pl-10 pr-11 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#0094F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0094F0]/20"
  />
  <button
    type="button"
    onClick={() => setShowPassword((prev) => !prev)}
    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
    className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
  >
    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
  </button>
</div>

{authMode === 'login' && (
  <button
    type="button"
    onClick={() => handleNavigate('/forgot-password')}
    className="cursor-pointer text-xs font-semibold text-[#0094F0] hover:underline"
  >
    Lupa kata sandi?
  </button>
)}

const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setErrorMessage('');
  setStatusMessage('');

  const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
  const payload =
    authMode === 'login'
      ? { email: email.trim().toLowerCase(), password }
      : { name: name.trim(), email: email.trim().toLowerCase(), password };

  setIsLoading(true);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data: ApiAuthResponse = await response.json().catch(() => ({}));
  } catch {
    setErrorMessage('Tidak dapat terhubung ke server. Coba beberapa saat lagi.');
  } finally {
    setIsLoading(false);
  }
};

const messageText = Array.isArray(data.message)
  ? data.message.join(' ')
  : data.message;

if (!response.ok) {
  setErrorMessage(
    messageText ||
      (authMode === 'login'
        ? 'Login gagal. Periksa kembali email dan kata sandi.'
        : 'Pendaftaran gagal. Periksa kembali data Anda.')
  );
  return;
}

{errorMessage && (
  <div
    role="alert"
    className="mb-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
  >
    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
    <span>{errorMessage}</span>
  </div>
)}

{statusMessage && (
  <div
    role="status"
    className="mb-4 flex items-start gap-2.5 rounded-2xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs font-medium text-sky-800"
  >
    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0094F0]" />
    <span>{statusMessage}</span>
  </div>
)}

<button
  type="submit"
  disabled={isLoading}
  className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0064D2] text-sm font-bold text-white shadow-sm transition hover:bg-[#0052AD] disabled:cursor-not-allowed disabled:opacity-65"
>
  {isLoading ? (
    <>
      <Loader2 className="h-4 w-4 animate-spin" />
      <span>Memproses...</span>
    </>
  ) : (
    <span>{authMode === 'login' ? 'Masuk' : 'Buat Akun'}</span>
  )}
</button>

useEffect(() => {
  return () => {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }
  };
}, []);

const switchMode = (nextMode: 'login' | 'register') => {
  setErrorMessage('');
  setStatusMessage('');
  setAuthMode(nextMode);
};


className="h-11 w-full rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#0094F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0094F0]/20"

{/* Header Banner Gradasi Pastel + Ilustrasi */}
{/* Ilustrasi Traveler & Smartphone */}
{/* Lengkungan Putih Halus di Bawah Header */}
{/* Area Konten Card: Form Login & Register */}
{/* Tab Login / Register */}
{/* Form Email & Kata Sandi */}


<p className="mt-5 text-center text-xs font-medium text-slate-500">
  {authMode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}{' '}
  <button
    type="button"
    onClick={() => switchMode(authMode === 'login' ? 'register' : 'login')}
    className="cursor-pointer font-bold text-[#0094F0] hover:underline"
  >
    {authMode === 'login' ? 'Register sekarang' : 'Login di sini'}
  </button>
</p>

aria-label="Tutup jendela login"
aria-label="Ilustrasi perjalanan TravelGeh"
aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}

redirectTimerRef.current = setTimeout(() => {
  if (onClose) {
    onClose();
  } else {
    router.push('/');
  }
  router.refresh();
}, 650);