import React from 'react';

const StatItem: React.FC<{ number: string; label: string }> = ({ number, label }) => (
  <div className="text-center p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm">
    <div className="text-4xl md:text-5xl font-black text-brand-accent mb-2">{number}</div>
    <div className="text-slate-300 text-sm font-medium uppercase tracking-wide">{label}</div>
  </div>
);

const Trust: React.FC = () => {
  return (
    <section className="py-20 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Чому варто довіряти експертизі IT Specialist</h2>
          <p className="text-slate-400 text-lg">Ми не теоретики. Наша екосистема захищає бізнес у режимі 24/7.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <StatItem number="2 млн+" label="Мережевих компонентів під наглядом" />
          <StatItem number="1400+" label="Завантажень на IBM X-Force" />
          <StatItem number="60+" label="Готових конекторів безпеки" />
          <div className="text-center p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm flex flex-col justify-center">
            <div className="text-xl font-bold text-white mb-2">Enterprise-фокус</div>
            <div className="text-slate-300 text-sm">Адаптовано для Фінтех та Телеком</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;