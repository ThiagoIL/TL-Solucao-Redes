import React, { useState, useEffect } from 'react';
import { Phone, X, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip callout */}
      {showTooltip && (
        <div className="mb-3 bg-slate-900 border border-emerald-500/50 rounded-xl p-3 shadow-2xl max-w-xs text-xs text-white relative animate-bounce">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-slate-400 hover:text-white"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 led-blink"></span>
            Atendimento Rápido
          </div>
          <p className="text-slate-300 text-[11px] leading-tight">
            Precisa de orçamento de rede ou suporte técnico urgente? Fale direto no WhatsApp!
          </p>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Ol%C3%A1%20Thiago!%20Vim%20pelo%20site%20da%20TL%20Solu%C3%A7%C3%B5es%20e%20gostaria%20de%20um%20atendimento%20especializado.`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 hover:shadow-emerald-500/40 relative group"
        aria-label="Falar no WhatsApp"
      >
        <Send className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-slate-950 rounded-full flex items-center justify-center text-[9px] font-bold text-white">
          1
        </span>
      </a>
    </div>
  );
};
