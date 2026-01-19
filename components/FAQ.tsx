import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200">
      <button 
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-slate-800">{question}</span>
        {isOpen ? <ChevronUp className="text-brand-accent" /> : <ChevronDown className="text-slate-400" />}
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 pb-6' : 'max-h-0'}`}
      >
        <p className="text-slate-600">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Відповіді на часті запитання</h2>
        
        <div className="bg-slate-50 rounded-2xl p-6 md:p-8 shadow-sm">
          <FAQItem 
            question="Чи буде запис вебінару?" 
            answer="Так, запис буде надіслано всім зареєстрованим учасникам на email протягом доби після ефіру. Але тільки учасники онлайн зможуть задати питання спікерам."
          />
          <FAQItem 
            question="Скільки коштує участь?" 
            answer="Участь у вебінарі безкоштовна за умови попередньої реєстрації."
          />
          <FAQItem 
            question="Як приєднатися до трансляції?" 
            answer="Посилання на Zoom-кімнату прийде вам на пошту одразу після реєстрації та нагадуванням за годину до початку."
          />
           <FAQItem 
            question="Чи підходить цей вебінар для малого бізнесу?" 
            answer="Так, принципи кібергігієни універсальні. Проте інструменти ITS Inventory та CSAT найбільшу користь приносять компаніям від 50+ робочих місць."
          />
        </div>
      </div>
    </section>
  );
};

export default FAQ;