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