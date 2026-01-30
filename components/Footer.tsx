
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-lbb-linen border-t border-lbb-blue/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <span className="text-3xl font-serif font-semibold tracking-tighter text-lbb-blue">LBB</span>
            <p className="text-lbb-slate text-sm leading-relaxed pr-8">
              The professional decision assistant for hospitality establishments. Secure your margins, optimize your rotation, and work with peace of mind.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-lbb-blue">Platform</h4>
            <ul className="space-y-4 text-sm text-lbb-slate">
              <li><a href="#" className="hover:text-lbb-blue transition-colors">The System</a></li>
              <li><a href="#" className="hover:text-lbb-blue transition-colors">Dashboard Features</a></li>
              <li><a href="#" className="hover:text-lbb-blue transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-lbb-blue transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-lbb-blue">Resources</h4>
            <ul className="space-y-4 text-sm text-lbb-slate">
              <li><a href="#" className="hover:text-lbb-blue transition-colors">CHR Case Studies</a></li>
              <li><a href="#" className="hover:text-lbb-blue transition-colors">Methodology</a></li>
              <li><a href="#" className="hover:text-lbb-blue transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-lbb-blue transition-colors">Support</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-lbb-blue">Stay Informed</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Professional Email" 
                className="bg-white border border-lbb-blue/10 px-4 py-3 text-sm focus:outline-none focus:border-lbb-blue flex-1"
              />
              <button className="bg-lbb-blue text-white px-4 py-3 text-xs uppercase font-bold tracking-widest hover:bg-lbb-blue/90">
                Join
              </button>
            </div>
            <p className="text-[10px] text-lbb-slate/60">B2B updates only. No marketing spam.</p>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-lbb-blue/5 pt-10 text-[10px] uppercase tracking-widest text-lbb-slate/50">
          <p>© 2024 LBB Systems. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-lbb-blue">Privacy Policy</a>
            <a href="#" className="hover:text-lbb-blue">Terms of Service</a>
            <a href="#" className="hover:text-lbb-blue">Legal Mentions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
