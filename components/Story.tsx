import React from 'react';
import { Reveal } from './Reveal';

export const Story: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute inset-0 bg-medical-100 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] animate-blob opacity-50 transform scale-110"></div>
              <img 
                src="https://picsum.photos/500/500?random=2" 
                alt="Researcher Portrait" 
                className="relative z-10 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] shadow-2xl w-full max-w-md mx-auto hover:scale-105 transition-transform duration-700"
              />
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                A frustração com métodos tradicionais me levou a uma busca...
              </h2>
            </Reveal>
            
            <Reveal delay={0.4}>
              <p className="text-slate-600 text-lg leading-relaxed">
                Durante anos, observei pacientes tentando recuperar a energia da juventude com pílulas mágicas e dietas da moda. O resultado? Frustração e efeito sanfona.
              </p>
            </Reveal>

            <Reveal delay={0.6}>
              <p className="text-slate-600 text-lg leading-relaxed">
                Decidi olhar para onde ninguém estava olhando: <strong className="text-medical-600">a saúde mitocondrial</strong>. Descobri que não é sobre comer menos, é sobre alimentar suas células com o combustível correto.
              </p>
            </Reveal>

            <Reveal delay={0.8}>
              <div className="border-l-4 border-medical-500 pl-6 py-2 bg-slate-50 rounded-r-lg">
                <p className="italic text-slate-700 font-medium">
                  "O corpo humano é uma máquina perfeita, desde que você pare de dar a ele o combustível errado."
                </p>
                <p className="text-sm text-slate-500 mt-2">— Dr. Yuri Winchester, Pesquisador Chefe</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
