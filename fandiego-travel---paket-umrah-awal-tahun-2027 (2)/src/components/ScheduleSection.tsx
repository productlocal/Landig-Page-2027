import React, { useState, useMemo } from 'react';
import {
  SAUDIA_SCHEDULES,
  ETIHAD_SCHEDULES,
  QATAR_SCHEDULES,
  ScheduleItem,
} from '../data/umrahData';
import {
  Plane,
  Calendar,
  Clock,
  Sparkles,
  MessageCircle,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  const [selectedAirline, setSelectedAirline] = useState<
    'ALL' | 'Saudia Airlines' | 'Etihad Airways' | 'Qatar Airways'
  >('ALL');
  const [selectedMonth, setSelectedMonth] = useState<'ALL' | 'Januari' | 'Februari'>('ALL');
  const [selectedDuration, setSelectedDuration] = useState<'ALL' | '9 Hari' | '11 Hari'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const allItems = useMemo(() => {
    return [...SAUDIA_SCHEDULES, ...ETIHAD_SCHEDULES, ...QATAR_SCHEDULES];
  }, []);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      if (selectedAirline !== 'ALL' && item.airline !== selectedAirline) return false;
      if (selectedMonth !== 'ALL' && item.month !== selectedMonth) return false;
      if (selectedDuration !== 'ALL' && item.durasi !== selectedDuration) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesDate = item.jadwal.toLowerCase().includes(query);
        const matchesProgram = item.program.toLowerCase().includes(query);
        const matchesAirline = item.airline.toLowerCase().includes(query);
        if (!matchesDate && !matchesProgram && !matchesAirline) return false;
      }
      return true;
    });
  }, [allItems, selectedAirline, selectedMonth, selectedDuration, searchQuery]);

  const countForAirline = (airlineName: string) => {
    return allItems.filter((i) => i.airline === airlineName).length;
  };

  const getWaLink = (item: ScheduleItem) => {
    const text = encodeURIComponent(
      `Halo Fandiego Travel, saya ingin konsultasi ketersediaan seat untuk Paket: ${item.program} (${item.durasi}), Maskapai: ${item.airline}, Jadwal: ${item.jadwal}. Mohon info seat dan syarat pendaftaran.`
    );
    return `https://fandiego.travel/MinGo?text=${text}`;
  };

  return (
    <section className="py-20 bg-gray-50 border-b border-gray-200" id="jadwal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            Jadwal Resmi Keberangkatan
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-4">
            Pilihan Jadwal Keberangkatan &amp; Harga
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Temukan jadwal terbaik yang sesuai dengan rencana libur atau ibadah Anda di awal tahun 2027. Harga transparan tanpa biaya tersembunyi.
          </p>
        </div>

        {/* Airline Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          <button
            onClick={() => setSelectedAirline('ALL')}
            className={`px-4 sm:px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-xs ${
              selectedAirline === 'ALL'
                ? 'bg-gray-950 text-white ring-2 ring-amber-400 shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <span>Semua Maskapai</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-gray-950 text-xs font-black">
              {allItems.length}
            </span>
          </button>

          <button
            onClick={() => setSelectedAirline('Saudia Airlines')}
            className={`px-4 sm:px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-xs ${
              selectedAirline === 'Saudia Airlines'
                ? 'bg-gray-950 text-white ring-2 ring-amber-400 shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Plane className="w-4 h-4 text-emerald-500" />
            <span>Saudia Airlines</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
              {countForAirline('Saudia Airlines')} Jadwal
            </span>
          </button>

          <button
            onClick={() => setSelectedAirline('Etihad Airways')}
            className={`px-4 sm:px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-xs ${
              selectedAirline === 'Etihad Airways'
                ? 'bg-gray-950 text-white ring-2 ring-amber-400 shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Plane className="w-4 h-4 text-amber-500" />
            <span>Etihad Airways</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
              Mulai 27,9 Jt
            </span>
          </button>

          <button
            onClick={() => setSelectedAirline('Qatar Airways')}
            className={`px-4 sm:px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-xs ${
              selectedAirline === 'Qatar Airways'
                ? 'bg-gray-950 text-white ring-2 ring-amber-400 shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Plane className="w-4 h-4 text-purple-500" />
            <span>Qatar Airways</span>
            <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-900 text-xs font-semibold">
              Mulai 27,9 Jt
            </span>
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tanggal / program (cth: Jan, 9 Hari)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          {/* Secondary Filters */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold mr-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Bulan:</span>
            </div>
            <button
              onClick={() => setSelectedMonth('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                selectedMonth === 'ALL'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setSelectedMonth('Januari')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                selectedMonth === 'Januari'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Januari 2027
            </button>
            <button
              onClick={() => setSelectedMonth('Februari')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                selectedMonth === 'Februari'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Februari 2027
            </button>

            <div className="h-4 w-px bg-gray-300 mx-1 hidden sm:block"></div>

            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold mr-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Durasi:</span>
            </div>
            <button
              onClick={() => setSelectedDuration('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                selectedDuration === 'ALL'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setSelectedDuration('9 Hari')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                selectedDuration === '9 Hari'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              9 Hari
            </button>
            <button
              onClick={() => setSelectedDuration('11 Hari')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                selectedDuration === '11 Hari'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              11 Hari
            </button>
          </div>
        </div>

        {/* Schedule Table Container */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200/80">
          {/* Table Header Bar */}
          <div className="bg-gray-950 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-amber-400 animate-pulse"></div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Daftar Jadwal Keberangkatan (Menampilkan {filteredItems.length} Paket)
              </h3>
            </div>
            <span className="text-xs text-gray-400 font-medium">
              *Harga sudah termasuk PPN &amp; seluruh fasilitas all-in
            </span>
          </div>

          {/* Table Element */}
          <div className="overflow-x-auto table-container">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-gray-100/90 text-gray-700 text-xs font-bold uppercase tracking-wider border-b border-gray-200">
                  <th className="px-6 py-4">Maskapai</th>
                  <th className="px-6 py-4">Program</th>
                  <th className="px-6 py-4">Durasi</th>
                  <th className="px-6 py-4">Jadwal Keberangkatan</th>
                  <th className="px-6 py-4">Rute</th>
                  <th className="px-6 py-4 text-right bg-amber-50/70 text-amber-900">
                    Paket Hemat
                  </th>
                  <th className="px-6 py-4 text-right">Paket Reguler</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-100">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                      Tidak ada jadwal yang sesuai dengan filter pencarian. Coba reset filter.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item, idx) => {
                    const isBestPrice = item.hargaHematNum === 27.9;
                    const isEven = idx % 2 === 0;

                    return (
                      <tr
                        key={item.id}
                        className={`hover:bg-amber-50/50 transition-colors ${
                          isEven ? 'bg-white' : 'bg-gray-50/40'
                        }`}
                      >
                        {/* Maskapai */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                item.airline === 'Saudia Airlines'
                                  ? 'bg-emerald-500'
                                  : item.airline === 'Etihad Airways'
                                  ? 'bg-amber-500'
                                  : 'bg-purple-500'
                              }`}
                            ></span>
                            <span className="font-bold text-gray-900 text-xs sm:text-sm">
                              {item.airline}
                            </span>
                          </div>
                        </td>

                        {/* Program */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                                item.program === 'Umrah Berkah'
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : 'bg-slate-100 text-slate-800 border border-slate-300'
                              }`}
                            >
                              {item.program}
                            </span>
                            {item.badge && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-200 text-gray-700">
                                {item.badge}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Durasi */}
                        <td className="px-6 py-4 text-gray-600 font-semibold text-xs sm:text-sm">
                          {item.durasi}
                        </td>

                        {/* Jadwal */}
                        <td className="px-6 py-4 font-bold text-gray-900 text-xs sm:text-sm">
                          {item.jadwal}
                        </td>

                        {/* Rute */}
                        <td className="px-6 py-4 text-gray-500 text-xs font-mono font-medium">
                          {item.rute}
                        </td>

                        {/* Paket Hemat */}
                        <td className="px-6 py-4 text-right bg-amber-50/40">
                          <div className="flex flex-col items-end">
                            <span
                              className={`text-base font-extrabold ${
                                isBestPrice ? 'text-emerald-700' : 'text-gray-950'
                              }`}
                            >
                              {item.hargaHemat}
                            </span>
                            {isBestPrice && (
                              <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                                Harga Termurah
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Paket Reguler */}
                        <td className="px-6 py-4 text-right font-bold text-gray-700 text-sm">
                          {item.hargaReguler}
                        </td>

                        {/* Action CTA */}
                        <td className="px-6 py-4 text-center">
                          <a
                            href={getWaLink(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs hover:shadow transition-all duration-150"
                          >
                            <MessageCircle className="w-3.5 h-3.5 fill-current" />
                            <span>Tanya Seat</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer Disclaimer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
            <span className="italic">
              *Harga dalam jutaan rupiah (cth: 27,9 jt = Rp27.900.000). Seat terbatas dan sewaktu-waktu dapat terisi penuh.
            </span>
            <div className="flex items-center gap-4 text-xs font-medium text-gray-700">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Saudia
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span> Etihad
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span> Qatar
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
