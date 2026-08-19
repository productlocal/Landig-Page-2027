import React from 'react';
import { INCLUSIONS, FREE_BENEFITS } from '../data/umrahData';
import {
  CheckCircle2,
  Train,
  Compass,
  Droplets,
  ShieldCheck,
  Sparkles,
  Plane,
  Award,
  Users,
  Zap,
} from 'lucide-react';

export const PackageSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Train':
        return <Train className="w-8 h-8 text-amber-600" />;
      case 'Compass':
        return <Compass className="w-8 h-8 text-amber-600" />;
      case 'Droplets':
        return <Droplets className="w-8 h-8 text-amber-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-amber-600" />;
      default:
        return <Sparkles className="w-8 h-8 text-amber-600" />;
    }
  };

  return (
    <div className="w-full" id="paket">
      {/* SECTION: SOLUTION */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Left Column */}
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Solusi Terpercaya &amp; Amanah
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mb-5 leading-tight">
                Solusi Umrah Awal Tahun Bersama Fandiego Travel
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
                Fandiego Travel (PT Wisata Hati Universal) menghadirkan paket Umrah 1448 Hijriyah dengan fleksibilitas jadwal keberangkatan dan pilihan maskapai penerbangan kelas dunia untuk memastikan ibadah Anda nyaman dan khusyuk.
              </p>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-amber-500 shadow-md mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Pilihan Program Eksklusif
                    </p>
                    <p className="font-extrabold text-gray-900 text-lg sm:text-xl">
                      Umrah Khidmat &amp; Umrah Berkah
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500 block">Mulai dari</span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-amber-600">
                      Rp27,9 Jt
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 Pillars of Excellence */}
              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="p-3 bg-white rounded-xl border border-gray-200/80 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-gray-800">Izin Kemenag Resmi</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-gray-200/80 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Plane className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-gray-800">Direct &amp; Full Service</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-gray-200/80 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-gray-800">Muthawif Berpengalaman</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-gray-200/80 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-gray-800">Pelayanan 24 Jam</span>
                </div>
              </div>
            </div>

            {/* Right Column: Inclusions Card */}
            <div className="w-full lg:w-1/2 bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-gray-200/80 relative">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <div>
                  <h3 className="text-xl font-extrabold text-gray-950">
                    Fasilitas All-In Termasuk
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Paket lengkap tanpa perlu khawatir biaya tambahan mendasar
                  </p>
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
                  10 Fasilitas Utama
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {INCLUSIONS.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-xs sm:text-sm font-medium leading-tight">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: FREE BONUS HIGHLIGHTS */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Keistimewaan Perjalanan Anda
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mb-3">
            Bonus &amp; Manfaat Ekstra dalam Satu Perjalanan
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto mb-10">
            Fandiego Travel memberikan nilai lebih untuk memperkaya pengalaman spiritual jamaah.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FREE_BENEFITS.map((benefit, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center p-6 rounded-2xl bg-gradient-to-b from-amber-50/60 to-white border border-amber-200/80 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-4 shadow-inner border border-amber-200">
                  {getIcon(benefit.icon)}
                </div>
                <span className="font-extrabold text-sm sm:text-base text-gray-950 tracking-wide uppercase mb-1">
                  {benefit.title}
                </span>
                <span className="text-xs font-bold text-amber-700 mb-2">{benefit.subtitle}</span>
                <p className="text-xs text-gray-500 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: 2 TIER PACKAGES (KHIDMAT vs BERKAH) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-gray-950 mb-3">
              Perbedaan Paket: Khidmat vs. Berkah
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Sesuaikan pilihan paket dengan preferensi akomodasi dan kenyamanan keluarga Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Umrah Khidmat */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-gray-900 flex flex-col justify-between relative">
              <div className="absolute top-4 right-4 bg-gray-900 text-white text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Ekonomis &amp; Efisien
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-950 mb-1">UMRAH KHIDMAT</h3>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Value Terbaik untuk Ibadah Berkah
                </p>
                <div className="mb-6 p-4 rounded-xl bg-gray-50 border border-gray-200">
                  <span className="text-xs text-gray-500 block">Harga Mulai</span>
                  <span className="text-3xl font-black text-gray-950">
                    Rp27,9 <span className="text-lg font-bold text-amber-600">Juta</span>
                  </span>
                </div>
                <ul className="space-y-3 text-sm text-gray-700 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Fokus pada nilai efisiensi dan kelancaran rukun ibadah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Hotel Madinah: One Inn Hotel / setaraf bintang 4</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Hotel Mekkah: Saja Hotel / Le Meridien Towers (Free Shuttle)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Pilihan maskapai: Etihad, Qatar, atau Saudia Airlines</span>
                  </li>
                </ul>
              </div>
              <a
                href="https://fandiego.travel/MinGo?text=Halo%20Fandiego,%20saya%20tertarik%20konsultasi%20Paket%20Umrah%20Khidmat"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3.5 px-6 rounded-2xl bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm shadow-md transition-colors"
              >
                Pilih Umrah Khidmat
              </a>
            </div>

            {/* Umrah Berkah */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-amber-400 flex flex-col justify-between relative ring-2 ring-amber-400/30">
              <div className="absolute top-4 right-4 bg-amber-500 text-gray-950 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Terpopuler
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-950 mb-1">UMRAH BERKAH</h3>
                <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-4">
                  Akomodasi Lebih Dekat &amp; Fasilitas Ekstra
                </p>
                <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200">
                  <span className="text-xs text-gray-500 block">Harga Mulai</span>
                  <span className="text-3xl font-black text-gray-950">
                    Rp28,9 <span className="text-lg font-bold text-amber-600">Juta</span>
                  </span>
                </div>
                <ul className="space-y-3 text-sm text-gray-700 mb-8">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Fasilitas premium dengan kenyamanan mobilitas maksimal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Hotel Madinah: One Inn Hotel (Dekat Pelataran Nabawi)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Hotel Mekkah: Al Massa / Fajar Badea 2 (Dekat Masjidil Haram)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Termasuk opsi Kereta Cepat Haramain &amp; Ziarah Lengkap</span>
                  </li>
                </ul>
              </div>
              <a
                href="https://fandiego.travel/MinGo?text=Halo%20Fandiego,%20saya%20tertarik%20konsultasi%20Paket%20Umrah%20Berkah"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-gray-950 font-black text-sm shadow-md transition-colors"
              >
                Pilih Umrah Berkah
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
