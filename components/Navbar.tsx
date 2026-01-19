import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className={`font-bold text-2xl tracking-tighter ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
            IT<span className="text-brand-accent">Specialist</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Проблематика', 'Програма', 'Спікери', 'Бонус'].map((item, idx) => {
             const target = ['problems', 'program', 'speakers', 'bonus'][idx];
             return (
              <button 
                key={item} 
                onClick={() => scrollTo(target)}
                className={`text-sm font-medium hover:text-brand-accent transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}
              >
                {item}
              </button>
             )
          })}
          <button 
            onClick={() => scrollTo('register')}
            className="bg-brand-accent hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold text-sm transition-all shadow-lg hover:shadow-brand-accent/30"
          >
            Зареєструватися
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-brand-accent"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu color={isScrolled ? '#0f172a' : 'white'} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 p-4 flex flex-col gap-4">
          {['Проблематика', 'Програма', 'Спікери', 'Бонус'].map((item, idx) => {
             const target = ['problems', 'program', 'speakers', 'bonus'][idx];
             return (
              <button 
                key={item} 
                onClick={() => scrollTo(target)}
                className="text-left text-slate-700 font-medium py-2 border-b border-slate-100"
              >
                {item}
              </button>
             )
          })}
           <button 
            onClick={() => scrollTo('register')}
            className="bg-brand-accent text-white w-full py-3 rounded-lg font-bold mt-2"
          >
            Зареєструватися
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;