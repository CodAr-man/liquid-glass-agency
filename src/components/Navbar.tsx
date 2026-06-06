import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <div className="h-12 w-12 flex items-center justify-center bg-white/5 rounded-xl liquid-glass overflow-hidden">
            <img src={logoIcon} alt="Logo" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Center: Navigation Pill */}
      <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full px-1.5 py-1">
        {["Home", "Services", "Work", "Process", "Pricing"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="px-4 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Right: CTA */}
      <button className="bg-white text-black rounded-full px-5 py-2 text-sm font-medium flex items-center gap-1.5 hover:bg-white/90 transition-colors">
        Get Started
        <ArrowUpRight size={16} />
      </button>
    </nav>
  );
};
