import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemAgitate } from './components/ProblemAgitate';
import { HolyPlacesGallery } from './components/HolyPlacesGallery';
import { PackageSection } from './components/PackageSection';
import { ScheduleSection } from './components/ScheduleSection';
import { HotelSection } from './components/HotelSection';
import { ExclusionsSection } from './components/ExclusionsSection';
import { TrustSection } from './components/TrustSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col antialiased selection:bg-amber-500 selection:text-white">
      {/* Header with Logo Branding & Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Section 1: Hero with Masjidil Haram Photo & Branding */}
        <HeroSection />

        {/* Section 2 & 3: Problem Awareness & Agitation */}
        <ProblemAgitate />

        {/* Dedicated Section: Foto & Keagungan Masjid Nabawi & Masjidil Haram */}
        <HolyPlacesGallery />

        {/* Section 4, 5, 9, 10: Solusi Paket & Fasilitas All-In & Free Benefits */}
        <PackageSection />

        {/* Section 6, 7, 8: Tabel Jadwal & Harga (Saudia, Etihad, Qatar) */}
        <ScheduleSection />

        {/* Section 11: Pilihan Hotel (Madinah & Mekkah) */}
        <HotelSection />

        {/* Section 12: Biaya yang Belum Termasuk */}
        <ExclusionsSection />

        {/* Section 13: Legalitas PT Wisata Hati Universal & Trust Section */}
        <TrustSection />

        {/* Section 14 & 15: Final PAS & WhatsApp CTA Button */}
        <CtaSection />
      </main>

      {/* Section 16: Footer */}
      <Footer />

      {/* Floating WhatsApp Action Widget */}
      <FloatingWhatsApp />
    </div>
  );
}
