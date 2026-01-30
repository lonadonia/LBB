
import React from 'react';

const Benefits: React.FC = () => {
  const benefits = [
    { label: "Inventory Rotation", value: "+22%", trend: "up", detail: "Optimized stock movement frequency." },
    { label: "Purchase Time", value: "-65%", trend: "down", detail: "Reduction in weekly ordering administration." },
    { label: "Margin Security", value: "99.8%", trend: "up", detail: "Protection against cost volatility." },
    { label: "Mental Load", value: "-40%", trend: "down", detail: "Surveyed reduction in operational stress." },
  ];

  return (
    <section id="benefits" className="py-24 bg-lbb-blue text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <p className="text-lbb-coral uppercase tracking-widest text-xs font-bold">Tangible Outcomes</p>
            <h2 className="text-4xl lg:text-5xl max-w-xl">Efficiency is the only <span className="italic">Metric that Matters.</span></h2>
          </div>
          <p className="text-white/60 max-w-sm text-lg leading-relaxed">
            We don't sell wine. We sell the operational performance that comes from a perfectly managed wine list.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors group">
              <p className="text-white/50 text-[10px] uppercase tracking-widest mb-4 group-hover:text-lbb-coral transition-colors">{b.label}</p>
              <div className="flex items-baseline space-x-2 mb-4">
                <span className="text-5xl font-serif">{b.value}</span>
                <span className={`text-sm ${b.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {b.trend === 'up' ? '↑' : '↓'}
                </span>
              </div>
              <p className="text-white/40 text-sm leading-snug">{b.detail}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-20 p-10 bg-white/5 border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-2xl font-serif">Ready to optimize your establishment?</h3>
            <p className="text-white/60">Join 500+ professionals using LBB daily.</p>
          </div>
          <button className="px-10 py-5 bg-lbb-coral text-white font-bold text-lg hover:brightness-110 shadow-lg transition-all">
            See the Tool in Action
          </button>
        </div>
      </div>
      
      {/* Decorative accent */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-lbb-wine/10 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
};

export default Benefits;
