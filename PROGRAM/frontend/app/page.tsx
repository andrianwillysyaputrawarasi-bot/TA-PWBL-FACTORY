"use client";

"use client";

import { useRouter } from "next/navigation";
import { Car, MapPin, ArrowRight } from "lucide-react";
import HeroSearchSection from "./component/home/HeroSearchSection";
import PromoCarousel from "./component/home/PromoCarousel";
import BusPromoSection from "./component/home/BusPromoSection";
import AppPromoBanner from "./component/home/AppPromoBanner";
import CarRentalPromoSection from "./component/home/CarRentalPromoSection";
import ServiceDescriptionSection from "./component/home/ServiceDescriptionSection";
import Footer from "./component/shared/footer";


const POPULAR_CARS = [
  {
    id: "avanza-veloz",
    name: "Toyota Avanza Veloz",
    transmission: "Matic",
    seats: "7 Kursi",
    priceSelfDrive: "Rp 350.000",
    priceWithDriver: "Rp 500.000",
    pickup: "Bandara Radin Inten II (Branti)",
  },
  {
    id: "innova-zenix",
    name: "Toyota Kijang Innova Zenix",
    transmission: "Matic",
    seats: "7 Kursi",
    priceSelfDrive: "Rp 550.000",
    priceWithDriver: "Rp 700.000",
    pickup: "Area Kota Bandar Lampung",
  },
  {
    id: "honda-brio",
    name: "Honda Brio RS",
    transmission: "Matic",
    seats: "5 Kursi",
    priceSelfDrive: "Rp 275.000",
    priceWithDriver: "Rp 425.000",
    pickup: "Stasiun Tanjungkarang",
  },
];

export default function HomePage() {
  const router = useRouter();

  const handleSelectCar = (car: (typeof POPULAR_CARS)[number]) => {
    const params = new URLSearchParams({
      serviceType: "LEPAS_KUNCI",
      pickupLocation: car.pickup,
      startDate: "2026-12-18",
      endDate: "2026-12-20",
    });
    router.push(`/rental/search?${params.toString()}`);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* 1. Navbar & Hero Pencarian Bus / Sewa Mobil */}
      <HeroSearchSection />

      {/* 2. Section Promo Spesial dengan Animasi Geser */}
      <PromoCarousel />

      {/* 3. Section Jalan-jalan Hemat Naik Bus (Filter Kelas & Harga Coret) */}
      <BusPromoSection />

      {/* 4. Gap Banner Promo Aplikasi & QR Code */}
      <AppPromoBanner />

      {/* 5. Section Sewa Mobil Terhemat di Destinasi Terbaik (Filter Area Lampung) */}
      <CarRentalPromoSection />

      {/* 6. Section Armada Sewa Mobil Terlaris */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-2 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              <Car className="h-3.5 w-3.5" /> Rental Mobil Lampung
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Armada Sewa Mobil Terlaris
            </h2>
          </div>

          <button
            type="button"
            onClick={() => router.push("/rental/search")}
            className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#0064D2] hover:underline"
          >
            Lihat Semua Unit <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {POPULAR_CARS.map((car) => (
            <div
              key={car.id}
              onClick={() => handleSelectCar(car)}
              className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0064D2]"
            >
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="rounded bg-slate-100 px-2.5 py-1 font-bold text-slate-700">
                  {car.transmission} • {car.seats}
                </span>
                <span className="font-semibold text-emerald-600">Tersedia</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                {car.name}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" /> {car.pickup}
              </p>
              <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Lepas Kunci / hari</span>
                  <span className="font-extrabold text-slate-900">
                    {car.priceSelfDrive}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Dengan Sopir / hari</span>
                  <span className="font-bold text-[#0064D2]">
                    {car.priceWithDriver}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="mt-4 w-full cursor-pointer rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-slate-800 group-hover:bg-[#0064D2] group-hover:text-white"
              >
                Cek Ketersediaan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Section Deskripsi Layanan & Keunggulan (Zig-Zag dengan Ilustrasi) */}
      <ServiceDescriptionSection />

      {/* 8. Footer */}
      <Footer />
    </main>
  );
}