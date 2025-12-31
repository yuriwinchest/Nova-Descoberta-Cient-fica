import React from 'react';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Evidence } from './components/Evidence';
import { Authority } from './components/Authority';
import { CTA } from './components/CTA';
import { StickyBar } from './components/StickyBar';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <main className="flex-grow">
        <Hero />
        <Story />
        <Evidence />
        <Authority />
        <CTA />
      </main>
      <StickyBar />
      <Footer />
    </div>
  );
};

export default App;
