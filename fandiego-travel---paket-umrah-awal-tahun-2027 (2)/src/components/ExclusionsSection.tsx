import React from 'react';
import { EXCLUSIONS } from '../data/umrahData';
import { AlertCircle, XCircle } from 'lucide-react';

export const ExclusionsSection: React.FC = () => {
  return (
    <section className="py-16 bg-red-50/40 border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider mb-2">
            <AlertCircle className="w-3.5 h-3.5" />
            Transparansi Layanan
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mb-2">
            Perlu Diketahui Sebelum Berangkat
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm italic">
            Informasi disampaikan secara jujur dan transparan agar calon jamaah dapat mempersiapkan dokumen dan kebutuhan pribadi dengan matang.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-red-200/80">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
            Biaya / Layanan yang Belum Termasuk:
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-xs sm:text-sm text-gray-700">
            {EXCLUSIONS.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
