import React, { useState, useEffect, useRef } from 'react';
import { Reveal } from './Reveal';

// Helper for CountUp
const CountUp = ({ end, duration = 2000, suffix = '' }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted) {
        setHasStarted(true);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTime: number;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = (time - startTime) / duration;
      if (progress < 1) {
        setCount(Math.floor(end * progress));
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    requestAnimationFrame(animate);
  }, [hasStarted, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

export const Evidence: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Resultados Visíveis</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Veja a diferença que 30 dias de reprogramação celular podem fazer na aparência da pele e vitalidade.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Before/After Slider */}
          <Reveal>
            <div className="relative w-full max-w-lg mx-auto aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-700 select-none">
              <img 
                src="https://picsum.photos/600/800?grayscale&random=3" 
                alt="Before" 
                className="absolute inset-0 w-full h-full object-cover filter sepia-[.5] brightness-75"
              />
              <div className="absolute top-4 left-4 bg-black/50 px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">Antes</div>

              <div 
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <img 
                  src="https://picsum.photos/600/800?random=3" 
                  alt="After" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-medical-600/80 px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">Depois</div>
              </div>

              {/* Slider Handle */}
              <div 
                className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20"
                style={{ left: `${sliderValue}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-slate-900">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                  </svg>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
            </div>
            <p className="text-center text-sm text-slate-400 mt-4 flex items-center justify-center gap-2">
              <span className="animate-pulse">↔</span> Arraste para comparar
            </p>
          </Reveal>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { label: 'Vidas Transformadas', value: 1250, suffix: '+' },
              { label: 'Taxa de Aprovação', value: 98, suffix: '%' },
              { label: 'Estudos Clínicos', value: 45, suffix: '' },
              { label: 'Dias para sentir efeito', value: 7, suffix: '' },
            ].map((stat, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 hover:border-medical-500 transition-colors group">
                  <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 group-hover:from-medical-400 group-hover:to-nature-400 transition-all">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-slate-400 mt-2 font-medium">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
