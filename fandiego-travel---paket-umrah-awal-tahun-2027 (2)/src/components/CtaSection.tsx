import React, { useState } from 'react';
import { MessageCircle, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';

export const CtaSection: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<'Umrah Khidmat' | 'Umrah Berkah'>('Umrah Khidmat');
  const [selectedAirline, setSelectedAirline] = useState<string>('Saudia Airlines');
  const [selectedPax, setSelectedPax] = useState<string>('2 Orang');

  const generateWhatsAppUrl = () => {
    const message = encodeURIComponent(
      `Assalamu'alaikum Fandiego Travel, saya ingin konsultasi Paket Umrah Awal Tahun 2027:\n` +
      `- Pilihan Program: ${selectedProgram}\n` +
      `- Pilihan Maskapai: ${selectedAirline}\n` +
      `- Rencana Jamaah: ${selectedPax}\n` +
      `Mohon info ketersediaan seat dan jadwal yang masih available. Terima kasih.`
    );
    return `https://fandiego.travel/MinGo?text=${message}`;
  };

  return (
    <div className="w-full">
      {/* FINAL PAS - URGENCY SECTION */}
      <section className="py-24 bg-gray-950 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-islamic-dark opacity-40 pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Waktu Terbaik Memulai Perjalanan
          </div>

          <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-tight tracking-tight">
            NIAT SUDAH ADA. <br />
            <span className="text-amber-400">SAATNYA TENTUKAN LANGKAH.</span>
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-gray-300 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
            <p>
              Januari dan Februari 2027 bisa menjadi awal perjalanan spiritual terindah Anda dan keluarga menuju Baitullah.
            </p>
            <p>
              Pilih jadwal, maskapai, dan paket yang sesuai dengan kebutuhan Anda. Tim konsultan Fandiego Travel siap membantu memberikan informasi lengkap ketersediaan seat, proses pendaftaran, hingga bimbingan manasik.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 bg-red-950/80 text-red-200 border border-red-500/40 rounded-2xl px-6 py-3.5 font-semibold text-xs sm:text-sm shadow-lg">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span>Harga dan ketersediaan seat dapat berubah sewaktu-waktu sesuai kuota maskapai.</span>
          </div>
        </div>
      </section>

      {/* SECTION: INTERACTIVE CONSULTATION CTA */}
      <section className="py-20 bg-white border-t border-gray-200 shadow-2xl relative z-20" id="konsultasi">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mb-3 tracking-tight">
            Siap Merencanakan Umrah Awal Tahun 2027?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Dapatkan rekomendasi jadwal, harga promo, fasilitas kamar, dan ketersediaan seat dari tim customer service Fandiego Travel.
          </p>

          {/* Quick interactive inquiry helper */}
          <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 border border-gray-200 mb-8 max-w-2xl mx-auto text-left shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
              Pilih Preferensi Anda Sebelum Chat (Opsional):
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Pilihan Paket:</label>
                <select
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value as any)}
                  className="w-full text-xs font-semibold p-2.5 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Umrah Khidmat">Umrah Khidmat (Hemat)</option>
                  <option value="Umrah Berkah">Umrah Berkah (Reguler)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Pilihan Maskapai:</label>
                <select
                  value={selectedAirline}
                  onChange={(e) => setSelectedAirline(e.target.value)}
                  className="w-full text-xs font-semibold p-2.5 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Saudia Airlines">Saudia Airlines</option>
                  <option value="Etihad Airways">Etihad Airways</option>
                  <option value="Qatar Airways">Qatar Airways</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Jumlah Jamaah:</label>
                <select
                  value={selectedPax}
                  onChange={(e) => setSelectedPax(e.target.value)}
                  className="w-full text-xs font-semibold p-2.5 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-amber-500"
                >
                  <option value="1 Orang (Mandiri)">1 Orang</option>
                  <option value="2 Orang (Pasangan)">2 Orang</option>
                  <option value="3-4 Orang (Keluarga)">3-4 Orang (Keluarga)</option>
                  <option value="Lebih dari 4 Orang (Rombongan)">5+ Orang (Rombongan)</option>
                </select>
              </div>
            </div>

            {/* THE MAIN ACTION BUTTON */}
            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              id="main-whatsapp-cta-button"
              className="inline-flex items-center justify-center gap-3 w-full py-5 px-8 text-base sm:text-lg font-black text-white bg-emerald-600 hover:bg-emerald-700 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <MessageCircle className="w-6 h-6 fill-current text-white shrink-0 animate-bounce" />
              <span>KONSULTASI GRATIS &amp; CEK KETERSEDIAAN SEAT</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Respon cepat dalam hitungan menit melalui WhatsApp Resmi Fandiego Travel</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
