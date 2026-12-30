"use client";
import { useRouter } from "next/navigation";
import { Bus, Car, Sparkles, Smartphone } from "lucide-react";
export default function AppPromoBanner() {
  const router = useRouter();
return (
    <section className="my-4 w-full bg-gradient-to-r from-[#DCEEFF] via-[#E8F4FF] to-[#DCEEFF] py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex flex-col items-center justify-between gap-6 rounded-2xl border border-sky-200/90 bg-gradient-to-r from-white via-[#F5FAFF] to-[#D9EEFF] px-5 py-5 shadow-sm md:flex-row md:px-8 md:py-5">
