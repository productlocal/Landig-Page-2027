import React from 'react';
import { IMAGES } from '../assets/images';
import { Sparkles, Calendar, Plane, ShieldCheck, ArrowDown, Star, CheckCircle2 } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-white pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden border-b border-gray-100" id="hero">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-islamic-pattern z-0 opacity-80 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top pill badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 font-semibold text-xs sm:text-sm mb-6 shadow-xs">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>Paket Umrah 1448 H • Umrah Khidmat &amp; Umrah Berkah</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-950 tracking-tight mb-5 leading-[1.15] max-w-4xl mx-auto">
          AWAL TAHUN, SAATNYA <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 bg-clip-text text-transparent">
            WUJUDKAN NIAT KE BAITULLAH
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-600 font-medium max-w-3xl mx-auto mb-6">
          Paket Umrah 1448 Hijriyah untuk keberangkatan <strong className="text-gray-900 font-bold">Januari – Februari 2027</strong> bersama Fandiego Tours &amp; Travel.
        </p>

        {/* Price Tag Highlight */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-gradient-to-br from-amber-50 to-white border-2 border-amber-400 rounded-2xl px-6 sm:px-8 py-3.5 mb-6 shadow-lg shadow-amber-500/10">
          <div className="text-left">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-amber-800 block">
              Pilihan Paket Terbaik
            </span>
            <span className="text-gray-500 text-xs">Mulai dari</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-gray-950">
              Rp27,9
            </span>
            <span className="text-xl sm:text-2xl font-bold text-amber-600">Jutaan</span>
          </div>
          <div className="h-6 w-px bg-amber-200 hidden sm:block"></div>
          <div className="text-xs text-left text-gray-600 max-w-xs">
            <span className="font-semibold text-gray-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> All-in Fasilitas Lengkap
            </span>
            <span>Saudia • Etihad • Qatar Airways</span>
          </div>
        </div>

        {/* Problem hook quote */}
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto italic mb-10">
          &ldquo;Sudah lama ingin umrah, tetapi masih terkendala pilihan jadwal, maskapai, fasilitas, dan budget?&rdquo;
        </p>

        {/* Hero Photo: Masjidil Haram & Ka'bah with badges */}
        <div className="mt-4 max-w-5xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-200/70 group">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] md:h-[480px] w-full overflow-hidden bg-gray-900">
            <img
              src={IMAGES.masjidilHaram}
              alt="Masjidil Haram dan Ka'bah di Mekkah Al-Mukarramah"
              className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent"></div>

            {/* Top Left Badge */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2">
              <span className="bg-gray-950/80 backdrop-blur-md text-amber-400 border border-amber-400/30 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                Masjidil Haram, Mekkah
              </span>
            </div>

            {/* Bottom Caption and Highlights */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white">
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                  Perjalanan Suci Menuju Baitullah
                </p>
                <h2 className="text-lg sm:text-2xl font-bold drop-shadow-md">
                  Ibadah Khusyuk di Hadapan Ka&apos;bah Suci
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-white/95 backdrop-blur-sm text-gray-900 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold shadow-lg flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  Keberangkatan Jan &amp; Feb 2027
                </span>
                <span className="bg-amber-500 text-gray-950 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-lg flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5" />
                  Pilihan 3 Maskapai Bintang 5
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Trust Indicators below Hero */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto text-left">
          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 font-bold">
              ✓
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Hotel Dekat Haram</p>
              <p className="text-[11px] text-gray-500">Mekkah &amp; Madinah</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 font-bold">
              ✓
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Free Kereta Cepat</p>
              <p className="text-[11px] text-gray-500">Haramain Express</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 font-bold">
              ✓
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Free Tour Thaif</p>
              <p className="text-[11px] text-gray-500">Ziarah Bersejarah</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 font-bold">
              ✓
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Free Air Zam-zam</p>
              <p className="text-[11px] text-gray-500">5 Liter Resmi</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
