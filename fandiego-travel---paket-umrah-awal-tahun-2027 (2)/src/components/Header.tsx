import React, { useState, useEffect } from 'react';
import { MessageCircle, Menu, X, Phone, Sparkles, ShieldCheck, Plane } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Jadwal & Harga', href: '#jadwal' },
    { name: 'Foto Tanah Suci', href: '#tanah-suci' },
    { name: 'Paket Umrah', href: '#paket' },
    { name: 'Hotel & Fasilitas', href: '#hotel' },
    { name: 'Legalitas', href: '#legalitas' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 text-white text-xs py-2 px-4 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-gray-950 animate-pulse">
              <Sparkles className="w-3 h-3 mr-1" />
              1448 HIJRIYAH
            </span>
            <span className="text-gray-200">
              Pendaftaran Umrah Awal Tahun (Januari – Februari 2027) Telah Dibuka
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-gray-300 text-xs">
            <span className="inline-flex items-center text-amber-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" />
              Izin Resmi Kemenag (PT Wisata Hati Universal)
            </span>
            <span className="text-gray-500">|</span>
            <a
              href="https://fandiego.travel/MinGo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:text-amber-300 transition-colors font-medium flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              CS Hotline: 0811-FANDIEGO
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-gray-200/80'
            : 'bg-white py-4 border-b border-gray-100'
        }`}
        id="navbar-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Text Branding without Logo */}
          <a
            href="#"
            className="flex items-center gap-2 transition-transform hover:opacity-95"
            aria-label="Fandiego Tours & Travel"
          >
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-gray-950 flex items-center justify-center font-bold shadow-xs">
                <Plane className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-black text-base sm:text-lg text-gray-950 tracking-tight leading-none">
                  FANDIEGO <span className="text-amber-600 font-extrabold">TRAVEL</span>
                </span>
                <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-0.5">
                  Umroh &amp; Hajj Services
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-gray-700 hover:text-amber-600 transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Header Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://fandiego.travel/MinGo"
              target="_blank"
              rel="noopener noreferrer"
              id="header-whatsapp-cta"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Konsultasi WA</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none"
            aria-label="Toggle menu"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-base font-medium text-gray-800 hover:bg-amber-50 hover:text-amber-700"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-100">
                <a
                  href="https://fandiego.travel/MinGo"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md text-sm"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  Konsultasi Gratis via WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
