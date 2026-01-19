import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const ProgramItem: React.FC<{
  number: string;
  title: string;
  description: string;
}> = ({ number, title, description }) => (
  <div className="flex gap-6 relative">
    <div className="flex-shrink-0">
      <div className="w-12 h-12 rounded-full bg-brand-dark text-white flex items-center justify-center font-bold text-xl border-4 border-slate-100 shadow-sm z-10 relative">
        {number}
      </div>
      {number !== "03" && <div className="absolute top-12 left-6 w-0.5 h-full bg-slate-200 -z-0"></div>}
    </div>
    <div className="pb-12">
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  </div>
);

const Program: React.FC = () => {
  return (
    <section id="program" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Програма вебінару
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              За 60 хвилин ми розберемо реальні кейси та інструменти, які змінюють підхід до безпеки. Ніякої води — тільки практика.
            </p>
            <div className="bg-brand-light p-8 rounded-2xl border border-blue-100">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-green-500" />
                Що ви отримаєте після ефіру:
              </h4>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2"></span>
                  Чіткий алгоритм автоматизації інвентаризації.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2"></span>
                  Розуміння, як побудувати Human Firewall.
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2"></span>
                  Чек-лист готовності до аудиту.
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:w-1/2">
            <ProgramItem 
              number="01"
              title="Кінець епохи Excel та «сліпих зон»"
              description="Дізнаєтесь, як ITS Inventory автоматично виявляє 100% активів у мережі (включно з VM та BYOD) і знаходить «пристрої-невидимки», що відкривають двері хакерам."
            />
            <ProgramItem 
              number="02"
              title="Перехід від теорії до Human Firewall"
              description="Чому формальні інструктажі не працюють. Демонстрація ITS CSAT: як запустити безпечну симуляцію фішингу та виявити реальний рівень вразливості команди."
            />
            <ProgramItem 
              number="03"
              title="Готовність до аудиту та оптимізація витрат"
              description="Як актуальний реєстр активів та звіти про навчання закривають вимоги ISO 27001/GDPR без авралів, а контроль ПЗ допомагає уникнути витрат на зайві ліцензії."
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Program;