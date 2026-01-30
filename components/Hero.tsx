
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-lbb-blue/5 border border-lbb-blue/10 rounded-full">
            <span className="flex h-2 w-2 rounded-full bg-lbb-wine animate-pulse" />
            <span className="text-xs font-medium uppercase tracking-widest text-lbb-blue">B2B Decision Assistant</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl leading-tight text-lbb-blue max-w-xl">
            The Professional Cockpit for your <span className="italic">Wine Program.</span>
          </h1>
          
          <p className="text-xl text-lbb-slate max-w-lg leading-relaxed">
            Stop guessing. LBB provides hospitality professionals with a structured decision-making system to optimize purchases, secure margins, and automate inventory rotation.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-8 py-4 bg-lbb-coral text-white font-medium text-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
              Discover the tool
            </button>
            <button className="px-8 py-4 border border-lbb-blue/20 text-lbb-blue font-medium text-lg hover:bg-lbb-blue hover:text-white transition-all duration-300">
              See how it works
            </button>
          </div>
        </div>

        <div className="relative">
          {/* Dashboard Mockup - purely CSS to avoid high-res image dependencies and look like a tool */}
          <div className="bg-white rounded-xl shadow-2xl border border-lbb-blue/10 p-6 space-y-6 transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="flex items-center justify-between border-b border-lbb-linen pb-4">
              <div className="flex space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <div className="w-2 h-2 rounded-full bg-yellow-400" />
                <div className="w-2 h-2 rounded-full bg-green-400" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-lbb-slate font-medium">LBB OS v2.4 — Live Dashboard</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-lbb-linen/30 p-4 rounded-lg border border-lbb-linen">
                <p className="text-[10px] text-lbb-slate uppercase mb-1">Projected Margin</p>
                <p className="text-2xl font-serif text-lbb-blue">34.2%</p>
                <div className="h-1 bg-lbb-blue/10 mt-2 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-lbb-wine" />
                </div>
              </div>
              <div className="bg-lbb-linen/30 p-4 rounded-lg border border-lbb-linen">
                <p className="text-[10px] text-lbb-slate uppercase mb-1">Rotation Rate</p>
                <p className="text-2xl font-serif text-lbb-blue">14 days</p>
                <div className="h-1 bg-lbb-blue/10 mt-2 rounded-full overflow-hidden">
                  <div className="w-1/2 h-full bg-lbb-coral" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] text-lbb-slate uppercase">Decision Recommendations</p>
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white border border-lbb-linen rounded shadow-sm hover:border-lbb-blue/20 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded bg-lbb-blue/5 flex items-center justify-center text-lbb-blue text-xs font-bold">#{i}</div>
                    <div className="w-24 h-2 bg-lbb-linen rounded-full" />
                  </div>
                  <div className="w-12 h-2 bg-lbb-coral/20 rounded-full" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Floating UI Element */}
          <div className="absolute -bottom-6 -left-12 hidden lg:block bg-lbb-blue text-white p-5 rounded-lg shadow-xl animate-bounce-slow">
            <p className="text-[10px] uppercase opacity-70 mb-1">Time Saved Weekly</p>
            <p className="text-3xl font-serif">4.5 hrs</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
