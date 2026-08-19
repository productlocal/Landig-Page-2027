import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3 pointer-events-auto" id="floating-whatsapp-widget">
      {showTooltip && (
        <div className="relative bg-white text-gray-900 px-4 py-2.5 rounded-2xl shadow-2xl border border-gray-200 text-xs font-bold hidden sm:flex items-center gap-2 max-w-xs animate-in fade-in slide-in-from-bottom-3">
          <span>Ada pertanyaan seputar paket umrah? Tanya CS kami sekarang!</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-gray-400 hover:text-gray-600 p-0.5"
            aria-label="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="absolute right-[-6px] bottom-4 w-3 h-3 bg-white rotate-45 border-r border-b border-gray-200"></div>
        </div>
      )}

      <a
        href="https://fandiego.travel/MinGo"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 ring-4 ring-emerald-500/20 group"
        aria-label="Chat WhatsApp Fandiego Travel"
      >
        <MessageCircle className="w-7 h-7 fill-current group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
};
