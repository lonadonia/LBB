
import React from 'react';

const PainPoints: React.FC = () => {
  const points = [
    {
      title: "Selection Paralysis",
      desc: "Thousands of references, limited time. Making the right choice shouldn't be a gamble.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
      )
    },
    {
      title: "Margin Pressure",
      desc: "Rising costs and inventory overhead. Every unsold bottle is locked capital affecting your P&L.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Mental Overload",
      desc: "Managing lists, orders, and service simultaneously. You need a system that thinks with you.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-3xl lg:text-4xl text-lbb-blue">The Reality of Modern Service</h2>
          <p className="text-lbb-slate max-w-2xl mx-auto">Hospitality management is becoming increasingly complex. LBB was designed to solve the structural problems of the CHR industry.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {points.map((p, idx) => (
            <div key={idx} className="group p-8 border border-lbb-linen hover:border-lbb-blue/20 transition-all duration-300">
              <div className="w-12 h-12 bg-lbb-blue/5 flex items-center justify-center text-lbb-blue mb-6 group-hover:bg-lbb-blue group-hover:text-white transition-colors">
                {p.icon}
              </div>
              <h3 className="text-xl mb-4 text-lbb-blue">{p.title}</h3>
              <p className="text-lbb-slate leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
