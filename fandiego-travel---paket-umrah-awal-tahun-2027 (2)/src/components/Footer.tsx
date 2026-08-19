import React from 'react';
import { AlertCircle, Instagram, Globe, Youtube, Tv, ShieldAlert, Plane } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-14 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Header Title Branding */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-gray-950 flex items-center justify-center font-bold">
              <Plane className="w-4 h-4" />
            </div>
            <h4 className="text-white text-xl sm:text-2xl font-black tracking-tight">
              FANDIEGO <span className="text-amber-400">TRAVEL</span>
            </h4>
          </div>

          <p className="text-sm text-gray-300 font-semibold mb-1">
            Tours &amp; Travel | Umroh &amp; Hajj Services
          </p>
          <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-6">
            PT WISATA HATI UNIVERSAL
          </p>

          {/* Social Icons */}
          <div className="flex space-x-6 mb-8 text-gray-400">
            <a
              href="https://instagram.com/fandiegotravel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 hover:text-amber-400 transition-colors"
              aria-label="Instagram Fandiego"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://fandiegotravel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 hover:text-amber-400 transition-colors"
              aria-label="Website Fandiego"
            >
              <Globe className="w-5 h-5" />
            </a>
            <a
              href="https://tiktok.com/@fandiegotravel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 hover:text-amber-400 transition-colors"
              aria-label="TikTok Fandiego"
            >
              <Tv className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com/@fandiegotravel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 hover:text-amber-400 transition-colors"
              aria-label="YouTube Fandiego"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          {/* Important Security Disclaimer */}
          <div className="max-w-2xl bg-gray-900/80 p-5 rounded-2xl border border-red-500/30 mb-8 text-left sm:text-center">
            <div className="flex items-center sm:justify-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider mb-1.5">
              <ShieldAlert className="w-4 h-4" />
              <span>Disclaimer PENTING &amp; Keamanan Transaksi:</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Mohon hanya melakukan transaksi pembayaran melalui rekening resmi Fandiego Travel atas nama{' '}
              <strong className="text-white font-extrabold underline decoration-amber-400">
                PT WISATA HATI UNIVERSAL
              </strong>
              . Jangan melakukan transfer ke rekening pribadi perorangan atas nama siapapun.
            </p>
          </div>

          {/* Floating WhatsApp Quick Contact Badge */}
          <p className="text-xs text-gray-500">
            &copy; 2027 Fandiego Travel (PT Wisata Hati Universal). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
