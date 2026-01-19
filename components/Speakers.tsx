import React from 'react';
import { Linkedin } from 'lucide-react';

const Speakers: React.FC = () => {
  return (
    <section id="speakers" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Експерти ефіру</h2>
          <p className="text-slate-400 text-lg">Люди, які створюють та впроваджують екосистему IT Specialist.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Speaker 1 */}
          <div className="bg-slate-800 rounded-2xl overflow-hidden hover:bg-slate-750 transition-colors border border-slate-700 flex flex-col md:flex-row">
            <div className="md:w-2/5 h-64 md:h-auto bg-slate-700 relative">
               <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Павло Чубай" 
                className="w-full h-full object-cover object-top mix-blend-normal transition-all"
               />
            </div>
            <div className="p-6 md:w-3/5 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-1">Павло Чубай</h3>
              <p className="text-brand-accent font-medium mb-4">Head of Product (ITS Inventory)</p>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                Знає все про життєвий цикл IT-активів. На вебінарі покаже, як перетворити інвентаризацію з нудної рутини на інструмент стратегічного планування та економії.
              </p>
              <div className="flex gap-2">
                 <Linkedin className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Speaker 2 */}
          <div className="bg-slate-800 rounded-2xl overflow-hidden hover:bg-slate-750 transition-colors border border-slate-700 flex flex-col md:flex-row">
            <div className="md:w-2/5 h-64 md:h-auto bg-slate-700 relative">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Олександр Семенченко" 
                className="w-full h-full object-cover object-top mix-blend-normal transition-all"
               />
            </div>
            <div className="p-6 md:w-3/5 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-1">Олександр Семенченко</h3>
              <p className="text-brand-accent font-medium mb-4">Security Awareness Specialist</p>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                Розробляє сценарії соціальної інженерії. Пояснить психологію користувачів і чому навіть IT-фахівці клікають на фішинг.
              </p>
              <div className="flex gap-2">
                 <Linkedin className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Speakers;