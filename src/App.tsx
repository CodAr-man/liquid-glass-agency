import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StartSection } from './components/StartSection';
import { FeaturesChess } from './components/FeaturesChess';
import { FeaturesGrid } from './components/FeaturesGrid';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { CtaFooter } from './components/CtaFooter';

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white font-body selection:bg-white/20">
      <Navbar />
      <main>
        <Hero />
        <StartSection />
        <FeaturesChess />
        <FeaturesGrid />
        <Stats />
        <Testimonials />
        <CtaFooter />
      </main>
    </div>
  );
};

export default App;
