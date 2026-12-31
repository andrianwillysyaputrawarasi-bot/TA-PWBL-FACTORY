"use client";

export default function ServiceDescriptionSection() {
  return (

    <section className="w-full border-t border-slate-100 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:space-y-24">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="flex justify-center lg:col-span-5">
       <svg viewBox="0 0 360 320" className="h-auto w-full max-w-[320px] sm:max-w-[350px]" aria-label="Ilustrasi Kemudahan Pemesanan LampungTrans">
         <rect x="28" y="34" width="304" height="252" rx="48" fill="#EBF5FF" />
         <circle cx="84" cy="84" r="36" fill="#D6EBFF" />
         <circle cx="282" cy="236" r="42" fill="#D6EBFF" />
    
    <path d="M256 218 C258 175, 266 142, 276 112" stroke="#8D6E63" strokeWidth="9" strokeLinecap="round" fill="none" />
              <path d="M276 112 C250 96, 226 104, 214 118 C236 114, 256 114, 276 112 Z" fill="#4CAF50" />
              <path d="M276 112 C298 92, 322 98, 334 114 C314 112, 294 112, 276 112 Z" fill="#66BB6A" />
              <g transform="translate(154, 48) rotate(-8)">
                <rect x="0" y="0" width="54" height="72" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
                <rect x="8" y="10" width="38" height="8" rx="4" fill="#0064D2" />
              </g>

    <g transform="translate(52, 66)">
                <ellipse cx="64" cy="34" rx="34" ry="12" fill="#FDBA74" />
                <path d="M44 34 C44 16, 84 16, 84 34 Z" fill="#FB923C" />
                <circle cx="64" cy="46" r="17" fill="#FFEDD5" />
                <path d="M32 136 L40 74 C42 66, 86 66, 88 74 L96 136 Z" fill="#FDA4AF" />
              </g>
              <rect x="148" y="196" width="112" height="82" rx="16" fill="#0064D2" />

    <g transform="translate(152, 114)">
                <circle cx="52" cy="52" r="46" fill="#FACC15" stroke="#FFFFFF" strokeWidth="4" />
                <rect x="20" y="14" width="28" height="16" rx="6" fill="#1E293B" />
                <rect x="56" y="14" width="28" height="16" rx="6" fill="#1E293B" />
                <path d="M36 62 Q52 80 68 62 Z" fill="#EA580C" />
              </g>
            </svg>
          </div>

    <div className="lg:col-span-7">
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Pesan Tiket Bus & Sewa Mobil Jadi Gampang</h2>
            <div className="mt-6 space-y-5">
              <div><h3 className="text-sm font-extrabold text-slate-800 sm:text-base">Mudahnya Pesan Tiket Bus dan Rental Mobil.</h3></div>
              <div><h3 className="text-sm font-extrabold text-slate-800 sm:text-base">Banyak Pilihan Armada Terbaik.</h3></div>
              <div><h3 className="text-sm font-extrabold text-slate-800 sm:text-base">Banyak Pilihan Cara Pembayaran.</h3></div>
            </div>
          </div>
        </div>

    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Banjir Promo dan Benefit, Perjalanan Jadi Hemat!</h2>
            <div className="mt-6 space-y-5">
              <div><h3 className="text-sm font-extrabold text-slate-800 sm:text-base">Banyak Promo Spesial.</h3></div>
              <div><h3 className="text-sm font-extrabold text-slate-800 sm:text-base">Jaminan Kursi & Unit Pasti.</h3></div>
              <div><h3 className="text-sm font-extrabold text-slate-800 sm:text-base">24/7 Customer Care.</h3></div>
            </div>
          </div>

    <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <svg viewBox="0 0 360 320" className="h-auto w-full max-w-[320px] sm:max-w-[350px]" aria-label="Ilustrasi Promo dan Benefit LampungTrans">
              <rect x="28" y="34" width="304" height="252" rx="48" fill="#EBF5FF" />
              <g transform="translate(88, 52) rotate(-14)"><rect x="0" y="0" width="58" height="34" rx="8" fill="#EF4444" /></g>
              <g transform="translate(238, 198) rotate(12)"><rect x="0" y="0" width="54" height="32" rx="8" fill="#F43F5E" /></g>
    
    <g transform="translate(172, 58)"><path d="M24 84 L4 54" stroke="#FFEDD5" strokeWidth="12" strokeLinecap="round" /></g>
              <rect x="92" y="210" width="104" height="72" rx="16" fill="#0064D2" />
              <g transform="translate(88, 130)"><circle cx="52" cy="52" r="46" fill="#FACC15" stroke="#FFFFFF" strokeWidth="4" /></g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}