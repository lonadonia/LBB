
import React from 'react';

const SolutionSystem: React.FC = () => {
  return (
    <section id="system" className="py-24 bg-lbb-linen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl text-lbb-blue leading-tight">A Systemic Approach to <span className="italic">Inventory Control.</span></h2>
              <p className="text-lg text-lbb-slate">LBB is not a catalog. It is a decision-support architecture built for professionals who value precision over intuition.</p>
            </div>
            
            <div className="space-y-8">
              <div className="flex space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-lbb-blue flex items-center justify-center text-sm font-bold">1</div>
                <div>
                  <h4 className="text-lg font-medium text-lbb-blue mb-2 uppercase tracking-wide">Data Aggregation</h4>
                  <p className="text-lbb-slate">Synchronize your existing stock levels and historical sales data into a unified dashboard.</p>
                </div>
              </div>
              
              <div className="flex space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-lbb-blue flex items-center justify-center text-sm font-bold">2</div>
                <div>
                  <h4 className="text-lg font-medium text-lbb-blue mb-2 uppercase tracking-wide">Decision Modeling</h4>
                  <p className="text-lbb-slate">Our algorithms simulate rotation scenarios to identify the most profitable references for your specific target audience.</p>
                </div>
              </div>
              
              <div className="flex space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-lbb-blue flex items-center justify-center text-sm font-bold">3</div>
                <div>
                  <h4 className="text-lg font-medium text-lbb-blue mb-2 uppercase tracking-wide">Secured Execution</h4>
                  <p className="text-lbb-slate">One-click purchasing with automated margin protection. Peace of mind from cellar to glass.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-lbb-blue p-1 rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#1a2638] h-96 rounded-2xl flex flex-col p-8 relative overflow-hidden">
               {/* Decorative Grid Lines */}
               <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4A4A4A 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
               
               <div className="relative z-10 flex flex-col h-full justify-between">
                 <div className="flex justify-between items-start">
                   <div>
                     <p className="text-lbb-linen/50 text-[10px] uppercase tracking-[0.2em] mb-1">Architecture Overview</p>
                     <h3 className="text-white text-2xl font-serif">Decision Matrix</h3>
                   </div>
                   <div className="px-3 py-1 bg-lbb-wine text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Secure Mode</div>
                 </div>
                 
                 <div className="flex-1 flex items-center justify-center py-8">
                    {/* Abstract System Diagram */}
                    <div className="relative w-full max-w-xs aspect-square flex items-center justify-center">
                      <div className="absolute w-full h-full border border-lbb-linen/20 rounded-full animate-spin-slow" />
                      <div className="absolute w-3/4 h-3/4 border border-lbb-linen/10 rounded-full animate-spin-reverse" />
                      <div className="w-32 h-32 bg-lbb-coral rounded-full shadow-[0_0_50px_rgba(224,109,84,0.3)] flex items-center justify-center">
                        <span className="text-white font-serif italic text-xl">System</span>
                      </div>
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-lg" />
                    </div>
                 </div>
                 
                 <div className="flex justify-between items-end border-t border-white/10 pt-4">
                   <div className="text-white/60 text-xs">Processing Engine: v4.2</div>
                   <div className="flex space-x-4">
                     <div className="w-12 h-1 bg-white/10 rounded" />
                     <div className="w-8 h-1 bg-lbb-coral rounded" />
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 15s linear infinite; }
      `}</style>
    </section>
  );
};

export default SolutionSystem;
