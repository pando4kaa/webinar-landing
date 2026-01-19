import React from 'react';
import { Target, Users, ShieldAlert, TrendingUp } from 'lucide-react';

const AudienceCard: React.FC<{
  quote: string;
  situation: string;
  role: string;
  solution: string;
  icon: React.ReactNode;
}> = ({ quote, situation, role, solution, icon }) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all hover:border-brand-accent/30 group">
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-slate-100 rounded-lg text-brand-dark group-hover:bg-brand-accent group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="font-bold text-slate-900 text-lg italic">"{quote}"</h3>
    </div>
    
    <div className="mb-4">
      <p className="text-slate-600 text-base leading-relaxed mb-3">
        <span className="font-semibold text-slate-900">Ситуація:</span> {situation}
      </p>
      <div className="inline-block bg-slate-100 px-3 py-1 rounded text-sm font-bold text-slate-700 uppercase tracking-wide mb-3">
        Це про вас: {role}
      </div>
    </div>

    <div className="pt-4 border-t border-slate-100">
      <p className="text-base font-medium text-brand-blue">
        <span className="text-slate-900 font-bold">Що ви отримаєте:</span> {solution}
      </p>
    </div>
  </div>
);

const Audience: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Цей вебінар вирішить ваші задачі, якщо...
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AudienceCard 
            icon={<Target className="w-6 h-6" />}
            quote="Хаос у Excel та страх пропустити загрозу"
            situation="Звіти про активи застарівають миттєво. Ви не бачите 100% мережі і боїтеся, що «забутий» сервер стане точкою входу."
            role="IT Director / Head of Infrastructure / SysAdmin"
            solution="Покроковий план автоматизації інвентаризації та «живу» карту мережі в реальному часі."
          />
          <AudienceCard 
            icon={<Users className="w-6 h-6" />}
            quote="Людський фактор — це бомба сповільненої дії"
            situation="Фаєрволи та EDR не рятують від одного кліку на фішинг. Формальні інструктажі не працюють."
            role="CISO / Security Manager"
            solution="Методику перетворення персоналу на «людський фаєрвол» через регулярні симуляції атак."
          />
          <AudienceCard 
            icon={<ShieldAlert className="w-6 h-6" />}
            quote="Наближається аудит, а даних немає"
            situation="Збір актуальної інформації для ISO 27001/GDPR — це аврал. Тижні на зведення Excel-таблиць."
            role="Compliance Officer / IT Manager"
            solution="Інструмент для автоматичної генерації звітів, який задовольнить аудитора без стресу для команди."
          />
          <AudienceCard 
            icon={<TrendingUp className="w-6 h-6" />}
            quote="Потрібно обґрунтувати бюджет"
            situation="Керівництво бачить кібербезпеку лише як витрати. Складно довести необхідність інвестицій."
            role="CIO / IT Director"
            solution="Готові аргументи та розрахунок ROI: як показати, що запобігання дешевше за ліквідацію наслідків."
          />
        </div>
      </div>
    </section>
  );
};

export default Audience;