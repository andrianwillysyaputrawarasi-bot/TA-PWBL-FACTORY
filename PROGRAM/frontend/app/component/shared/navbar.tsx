'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, usePathname } from 'next/navigation';
import {
  Search,
  Tag,
  ChevronDown,
  User,
  LogOut,
  Loader2,
  Menu,
  X,
  Ticket,
} from 'lucide-react';
import LoginCard, { type AuthUser } from '../auth/LoginCard';
import TravelGehLogo from '../TravelGehLogo';

const RENTAL_KEYWORDS = [
  'mobil',
  'sewa',
  'rental',
  'lepas kunci',
  'avanza',
  'innova',
  'brio',
  'sigra',
  'calya',
  'agya',
  'xpander',
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);

  const [searchQuery, setSearchQuery] = useState('');

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!res.ok) {
          if (isMounted) setUser(null);
          return;
        }
        const data = (await res.json()) as { user?: AuthUser | null };
        if (isMounted) {
          setUser(data.user ?? null);
        }
      } catch {
        if (isMounted) setUser(null);
      }
    };

    checkSession();
    return () => {
      isMounted = false;
    };
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!authModalMode) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAuthModalMode(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [authModalMode]);

  const navigateTo = (path: string) => {
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    router.push(path);
  };

  const openAuthModal = (mode: 'login' | 'register') => {
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    setAuthModalMode(mode);
  };

  const closeAuthModal = () => {
    setAuthModalMode(null);
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      navigateTo('/bus/search');
      return;
    }

    const lower = trimmed.toLowerCase();
    const isRentalQuery = RENTAL_KEYWORDS.some((keyword) => lower.includes(keyword));
    const params = new URLSearchParams({ q: trimmed });
    navigateTo(
      isRentalQuery ? `/rental/search?${params.toString()}` : `/bus/search?${params.toString()}`
    );
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        setUser(null);
        setIsUserMenuOpen(false);
        setIsMobileMenuOpen(false);
        router.push('/');
        router.refresh();
      }
    } catch {
      // Abaikan gangguan jaringan sementara agar state loading tetap pulih
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      <header className="relative z-40 w-full text-white">
        {/* Top Utility Bar */}
        <div className="border-b border-white/15 bg-black/20 backdrop-blur-[2px]">
          <div className="mx-auto flex max-w-7xl items-center justify-end gap-5 px-4 py-1.5 text-xs font-medium text-white/90 sm:px-6">
            <button
              type="button"
              onClick={() => navigateTo('/promo')}
              className="flex cursor-pointer items-center gap-1.5 transition hover:text-white"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-pink-500 text-white">
                <Tag className="h-2.5 w-2.5" />
              </span>
              <span>Promo</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('/cek-pesanan')}
              className="cursor-pointer transition hover:text-white"
            >
              Cek Pesanan
            </button>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          {/* Kiri: Brand Logo, Quick Search, & Menu */}
          <div className="flex flex-1 items-center gap-4 lg:gap-6">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              aria-label="Beranda TravelGeh"
              className="flex shrink-0 cursor-pointer items-center text-left"
            >
              <TravelGehLogo variant="light" size="md" />
            </button>

            {/* Search Pill Desktop */}
            <form
              onSubmit={handleSearch}
              className="hidden w-full max-w-xs items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm md:flex"
            >
              <button
                type="submit"
                aria-label="Cari rute bus atau mobil"
                className="cursor-pointer text-slate-400 transition hover:text-[#0064D2]"
              >
                <Search className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari rute bus atau mobil..."
                className="w-full bg-transparent text-xs font-medium text-slate-700 placeholder-slate-400 focus:outline-none"
              />
            </form>

            {/* Menu Navigasi Desktop */}
            <nav className="hidden items-center gap-6 text-sm font-semibold text-white/95 xl:flex">
              <button
                type="button"
                onClick={() => navigateTo('/bus/search')}
                className="cursor-pointer transition hover:text-yellow-300"
              >
                Tiket Bus
              </button>
              <button
                type="button"
                onClick={() => navigateTo('/rental/search')}
                className="cursor-pointer transition hover:text-yellow-300"
              >
                Sewa Mobil
              </button>
            </nav>
          </div>

          {/* Kanan: Login & Register (atau Profil Akun saat sudah login) */}
          <div className="flex items-center gap-2.5">
            {user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen((prev) => !prev)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#0064D2] shadow-sm transition hover:bg-slate-100 sm:text-sm"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0064D2]/10 text-[#0064D2]">
                    <User className="h-3.5 w-3.5" />
                  </span>
                  <span className="max-w-[110px] truncate sm:max-w-[150px]">{user.name}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      isUserMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-xl">
                    <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
                      <p className="truncate text-sm font-bold text-slate-900">{user.name}</p>
                      <p className="truncate text-xs text-slate-500">{user.email}</p>
                      <span className="mt-1.5 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#0064D2]">
                        {user.role === 'ADMIN' ? 'Admin' : 'Member'}
                      </span>
                    </div>

                    <div className="py-1.5">
                      <button
                        type="button"
                        onClick={() => navigateTo('/cek-pesanan')}
                        className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0064D2]"
                      >
                        <Ticket className="h-4 w-4 text-slate-400" />
                        <span>Pesanan Saya</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isLoggingOut ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <LogOut className="h-4 w-4" />
                        )}
                        <span>{isLoggingOut ? 'Keluar...' : 'Keluar'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden items-center gap-2.5 sm:flex">
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="cursor-pointer rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#0064D2] shadow-sm transition hover:bg-slate-100 sm:text-sm"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="cursor-pointer rounded-lg bg-[#0064D2] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0052ad] sm:text-sm"
                >
                  Register
                </button>
              </div>
            )}

            {/* Tombol Hamburger Mobile / Tablet */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-white/25 xl:hidden"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Panel Menu Mobile / Tablet */}
        {isMobileMenuOpen && (
          <div className="border-t border-white/15 bg-[#0A1F3C]/95 px-4 pb-5 pt-4 backdrop-blur-md xl:hidden">
            <form
              onSubmit={handleSearch}
              className="mb-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 md:hidden"
            >
              <button
                type="submit"
                aria-label="Cari"
                className="cursor-pointer text-slate-400 hover:text-[#0064D2]"
              >
                <Search className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari rute bus atau mobil..."
                className="w-full bg-transparent text-xs font-medium text-slate-700 placeholder-slate-400 focus:outline-none"
              />
            </form>

            <div className="flex flex-col gap-1 text-sm font-semibold">
              <button
                type="button"
                onClick={() => navigateTo('/bus/search')}
                className="cursor-pointer rounded-lg px-3 py-2 text-left text-white/95 hover:bg-white/10"
              >
                Tiket Bus
              </button>
              <button
                type="button"
                onClick={() => navigateTo('/rental/search')}
                className="cursor-pointer rounded-lg px-3 py-2 text-left text-white/95 hover:bg-white/10"
              >
                Sewa Mobil
              </button>
            </div>

            {!user && (
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="cursor-pointer rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#0064D2]"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="cursor-pointer rounded-lg bg-[#0064D2] px-4 py-2 text-xs font-bold text-white"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Pop-up Modal Login / Register langsung di atas beranda */}
      {authModalMode &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              authModalMode === 'login'
                ? 'Masuk ke akun TravelGeh'
                : 'Daftar akun TravelGeh'
            }
            onClick={closeAuthModal}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 px-4 py-6 backdrop-blur-[3px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="my-auto w-full max-w-[460px]"
            >
              <LoginCard
                key={authModalMode}
                initialMode={authModalMode}
                onClose={closeAuthModal}
                onAuthSuccess={(loggedInUser) => setUser(loggedInUser)}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}