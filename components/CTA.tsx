import React from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { Reveal } from './Reveal';

export const CTA: React.FC = () => {
  return (
    <section id="cta-section" className="py-24 relative overflow-hidden bg-gradient-to-br from-medical-600 to-medical-900 text-white">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            
            <div className="flex-1 space-y-8 text-center md:text-left">
              <Reveal>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  Recupere sua vitalidade hoje.
                </h2>
                <p className="text-medical-100 text-lg mt-4">
                  Junte-se a mais de 1.250 pessoas que transformaram suas vidas. Oferta exclusiva para novos membros.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="space-y-4">
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <span className="text-4xl font-bold">R$ 147</span>
                    <span className="text-lg text-medical-200 line-through">R$ 297</span>
                    <span className="bg-nature-500 text-white text-xs font-bold px-2 py-1 rounded">50% OFF</span>
                  </div>
                  
                  <button className="relative w-full md:w-auto overflow-hidden bg-nature-500 hover:bg-nature-400 text-white font-bold text-xl py-5 px-10 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all transform hover:-translate-y-1 active:scale-95 group">
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      SIM! QUERO MUDAR MINHA ROTINA
                      <ArrowRight className="w-6 h-6" />
                    </span>
                    {/* Ripple/Shine effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"></div>
                    {/* Pulse animation embedded in Tailwind config isn't enough for the specific button glow, adding inline style for clarity */}
                    <span className="absolute inset-0 rounded-full animate-ping opacity-75 bg-nature-400"></span>
                  </button>

                  <p className="text-sm text-medical-200 flex items-center justify-center md:justify-start gap-2">
                    <Lock size={14} /> Pagamento 100% Seguro e Criptografado
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Guarantee Seal */}
            <Reveal delay={0.4}>
              <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-700 rounded-full shadow-2xl flex items-center justify-center p-1 animate-pulse" style={{ animationDuration: '3s' }}>
                   <div className="w-full h-full border-4 border-dashed border-yellow-200/50 rounded-full flex flex-col items-center justify-center bg-gradient-to-b from-yellow-400 to-yellow-600 text-center p-6 transform hover:rotate-6 transition-transform">
                      <span className="text-white font-serif font-bold text-5xl drop-shadow-md">30</span>
                      <span className="text-yellow-100 uppercase tracking-widest text-sm font-bold mt-1">Dias de</span>
                      <span className="text-white font-bold text-xl uppercase">Garantia</span>
                      <div className="w-full h-px bg-yellow-200/50 my-2"></div>
                      <span className="text-xs text-yellow-100 font-medium">Risco Zero</span>
                   </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
};
