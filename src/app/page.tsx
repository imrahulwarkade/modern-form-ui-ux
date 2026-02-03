"use client";

import Header from "@/lib/layouts/Header";
import HeroSection from "@/features/landing/components/HeroSection";

export default function LandingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#FDFCFB]">
        <HeroSection />
      </main>
    </>
  );
}
