import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
          <h3 className="text-2xl font-serif text-white mb-2">BioGenesis</h3>
          <p className="text-sm">Ciência aplicada à longevidade.</p>
        </div>
        
        <div className="flex justify-center gap-6 mb-8 text-sm">
          <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Contato</a>
        </div>

        <p className="text-xs text-slate-600">
          © {new Date().getFullYear()} BioGenesis Protocol. Todos os direitos reservados.
        </p>
        
        <div className="mt-12 pt-8 border-t border-slate-800">
          <p className="text-xs font-mono text-slate-500">
            Esta página é uma demonstração de alta conversão desenvolvida por <span className="text-medical-400">Yuri Winchester</span>. <br />
            <a href="#" className="underline hover:text-white">[Contrate para o seu negócio]</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
