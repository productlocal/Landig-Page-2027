import React, { useState } from 'react';
import { IMAGES } from '../assets/images';
import { MapPin, Sparkles, Heart, Compass, Check, Calendar, Sun, Moon } from 'lucide-react';

export const HolyPlacesGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'both' | 'nabawi' | 'haram'>('both');

  return (
    <section className="py-20 bg-gray-950 text-white relative overflow-hidden" id="tanah-suci">
      {/* Subtle Islamic Dark Pattern */}
      <div className="absolute inset-0 bg-islamic-dark opacity-30 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Destinasi Ibadah Utama
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Keagungan Dua Tanah Suci: <br className="hidden sm:block" />
            <span className="text-amber-400">Masjidil Haram &amp; Masjid Nabawi</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            Rasakan kedamaian spiritual beribadah langsung di dua tempat paling dicintai oleh Allah SWT dan Rasul-Nya bersama bimbingan muthawif berpengalaman Fandiego Travel.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-gray-900 border border-gray-800 shadow-inner">
            <button
              onClick={() => setActiveTab('both')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'both'
                  ? 'bg-amber-500 text-gray-950 shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Semua Foto
            </button>
            <button
              onClick={() => setActiveTab('nabawi')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'nabawi'
                  ? 'bg-amber-500 text-gray-950 shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Masjid Nabawi (Madinah)
            </button>
            <button
              onClick={() => setActiveTab('haram')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'haram'
                  ? 'bg-amber-500 text-gray-950 shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Masjidil Haram (Mekkah)
            </button>
          </div>
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* CARD 1: MASJID NABAWI */}
          {(activeTab === 'both' || activeTab === 'nabawi') && (
            <div className="bg-gray-900/90 rounded-3xl overflow-hidden border border-gray-800 shadow-2xl flex flex-col group transition-all duration-300 hover:border-amber-500/40">
              {/* Photo Area */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-950">
                <img
                  src={IMAGES.masjidNabawi}
                  alt="Keindahan Masjid Nabawi di Madinah Al-Munawwarah"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent"></div>

                {/* Location Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Madinah Al-Munawwarah
                  </span>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">
                    Kota Cahaya Nabi SAW
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                    Masjid An-Nabawi &amp; Raudhah Syarifah
                  </h3>
                </div>
              </div>

              {/* Information Body */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                    Menghirup ketenangan di kota Rasulullah SAW. Mengunjungi kubah hijau (Green Dome), makam Baginda Nabi Muhammad SAW, serta berdoa di <strong className="text-amber-300 font-semibold">Raudhah (Taman Surga)</strong> dengan pendampingan tasreh resmi.
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>Bimbingan ziarah Raudhah &amp; Makam Rasulullah SAW</span>
                    </div>
                    <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>Ziarah Kota Madinah: Masjid Quba, Jabal Uhud, Kebun Kurma</span>
                    </div>
                    <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>Hotel dekat pelataran masjid untuk kemudahan shalat berjamaah</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800 flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                    <Sparkles className="w-4 h-4" /> 1.000x Lipat Pahala Shalat
                  </span>
                  <span>Program 9 &amp; 11 Hari</span>
                </div>
              </div>
            </div>
          )}

          {/* CARD 2: MASJIDIL HARAM */}
          {(activeTab === 'both' || activeTab === 'haram') && (
            <div className="bg-gray-900/90 rounded-3xl overflow-hidden border border-gray-800 shadow-2xl flex flex-col group transition-all duration-300 hover:border-amber-500/40">
              {/* Photo Area */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-950">
                <img
                  src={IMAGES.masjidilHaram}
                  alt="Keagungan Ka'bah di Masjidil Haram Mekkah"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent"></div>

                {/* Location Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-950/80 backdrop-blur-md text-amber-300 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Mekkah Al-Mukarramah
                  </span>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">
                    Pusat Kiblat Umat Muslim
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                    Masjidil Haram &amp; Ka&apos;bah Al-Musyarrafah
                  </h3>
                </div>
              </div>

              {/* Information Body */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                    Melaksanakan rukun ibadah umrah: Ihram, Thawaf mengelilingi Ka&apos;bah, Sa&apos;i antara bukit Shafa dan Marwah, serta Tahallul dalam bimbingan intensif muthawif yang bersertifikasi.
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>Bimbingan manasik teori &amp; praktek langsung di Tanah Suci</span>
                    </div>
                    <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>City Tour Mekkah: Jabal Tsur, Jabal Nur (Gua Hira), Arafah, Mina</span>
                    </div>
                    <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>Free Tour Thaif: Menyusuri jejak dakwah Rasulullah SAW</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800 flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                    <Sparkles className="w-4 h-4" /> 100.000x Lipat Pahala Shalat
                  </span>
                  <span>Tersedia Opsi Free Fast Train</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Spiritual Quote Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-gray-900 via-gray-900 to-gray-800 border border-amber-500/30 text-center max-w-4xl mx-auto shadow-xl">
          <p className="font-arabic text-2xl sm:text-3xl text-amber-400 mb-3 leading-relaxed">
            وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا
          </p>
          <p className="text-gray-300 text-sm sm:text-base italic mb-2">
            &ldquo;Dan (di antara) kewajiban manusia terhadap Allah adalah melaksanakan ibadah haji/umrah ke Baitullah, yaitu bagi orang-orang yang mampu mengadakan perjalanan ke sana.&rdquo;
          </p>
          <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">
            (QS. Ali &lsquo;Imran: 97)
          </span>
        </div>
      </div>
    </section>
  );
};
