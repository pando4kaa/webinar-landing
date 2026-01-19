import React from 'react';
import { Linkedin, Facebook, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <div className="font-bold text-2xl tracking-tighter text-white mb-2">
                IT<span className="text-brand-accent">Specialist</span>
            </div>
            <p className="text-sm">Екосистема продуктів для IT-інфраструктури.</p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors"><Linkedin /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook /></a>
            <a href="#" className="hover:text-white transition-colors"><Globe /></a>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} IT Specialist. Всі права захищено.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-white transition-colors">Політика конфіденційності</a>
            <a href="#" className="hover:text-white transition-colors">Умови використання</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;