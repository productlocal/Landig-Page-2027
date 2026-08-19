import React from 'react';
import {
  ShieldCheck,
  Building,
  Award,
  Globe,
  Instagram,
  Youtube,
  Tv,
  CheckCircle,
  FileCheck,
  Plane,
} from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-gray-200" id="legalitas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
          Keamanan &amp; Legalitas Terjamin
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 mb-4 tracking-tight">
          Perjalanan Ibadah Perlu Dipercayakan Kepada yang Tepat
        </h2>

        <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
          &ldquo;Fandiego Tours &amp; Travel berkomitmen memberikan pelayanan umrah yang terencana, transparan, informatif dan nyaman, mulai dari persiapan manasik, keberangkatan hingga kepulangan ke tanah air.&rdquo;
        </p>

        {/* Corporate Trust Box */}
        <div className="max-w-4xl mx-auto bg-gray-50 rounded-3xl p-8 sm:p-10 border border-gray-200 shadow-sm flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-gray-950 flex items-center justify-center font-bold shadow-md">
              <Plane className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-black text-2xl text-gray-950 leading-tight">
                FANDIEGO <span className="text-amber-600">TRAVEL</span>
              </h3>
              <p className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                Tours &amp; Travel | Umroh &amp; Hajj Services
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gray-900 text-white font-extrabold text-sm sm:text-base tracking-wider mb-8 shadow-sm">
            <Building className="w-4 h-4 text-amber-400" />
            <span>PT WISATA HATI UNIVERSAL</span>
          </div>

          {/* Key Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-8 text-left">
            <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Izin Resmi Kemenag</h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Penyelenggara Perjalanan Ibadah Umrah (PPIU) berizin resmi.
                </p>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Jaminan Kepastian Seat</h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Tiket dan visa issued sebelum keberangkatan tanpa undur jadwal.
                </p>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Rekening Resmi PT</h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Transaksi aman 100% via rekening resmi PT Wisata Hati Universal.
                </p>
              </div>
            </div>
          </div>

          {/* Social Channels */}
          <div className="border-t border-gray-200 pt-6 w-full flex flex-wrap justify-center items-center gap-6 text-gray-600 text-xs sm:text-sm font-medium">
            <span className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-pink-600" />
              <span>@fandiegotravel</span>
            </span>
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-600" />
              <span>fandiegotravel.com</span>
            </span>
            <span className="flex items-center gap-2">
              <Tv className="w-4 h-4 text-gray-900" />
              <span>TikTok: @fandiegotravel</span>
            </span>
            <span className="flex items-center gap-2">
              <Youtube className="w-4 h-4 text-red-600" />
              <span>Fandiego Travel Official</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
