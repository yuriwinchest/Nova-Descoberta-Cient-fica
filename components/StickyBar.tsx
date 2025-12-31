import React, { useState, useEffect } from 'react';

export const StickyBar: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show only after scrolling past the hero (approx 600px)
      if (window.scrollY > 600) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-4 z-50 md:hidden animate-[slideUp_0.3s_ease-out]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Oferta termina em breve</p>
          <p className="text-lg font-bold text-slate-900">R$ 147 <span className="text-sm font-normal text-slate-400 line-through">R$ 297</span></p>
        </div>
        <button 
          onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-nature-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg active:scale-95 transition-transform"
        >
          Quero Agora
        </button>
      </div>
    </div>
  );
};
