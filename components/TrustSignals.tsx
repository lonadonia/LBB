
import React from 'react';

const TrustSignals: React.FC = () => {
  return (
    <section id="pro" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-[10px] uppercase tracking-[0.3em] text-lbb-slate mb-12">Engineered for industry leaders</p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          {/* Logo placeholders - purely typographic to maintain SaaS look */}
          <div className="text-2xl font-serif font-bold tracking-tighter">HOTEL DE LUXE</div>
          <div className="text-2xl font-serif font-bold tracking-tighter">BISTRO MODERNE</div>
          <div className="text-2xl font-serif font-bold tracking-tighter">VIN & CO.</div>
          <div className="text-2xl font-serif font-bold tracking-tighter">GRAND PALAIS</div>
          <div className="text-2xl font-serif font-bold tracking-tighter">THE RESERVE</div>
        </div>

        <div className="mt-32 max-w-4xl mx-auto">
          <div className="relative p-12 bg-lbb-linen/30 border border-lbb-linen rounded-2xl">
            <svg className="absolute -top-6 -left-6 w-12 h-12 text-lbb-wine opacity-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017C10.4647 13 10.017 12.5523 10.017 12V9C10.017 7.34315 11.3602 6 13.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 17.7614 19.7784 20 17.017 20H14.017L14.017 21ZM4.017 21L4.017 18C4.017 16.8954 4.91243 16 6.017 16H9.017C9.56928 16 10.017 15.5523 10.017 15V9C10.017 8.44772 9.56928 8 9.017 8H5.017C4.46472 8 4.017 8.44772 4.017 9V12C4.017 12.5523 3.56928 13 3.017 13H1.017C0.464722 13 0.017 12.5523 0.017 12V9C0.017 7.34315 1.36015 6 3.017 6H9.017C10.6739 6 12.017 7.34315 12.017 9V15C12.017 17.7614 9.77858 20 7.017 20H4.017L4.017 21Z" />
            </svg>
            <p className="text-2xl font-serif text-lbb-blue leading-relaxed italic mb-8">
              "LBB isn't just a tool; it's the professional method we were missing. Our wine list rotation has improved significantly, allowing us to free up cash flow for other operational investments."
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-lbb-blue/10 flex items-center justify-center text-lbb-blue font-bold">JD</div>
              <div className="text-left">
                <p className="font-bold text-lbb-blue">Jean Dupont</p>
                <p className="text-xs text-lbb-slate uppercase tracking-widest">Director of Beverage, Hotel Le Royal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
