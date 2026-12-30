'use client';
import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Bus, Car, Sparkles, Ticket } from 'lucide-react';

interface PromoItem {
  id: string; badge: string; category: 'BUS' | 'CAR' | 'ALL';
  title: string; subtitle: string; discountMain: string;
  discountUnit: string; promoCode: string; gradient: string; targetUrl: string;
}
const PROMO_LIST: PromoItem[] = [
  { id: 'promo-1212', badge: 'GEBYAR AKHIR TAHUN', category: 'ALL', title: 'Promo Spesial LampungTrans', subtitle: 'Diskon hingga + instant cashback', 
    discountMain: '50', discountUnit: '%', promoCode: 'LAMPUNG50', 
    gradient: 'from-[#0047AB] via-[#0064D2] to-[#1E88E5]', targetUrl: '/bus/search' },

    { id: 'promo-bus-jkt', badge: 'PO DAMRI & PUSPA JAYA', category: 'BUS', title: 
        'Promo Bus Lampung – Jakarta', subtitle: 'Cashback hingga', discountMain: 'Rp 75', discountUnit: 'rb',
         promoCode: 'RAJABASA75', gradient: 'from-[#0B3B60] via-[#0F5288] to-[#2B7BB9]', 
         targetUrl: '/bus/search?origin=Bandar+Lampung+(Rajabasa)&destination=Jakarta+(Kp.+Rambutan)'
         },
 { id: 'promo-rental', badge: 'SEWA MOBIL LAMPUNG', category: 'CAR', title: 'Rental Lepas Kunci & Sopir', subtitle: 'Potongan langsung hingga', discountMain: 'Rp 150', discountUnit: 'rb', 
    promoCode: 'JALANLAMPUNG', gradient: 'from-[#103778] via-[#1B5299] to-[#3B82F6]', targetUrl: '/rental/search' 
        },   
 { id: 'promo-bakauheni', badge: 'LINTAS SUMATERA – JAWA', category: 'BUS', title: 'Hemat Tiket Eksekutif', subtitle: 'Diskon tiket berangkat dari Bakauheni', discountMain: 'Rp 50', discountUnit: 'rb', 
    promoCode: 'BAKAU50', gradient: 'from-[#0F294A] via-[#1D4E89] to-[#00A8E8]', targetUrl: '/bus/search' 
        },   
{ id: 'promo-weekend', badge: 'WEEKEND DEALS', category: 'CAR', title: 'Sewa Mobil Akhir Pekan', subtitle: 'Gratis 12 jam untuk sewa 2 hari', discountMain: '25', discountUnit: '%', promoCode: 'WEEKENDLMP', gradient: 'from-[#064E3B] via-[#047857] to-[#10B981]', targetUrl: '/rental/search' },
];

export default function PromoCarousel() {
  const router = useRouter();
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const checkScrollButtons = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  useEffect(() => {
    checkScrollButtons();
    window.addEventListener('resize', checkScrollButtons);
    return () => window.removeEventListener('resize', checkScrollButtons);
  }, []);

  const handleSlide = (direction: 'left' | 'right') => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'left' ? -380 : 380, behavior: 'smooth' });
  };

return (
    <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900 sm:text-2xl"><span>Promo spesial di LampungTrans</span><span className="text-2xl">🎉</span></h2>
        <button type="button" onClick={() => router.push('/promo')} className="cursor-pointer text-xs font-bold text-[#0064D2] hover:underline sm:text-sm">Lihat Semua Promo</button>
      </div>
      <div className="relative">
        {canScrollLeft && (<button type="button" onClick={() => handleSlide('left')} aria-label="Geser promo ke kiri" className="absolute -left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-lg transition hover:scale-105 hover:text-[#0064D2] sm:-left-4"><ArrowLeft className="h-4 w-4" /></button>)}
    <div ref={sliderRef} onScroll={checkScrollButtons} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PROMO_LIST.map((promo) => (
            <div key={promo.id} onClick={() => router.push(promo.targetUrl)} className={`group relative flex h-44 w-[85%] shrink-0 cursor-pointer snap-start flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-r ${promo.gradient} p-5 text-white shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[360px]`}>
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/10 blur-md transition-transform duration-500 group-hover:scale-125" />
              <div className="pointer-events-none absolute bottom-3 right-4 opacity-20 transition-transform duration-300 group-hover:scale-110">
                {promo.category === 'BUS' ? <Bus className="h-20 w-20" /> : promo.category === 'CAR' ? <Car className="h-20 w-20" /> : <Sparkles className="h-20 w-20" />}
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-extrabold tracking-wide text-[#0064D2] shadow-sm"><Ticket className="h-3 w-3" /> {promo.badge}</span>
                <span className="rounded bg-black/25 px-2 py-0.5 text-[10px] font-semibold text-white/90">Kode: {promo.promoCode}</span>
              </div>
    <div className="relative z-10 mt-2">
                <h3 className="text-base font-extrabold leading-tight sm:text-lg">{promo.title}</h3>
                <p className="mt-0.5 text-xs text-white/85">{promo.subtitle}</p>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="text-3xl font-black tracking-tight sm:text-4xl">{promo.discountMain}</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-xs font-extrabold text-slate-950">{promo.discountUnit}</span>
                </div>
              </div>
              <div className="relative z-10 flex items-center justify-between text-[10px] text-white/75">
                <span>*S&K berlaku</span>
                <span className="font-bold text-white group-hover:underline">Pakai Promo →</span>
              </div>
            </div>
          ))}
        </div>
        {canScrollRight && (<button type="button" onClick={() => handleSlide('right')} aria-label="Geser promo ke kanan" className="absolute -right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-lg transition hover:scale-105 hover:text-[#0064D2] sm:-right-4"><ArrowRight className="h-4 w-4" /></button>)}
      </div>
    </section>
  );
}
// Navigasi geser horizontal untuk daftar promo