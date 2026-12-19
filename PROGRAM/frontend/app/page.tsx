"use client";

import { useRouter } from "next/navigation";
import HeroSearchSection from "./component/home/HeroSearchSection";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Konten Beranda */}
    </main>
  );
}

{/* 1. Navbar & Hero Pencarian Bus / Sewa Mobil */}
<HeroSearchSection />

// Trigger LoginCard dijalankan dari tombol Login/Register di dalam Navbar yang dimuat pada HeroSearchSection
onAuthSuccess={(loggedInUser) => setUser(loggedInUser)}

const handleSelectCar = (car: (typeof POPULAR_CARS)[number]) => {
  const params = new URLSearchParams({
    serviceType: "LEPAS_KUNCI",
    pickupLocation: car.pickup,
    startDate: "2026-12-18",
    endDate: "2026-12-20",
  });
  router.push(`/rental/search?${params.toString()}`);
};

<section className="mx-auto max-w-6xl px-4 pb-16 pt-2 sm:px-6">
  {/* Konten Utama */}
</section>

useEffect(() => {
  setAuthMode(initialMode);
}, [initialMode]);

} catch {
  // Abaikan gangguan jaringan sementara agar state loading tetap pulih
} finally {
  setIsLoggingOut(false);
}

