
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import SolutionSystem from './components/SolutionSystem';
import Benefits from './components/Benefits';
import TrustSignals from './components/TrustSignals';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-lbb-linen selection:bg-lbb-blue selection:text-white">
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <SolutionSystem />
        <Benefits />
        <TrustSignals />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default App;
