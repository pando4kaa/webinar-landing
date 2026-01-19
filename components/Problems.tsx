import React from 'react';
import { FileWarning, UserX, LayoutGrid } from 'lucide-react';

const ProblemCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  problem: string;
  consequence: string;
}> = ({ icon, title, problem, consequence }) => (
  <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 hover:shadow-xl transition-shadow group">
    <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors text-brand-blue">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
    <div className="mb-4">
      <span className="text-sm font-bold text-red-500 uppercase tracking-wide">Проблема</span>
      <p className="text-slate-600 text-base mt-1 leading-relaxed">{problem}</p>
    </div>
    <div className="pt-4 border-t border-slate-100">
      <span className="text-sm font-bold text-slate-400 uppercase tracking-wide">Наслідок</span>
      <p className="text-slate-700 font-medium text-base mt-1">{consequence}</p>
    </div>
  </div>
);

const Problems: React.FC = () => {
  return (
    <section id="problems" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Чому кібербезпека стає <span className="text-brand-accent">нічним кошмаром?</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Три головні причини, через які компанії втрачають контроль над власною інфраструктурою.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProblemCard 
            icon={<FileWarning className="w-8 h-8" />}
            title="Неповнота даних про активи"
            problem="Швидкість змін в IT випереджає можливості ручного обліку. Нові віртуальні машини, тестові середовища та BYOD пристрої залишаються поза увагою Excel-реєстрів."
            consequence="Виникають «сліпі зони» — активи без оновлень безпеки, що стають відкритими дверима для хакерів."
          />
          <ProblemCard 
            icon={<UserX className="w-8 h-8" />}
            title="Соціальна інженерія"
            problem="Зловмисники атакують людей, а не «залізо». Формальні інструктажі раз на рік не дають навичок розпізнавання сучасного фішингу."
            consequence="Співробітники ненавмисно надають доступ до внутрішніх систем. Без практичних тренувань ризик є неконтрольованим."
          />
          <ProblemCard 
            icon={<LayoutGrid className="w-8 h-8" />}
            title="Фрагментація управління"
            problem="Активи в Excel, інциденти в чатах, навчання «для галочки». Відсутня єдина картина стану безпеки компанії."
            consequence="Збільшений час реакції на інциденти та хаос при підготовці до аудитів (ISO, GDPR). Дорогі фахівці займаються рутиною замість стратегії."
          />
        </div>
      </div>
    </section>
  );
};

export default Problems;