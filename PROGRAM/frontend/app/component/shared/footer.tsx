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

const SOCIAL_LINKS = [
  { label: 'Facebook', badge: 'f', bg: 'bg-[#1877F2]', path: '/' },
  { label: 'Instagram', badge: 'IG', bg: 'bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600', path: '/' },
  { label: 'TikTok', badge: 'TT', bg: 'bg-black', path: '/' },
  { label: 'WhatsApp', badge: 'WA', bg: 'bg-[#25D366]', path: '/' },
];

const PRODUCT_LINKS = [
  { label: 'Tiket Bus', path: '/bus/search' },
  { label: 'Sewa Mobil', path: '/rental/search' },
  { label: 'Sewa Mobil Lepas Kunci', path: '/rental/search?serviceType=LEPAS_KUNCI' },
  { label: 'Sewa Mobil Dengan Sopir', path: '/rental/search?serviceType=DENGAN_SOPIR' },
  { label: 'Bus Lampung – Jakarta', path: '/bus/search?origin=Bandar+Lampung+(Rajabasa)&destination=Jakarta+(Kp.+Rambutan)' },
  { label: 'Bus Lampung – Palembang', path: '/bus/search?origin=Bandar+Lampung+(Rajabasa)&destination=Palembang+(Alang-Alang+Lebar)' },
  { label: 'Cek Status Pesanan', path: '/cek-pesanan' },
  { label: 'Promo & Voucher', path: '/promo' },
];

const OTHER_LINKS = [
  { label: 'Kebijakan Privasi', path: '/privasi' },
  { label: 'Syarat & Ketentuan', path: '/syarat-ketentuan' },
  { label: 'Daftarkan Armada Bus Anda', path: '/mitra' },
  { label: 'Daftarkan Unit Rental Anda', path: '/mitra' },
];

export default function Footer() {
  const router = useRouter();
  return (
    <footer className="bg-[#072959] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          
          {/* Kolom 1: Logo & Payment Partners */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => router.push('/')}
              aria-label="Beranda TravelGeh"
              className="flex cursor-pointer items-center text-left"
            >
              <TravelGehLogo variant="light" size="lg" />
            </button>

            <div className="mt-8">
              <h3 className="mb-3 text-sm font-bold text-white">Payment Partners</h3>
              <div className="grid max-w-xs grid-cols-4 gap-2">
                {PAYMENT_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex h-9 items-center justify-center rounded-md bg-white px-1.5 text-center shadow-sm"
                  >
                    <span className={`text-[10px] font-black leading-tight ${partner.color}`}>
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom 2: About & Follow Us */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">About TravelGeh</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-white/80">
              {ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => router.push(item.path)}
                    className="cursor-pointer text-left transition hover:text-white hover:underline"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-bold text-white">Follow us on</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-white/80">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <button
                    type="button"
                    onClick={() => router.push(social.path)}
                    className="flex cursor-pointer items-center gap-2.5 transition hover:text-white"
                  >
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold text-white ${social.bg}`}>
                      {social.badge}
                    </span>
                    <span className="hover:underline">{social.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Products */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Products</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-white/80">
              {PRODUCT_LINKS.map((product) => (
                <li key={product.label}>
                  <button
                    type="button"
                    onClick={() => router.push(product.path)}
                    className="cursor-pointer text-left transition hover:text-white hover:underline"
                  >
                    {product.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 4: Others */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Others</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-white/80">
              {OTHER_LINKS.map((other) => (
                <li key={other.label}>
                  <button
                    type="button"
                    onClick={() => router.push(other.path)}
                    className="cursor-pointer text-left transition hover:text-white hover:underline"
                  >
                    {other.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Strip Copyright */}
      <div className="border-t border-white/15 bg-[#051F44] py-5 text-center text-xs text-white/80">
        Copyright © 2026 TravelGeh. All rights reserved.
      </div>
    </footer>
  );
}