import React from 'react';
import { Calendar, Clock, MapPin, ShieldCheck, Database } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-20 md:pt-28 md:pb-32 bg-slate-900 overflow-hidden">
      {/* Background Graphic Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        {/* Abstract gradients */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-blue/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-900/40 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://images.unsplash.com/photo-1558494949-ef526b0042a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

        {/* Speaker Background Images */}
        {/* Left Speaker */}
        <div className="absolute bottom-0 left-0 h-[60%] md:h-[80%] w-1/3 z-0 hidden md:block">
           <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Speaker Background Left" 
            className="w-full h-full object-cover object-top opacity-20 grayscale mix-blend-screen"
            style={{ 
              maskImage: 'linear-gradient(to top right, black 20%, transparent 80%)',
              WebkitMaskImage: 'linear-gradient(to top right, black 20%, transparent 80%)' 
            }}
           />
        </div>
        
        {/* Right Speaker - Height reduced to crop top */}
        <div className="absolute bottom-0 right-0 h-[60%] md:h-[75%] w-1/3 z-0 hidden md:block">
           <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Speaker Background Right" 
            className="w-full h-full object-cover object-top opacity-20 grayscale mix-blend-screen"
            style={{ 
              maskImage: 'linear-gradient(to top left, black 20%, transparent 80%)',
              WebkitMaskImage: 'linear-gradient(to top left, black 20%, transparent 80%)' 
            }}
           />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full mb-6 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Live Webinar</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Ілюзія безпеки — це <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-indigo-400">найдорожча помилка</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Перетворіть кібербезпеку з витратної статті на керований бізнес-процес. 
            Практичний вебінар про автоматизацію захисту.
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10 text-slate-200">
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm">
              <Calendar className="w-5 h-5 text-brand-accent" />
              <span className="font-medium">1 березня</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm">
              <Clock className="w-5 h-5 text-brand-accent" />
              <span className="font-medium">16:00 (Kyiv)</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-sm">
              <MapPin className="w-5 h-5 text-brand-accent" />
              <span className="font-medium">Zoom</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button 
              onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-4 bg-brand-accent hover:bg-blue-600 text-white text-lg font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all transform hover:-translate-y-1"
            >
              ЗАРЕЄСТРУВАТИСЯ
            </button>
          </div>

          {/* Product Logos Placeholder */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col items-center">
            <p className="text-slate-400 text-sm mb-4 uppercase tracking-widest">Продукти в ефірі</p>
            <div className="flex items-center gap-8 md:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2">
                <Database className="w-8 h-8 text-blue-400" />
                <span className="text-xl font-bold text-white">ITS Inventory</span>
              </div>
              <div className="h-8 w-px bg-white/20"></div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-8 h-8 text-green-400" />
                <span className="text-xl font-bold text-white">ITS CSAT</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;