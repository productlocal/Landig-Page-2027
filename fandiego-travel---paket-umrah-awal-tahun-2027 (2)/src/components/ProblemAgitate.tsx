import React from 'react';
import { HelpCircle, CalendarX, Bed, Wallet, AlertCircle } from 'lucide-react';
import { IMAGES } from '../assets/images';

export const ProblemAgitate: React.FC = () => {
  const painPoints = [
    {
      icon: HelpCircle,
      iconBg: 'bg-red-50 text-red-600 border-red-200',
      title: 'Takut Salah Pilih Paket',
      desc: 'Harga terlihat murah di awal, namun fasilitas & handling belum tentu sesuai kebutuhan saat tiba di Tanah Suci.',
    },
    {
      icon: CalendarX,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-200',
      title: 'Bingung Menentukan Jadwal',
      desc: 'Ingin berangkat awal tahun di waktu terbaik, tetapi pilihan tanggal dari travel lain sangat terbatas.',
    },
    {
      icon: Bed,
      iconBg: 'bg-blue-50 text-blue-600 border-blue-200',
      title: 'Khawatir Kenyamanan & Jarak Hotel',
      desc: 'Perjalanan ibadah butuh akomodasi bersih, nyaman, dan pendampingan muthawif yang jelas sepanjang waktu.',
    },
    {
      icon: Wallet,
      iconBg: 'bg-purple-50 text-purple-600 border-purple-200',
      title: 'Takut Biaya Membengkak',
      desc: 'Banyak biaya siluman atau tambahan tak terduga selama perjalanan jika tidak memilih travel yang transparan.',
    },
  ];

  return (
    <div className="w-full">
      {/* SECTION: PROBLEM */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mb-4 tracking-tight">
              Masih Bingung Memilih Paket Umrah yang Tepat?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Memilih perjalanan umrah bukan sekadar mencari harga paling murah. Jadwal keberangkatan yang pasti, maskapai penerbangan terpercaya, hotel strategis, konsumsi fullboard, handling bandara hingga pendampingan muthawif bersertifikat adalah kunci kekhusyukan ibadah Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {painPoints.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50/80 rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-xl border ${item.iconBg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: AGITATE */}
      <section className="py-20 bg-gray-950 text-white relative overflow-hidden">
        {/* Background Image subtle overlay of Nabawi */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img
            src={IMAGES.masjidNabawi}
            alt="Masjid Nabawi"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold uppercase tracking-wider mb-6">
            <AlertCircle className="w-3.5 h-3.5" />
            Waktu Terus Berjalan
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-amber-400 mb-6 leading-tight">
            Jangan Sampai Rencana Umrah Hanya Berhenti di Angan-Angan
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-gray-300 font-light leading-relaxed mb-10 max-w-3xl mx-auto">
            <p>
              Setiap tahun banyak yang berniat berangkat, namun menunda karena menunggu waktu yang dianggap &ldquo;paling sempurna&rdquo;. Padahal, panggilan menuju Baitullah membutuhkan niat kuat, perencanaan matang, dan keputusan nyata.
            </p>
            <p className="text-white font-medium">
              Awal tahun 2027 adalah momentum terbaik membuka lembaran tahun baru dengan penuh berkah, doa, dan ketenangan jiwa di Tanah Suci.
            </p>
          </div>

          <div className="inline-block border-y-2 border-amber-500/40 py-6 px-6 sm:px-14 bg-gray-900/60 backdrop-blur-sm rounded-2xl shadow-xl">
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white italic tracking-wide">
              &ldquo;Bukan hanya sekadar perjalanan.<br className="hidden sm:block" /> Ini adalah langkah suci menuju Baitullah.&rdquo;
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
