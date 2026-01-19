import React from 'react';
import { Gift, FileText } from 'lucide-react';

const Bonus: React.FC = () => {
  return (
    <section id="bonus" className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          <div className="flex-shrink-0 bg-white p-6 rounded-full shadow-2xl">
            <Gift className="w-12 h-12 text-brand-accent" />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              🎁 Бонус для всіх учасників
            </h2>
            <p className="text-blue-100 text-lg mb-6">
              Зареєструйтеся зараз, щоб гарантовано отримати після ефіру:
            </p>
            <div className="bg-white/20 rounded-xl p-4 inline-flex items-center gap-4 text-left">
              <FileText className="w-8 h-8 flex-shrink-0" />
              <div>
                <p className="font-bold text-white">PDF-гайд «Self-Audit»</p>
                <p className="text-sm text-blue-100">Чек-лист для перевірки «сліпих зон» за 15 хвилин.</p>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0">
             <button 
                onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-brand-blue hover:bg-slate-100 px-8 py-3 rounded-full font-bold shadow-lg transition-colors"
             >
                Хочу отримати бонус
             </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Bonus;