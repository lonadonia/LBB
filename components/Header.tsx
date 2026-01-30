
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-lbb-linen/80 backdrop-blur-md border-b border-lbb-blue/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-3xl font-serif font-semibold tracking-tighter text-lbb-blue">LBB</span>
          <div className="h-6 w-px bg-lbb-blue/20 mx-4 hidden md:block" />
          <span className="text-xs uppercase tracking-widest text-lbb-slate hidden md:block">Professional Decision System</span>
        </div>
        
        <nav className="hidden lg:flex items-center space-x-10 text-sm font-medium text-lbb-slate uppercase tracking-wider">
          <a href="#system" className="hover:text-lbb-blue transition-colors">The System</a>
          <a href="#benefits" className="hover:text-lbb-blue transition-colors">Outcomes</a>
          <a href="#pro" className="hover:text-lbb-blue transition-colors">For Professionals</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="px-5 py-2 text-sm font-medium text-lbb-blue border border-lbb-blue/20 hover:bg-lbb-blue hover:text-white transition-all duration-300">
            Login
          </button>
          <button className="px-6 py-2 text-sm font-medium bg-lbb-coral text-white hover:brightness-110 shadow-sm transition-all duration-300">
            Try LBB
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
