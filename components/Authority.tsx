import React, { useState, MouseEvent } from 'react';
import { ShieldCheck, Award, FlaskConical, GraduationCap } from 'lucide-react';

const TiltCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
    const rotateY = ((x - centerX) / centerX) * 10;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      className="perspective-1000 w-full h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="glass-card p-8 rounded-2xl h-full transition-transform duration-100 ease-linear shadow-lg hover:shadow-2xl"
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="transform translate-z-10">
          <div className="w-12 h-12 bg-medical-100 rounded-lg flex items-center justify-center mb-6 text-medical-600">
            <Icon size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
        </div>
        
        {/* Glow Effect */}
        <div 
          className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${50 + rotation.y * 2}% ${50 + rotation.x * 2}%, rgba(14, 165, 233, 0.1), transparent 70%)`
          }}
        />
      </div>
    </div>
  );
};

export const Authority: React.FC = () => {
  const partners = [
    "FDA Approved Facility", "GMP Certified", "Non-GMO Project", "Made in USA", "3rd Party Lab Tested", "Organic Ingredients"
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 mb-16">
        <h2 className="text-center text-3xl font-bold text-slate-900 mb-12">Tecnologia Patenteada & Segurança</h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          <TiltCard 
            icon={FlaskConical}
            title="Bio-Disponibilidade"
            desc="Fórmula micronizada para absorção 300% mais rápida pelo organismo."
          />
          <TiltCard 
            icon={ShieldCheck}
            title="Segurança Total"
            desc="Livre de glúten, soja e metais pesados. Testado rigorosamente."
          />
          <TiltCard 
            icon={Award}
            title="Premiado"
            desc="Eleito o suplemento inovação do ano pela Health Tech Annual."
          />
          <TiltCard 
            icon={GraduationCap}
            title="Pesquisa Clínica"
            desc="Desenvolvido por PhDs em biologia molecular de Harvard."
          />
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="w-full overflow-hidden bg-medical-900 py-6">
        <div className="relative flex overflow-x-hidden">
          <div className="py-2 animate-scroll whitespace-nowrap flex gap-16 px-8">
            {[...partners, ...partners, ...partners].map((partner, idx) => (
              <span key={idx} className="text-medical-100/70 text-lg font-semibold tracking-wider uppercase flex items-center gap-4">
                <ShieldCheck size={18} className="text-nature-400" />
                {partner}
              </span>
            ))}
          </div>
          <div className="absolute top-0 py-2 animate-scroll whitespace-nowrap flex gap-16 px-8" aria-hidden="true">
            {[...partners, ...partners, ...partners].map((partner, idx) => (
              <span key={idx} className="text-medical-100/70 text-lg font-semibold tracking-wider uppercase flex items-center gap-4">
                <ShieldCheck size={18} className="text-nature-400" />
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
