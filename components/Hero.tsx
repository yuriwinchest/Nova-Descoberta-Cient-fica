import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = "reprogramou a saúde";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToCTA = () => {
    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
      {/* Abstract Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-medical-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-nature-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full text-blue-800 text-sm font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Nova Descoberta Científica
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
            Descubra o protocolo natural que{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-600 to-nature-500">
              {text}
            </span>
            <span className="animate-pulse text-nature-500">|</span>
            <br />
            de milhares de pessoas acima dos 40.
          </h1>

          <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
            Sem dietas restritivas ou rotinas exaustivas. Uma abordagem fundamentada na biologia celular para restaurar sua vitalidade.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={handleScrollToCTA}
              className="group bg-medical-900 hover:bg-medical-800 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Quero saber mais
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-500 px-4 py-2">
              <CheckCircle2 className="w-5 h-5 text-nature-500" />
              <span>Baseado em Ciência</span>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative z-10 glass-card p-4 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://picsum.photos/600/700?random=1" 
              alt="Healthy Lifestyle" 
              className="rounded-xl w-full h-[500px] object-cover"
            />
            
            {/* Floating Card Element */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-slate-100 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-green-100 p-2 rounded-full">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-500">Nível de Energia</p>
                <p className="font-bold text-slate-800">+85% Otimizado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
