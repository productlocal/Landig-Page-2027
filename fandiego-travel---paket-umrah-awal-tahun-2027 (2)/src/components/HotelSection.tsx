import React from 'react';
import { Building2, Star, MapPin, Bus, Footprints, Wifi, Utensils, Sparkles } from 'lucide-react';

export const HotelSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-gray-200" id="hotel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5 text-amber-600" />
            Akomodasi &amp; Penginapan
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mb-4 tracking-tight">
            Pilihan Hotel untuk Menunjang Kenyamanan Ibadah
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Hotel pilihan terstandar bintang 4 dan 5 dengan fasilitas lengkap, menu masakan ramah lidah Indonesia, dan lokasi strategis menuju masjid suci.
          </p>
        </div>

        {/* 3 Hotel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: One Inn Hotel (Madinah) */}
          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-200 flex flex-col bg-white hover:shadow-xl transition-all duration-300 group">
            {/* Header Image */}
            <div className="h-56 bg-gradient-to-tr from-emerald-900 to-emerald-700 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-black/20 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center p-6 text-center text-white">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-2 border border-white/30">
                    <Building2 className="w-7 h-7 text-amber-300" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                    Madinah Al-Munawwarah
                  </span>
                  <h4 className="text-xl font-black text-white">One Inn Hotel</h4>
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-extrabold text-gray-900 shadow-sm">
                MADINAH
              </div>
              <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                Bintang 4
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-950">One Inn Hotel</h3>
                  <div className="flex text-amber-500 text-sm">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Akomodasi nyaman dan bersih di pusat kota Madinah dengan akses cepat dan mudah menuju pelataran Masjid Nabawi.
                </p>

                <div className="space-y-2.5 mb-6 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Footprints className="w-4 h-4 text-emerald-600" />
                    <span>Jarak dekat menuju Masjid Nabawi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-emerald-600" />
                    <span>Restoran prasmanan masakan Indonesia</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-emerald-600" />
                    <span>Akses WiFi gratis berkecepatan tinggi</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  Semua Paket Khidmat &amp; Berkah
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Saja Hotel / Le Meridien Towers (Mekkah Hemat) */}
          <div className="rounded-3xl overflow-hidden shadow-lg border border-amber-300 flex flex-col bg-white hover:shadow-xl transition-all duration-300 group relative">
            <div className="absolute top-0 right-0 bg-amber-500 text-gray-950 text-xs font-black px-4 py-1.5 rounded-bl-2xl z-20 shadow-md">
              PAKET HEMAT
            </div>

            {/* Header Image */}
            <div className="h-56 bg-gradient-to-tr from-amber-900 to-amber-700 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-black/20 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center p-6 text-center text-white">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-2 border border-white/30">
                    <Building2 className="w-7 h-7 text-amber-300" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-200">
                    Mekkah Al-Mukarramah
                  </span>
                  <h4 className="text-xl font-black text-white">Saja / Le Meridien</h4>
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-extrabold text-gray-900 shadow-sm">
                MEKKAH
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-950 leading-tight">
                    Saja Hotel <span className="text-gray-400 font-normal text-sm">atau</span> Le Meridien Towers
                  </h3>
                </div>

                <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-4 border border-blue-100">
                  <Bus className="w-3.5 h-3.5 text-blue-600" />
                  <span>Free Shuttle Bus 24 Jam ke Haram</span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Pilihan ekonomis dengan standar fasilitas internasional bintang 4/5. Dilengkapi shuttle bus khusus yang beroperasi 24 jam non-stop antar jemput jamaah ke Masjidil Haram.
                </p>

                <div className="space-y-2.5 mb-6 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Bus className="w-4 h-4 text-blue-600" />
                    <span>Titik antar jemput terminal shuttle resmi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-blue-600" />
                    <span>Makan 3x sehari fullboard</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>Kamar luas &amp; fasilitas ramah lansia</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  Tersedia di Paket Hemat Mulai 27,9 Jt
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Al Massa / Fajar Badea 2 (Mekkah Reguler) */}
          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-900 flex flex-col bg-white hover:shadow-xl transition-all duration-300 group relative">
            <div className="absolute top-0 right-0 bg-gray-950 text-white text-xs font-extrabold px-4 py-1.5 rounded-bl-2xl z-20 shadow-md">
              PAKET REGULER
            </div>

            {/* Header Image */}
            <div className="h-56 bg-gradient-to-tr from-slate-950 to-slate-800 relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-black/20 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center p-6 text-center text-white">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-2 border border-white/30">
                    <Building2 className="w-7 h-7 text-amber-400" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-300">
                    Mekkah Al-Mukarramah
                  </span>
                  <h4 className="text-xl font-black text-white">Al Massa / Fajar Badea 2</h4>
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-extrabold text-gray-900 shadow-sm">
                MEKKAH
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-950 leading-tight">
                    Al Massa <span className="text-gray-400 font-normal text-sm">atau</span> Fajar Badea 2
                  </h3>
                </div>

                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold mb-4 border border-emerald-100">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Dekat Masjidil Haram (Walking Distance)</span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Lokasi sangat strategis dekat pelataran Masjidil Haram. Jamaah dapat berjalan kaki secara leluasa kapan saja untuk shalat fardhu dan ibadah sunnah di hadapan Ka&apos;bah.
                </p>

                <div className="space-y-2.5 mb-6 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Footprints className="w-4 h-4 text-emerald-600" />
                    <span>Jalan kaki singkat langsung ke pelataran</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-emerald-600" />
                    <span>Menu makanan nusantara lezat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Kenyamanan maksimal untuk keluarga &amp; orang tua</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-full">
                  Tersedia di Paket Reguler
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
