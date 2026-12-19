'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  X,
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

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = (path: string) => {
    onClose?.();
    router.push(path);
  };

  const switchMode = (nextMode: 'login' | 'register') => {
    setErrorMessage('');
    setStatusMessage('');
    setAuthMode(nextMode);
  };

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

      setStatusMessage(
        authMode === 'login'
          ? `Selamat datang kembali, ${data.user?.name ?? 'Pelanggan'}!`
          : `Akun berhasil dibuat. Halo, ${data.user?.name ?? 'Pelanggan'}!`
      );

      if (data.user && onAuthSuccess) {
        onAuthSuccess(data.user);
      }

      redirectTimerRef.current = setTimeout(() => {
        if (onClose) {
          onClose();
        } else {
          router.push('/');
        }
        router.refresh();
      }, 650);
    } catch {
      setErrorMessage('Tidak dapat terhubung ke server. Coba beberapa saat lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]">
      {/* Tombol Tutup Pop-up (Muncul saat dipakai sebagai modal) */}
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

      {/* Header Banner Gradasi Pastel + Ilustrasi */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#DCF7EC] via-[#DFF2FF] to-[#CBE7FF] px-7 pb-9 pt-7 sm:px-8">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="max-w-[245px]">
            <TravelGehLogo size="sm" className="mb-2.5" />
            <h1 className="text-[22px] font-extrabold leading-[1.22] tracking-tight text-slate-900 sm:text-2xl">
              {authMode === 'login'
                ? 'Masuk ke akun TravelGeh'
                : 'Buat akun TravelGeh baru'}
            </h1>
          </div>

          {/* Ilustrasi Traveler & Smartphone */}
          <svg
            viewBox="0 0 150 110"
            className="h-[92px] w-[124px] shrink-0 sm:h-[100px] sm:w-[136px]"
            aria-label="Ilustrasi perjalanan TravelGeh"
          >
            {/* Pegunungan Latar */}
            <path d="M8 94 L40 42 L68 94 Z" fill="#B6E1FB" />
            <path d="M36 94 L66 50 L96 94 Z" fill="#9ED6F7" />
            {/* Awan */}
            <rect x="18" y="28" width="28" height="9" rx="4.5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="30" cy="27" r="6" fill="#FFFFFF" opacity="0.9" />
            {/* Daun Kiri Bawah */}
            <path d="M24 94 C24 76, 26 66, 28 58" stroke="#60A5FA" strokeWidth="2.5" fill="none" />
            <ellipse cx="20" cy="70" rx="5" ry="2.5" transform="rotate(-30 20 70)" fill="#93C5FD" />
            <ellipse cx="32" cy="74" rx="5" ry="2.5" transform="rotate(28 32 74)" fill="#93C5FD" />
            <ellipse cx="21" cy="82" rx="5" ry="2.5" transform="rotate(-28 21 82)" fill="#93C5FD" />

            {/* Smartphone Biru */}
            <rect x="86" y="8" width="46" height="84" rx="9" fill="#0064D2" />
            <rect x="91" y="15" width="36" height="66" rx="5" fill="#F8FAFC" />
            {/* Detail Layar HP */}
            <rect x="96" y="23" width="26" height="22" rx="3" fill="#E2E8F0" />
            <rect x="96" y="50" width="20" height="4" rx="2" fill="#CBD5E1" />
            <rect x="96" y="58" width="14" height="4" rx="2" fill="#94A3B8" />
            <rect x="112" y="10" width="10" height="2.5" rx="1.25" fill="#60A5FA" />

            {/* Karakter Traveler Melangkah Keluar dari HP */}
            <g transform="translate(36, 18)">
              <rect x="18" y="28" width="11" height="17" rx="4" transform="rotate(14 18 28)" fill="#FACC15" />
              <path
                d="M36 47 L22 61 L26 67 L40 54 L47 72 L55 70 L45 45 Z"
                fill="#1D4ED8"
              />
              <rect x="15" y="61" width="11" height="7" rx="3.5" transform="rotate(24 15 61)" fill="#F97316" />
              <rect x="46" y="69" width="13" height="6.5" rx="3.2" transform="rotate(-12 46 69)" fill="#F97316" />
              <path
                d="M28 29 C32 24, 42 25, 45 31 L48 47 L32 48 Z"
                fill="#4ADE80"
              />
              <path d="M40 31 L50 24" stroke="#FDBA74" strokeWidth="4.5" strokeLinecap="round" />
              <rect x="49" y="16" width="6" height="9" rx="1.5" fill="#EC4899" />
              <circle cx="38" cy="18" r="7.5" fill="#FED7AA" />
              <path d="M29 15 C31 8, 45 8, 47 15 Z" fill="#EA580C" />
              <rect x="27" y="14" width="21" height="3" rx="1.5" fill="#C2410C" />
              <circle cx="48" cy="11" r="2.2" fill="#FB7185" />
            </g>
          </svg>
        </div>

        {/* Lengkungan Putih Halus di Bawah Header */}
        <svg
          viewBox="0 0 460 28"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-7 w-full"
          aria-hidden="true"
        >
          <path d="M0,18 Q230,-4 460,18 L460,28 L0,28 Z" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Area Konten Card: Form Login & Register */}
      <div className="px-7 pb-8 pt-2 sm:px-8">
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

        {/* Tab Login / Register */}
        <div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-slate-100 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`cursor-pointer rounded-full py-2 transition ${
              authMode === 'login'
                ? 'bg-white text-[#0064D2] shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={`cursor-pointer rounded-full py-2 transition ${
              authMode === 'register'
                ? 'bg-white text-[#0064D2] shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form Email & Kata Sandi */}
        <form onSubmit={handleSubmit} className="space-y-4">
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

          <div className="grid gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="auth-password" className="text-xs font-bold text-slate-700">
                Kata Sandi
              </label>
              {authMode === 'login' && (
                <button
                  type="button"
                  onClick={() => handleNavigate('/forgot-password')}
                  className="cursor-pointer text-xs font-semibold text-[#0094F0] hover:underline"
                >
                  Lupa kata sandi?
                </button>
              )}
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
          </div>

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
        </form>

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
      </div>
    </div>
  );
}