"use client";
import { useRouter } from "next/navigation";
import { Bus, Car, Sparkles, Smartphone } from "lucide-react";
export default function AppPromoBanner() {
  const router = useRouter();
return (
    <section className="my-4 w-full bg-gradient-to-r from-[#DCEEFF] via-[#E8F4FF] to-[#DCEEFF] py-6 sm:py-8">
