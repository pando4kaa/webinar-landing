import React, { useState } from 'react';
import { Send } from 'lucide-react';

const Registration: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    position: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
        setSubmitted(true);
    }, 500);
  };

  return (
    <section id="register" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          <div className="md:w-1/2 bg-brand-dark p-10 md:p-12 text-white flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6">Забронюйте місце зараз</h2>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Кількість місць у Zoom-кімнаті обмежена. Реєструйтесь, щоб отримати доступ до ефіру, запис та бонусний PDF-гайд.
            </p>
            <div className="mt-auto">
               <div className="flex items-center gap-4 text-sm text-slate-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Реєстрація відкрита</span>
               </div>
            </div>
          </div>

          <div className="md:w-1/2 p-10 md:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Дякуємо!</h3>
                <p className="text-slate-600">Посилання надіслано на вашу пошту.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Ім'я та Прізвище</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-slate-600 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all"
                    placeholder="Іван Іваненко"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Робочий Email</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-slate-600 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all"
                    placeholder="ivan@company.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Компанія</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 text-slate-600 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all"
                    placeholder="Назва вашої компанії"
                    value={formData.company}
                    onChange={e => setFormData({...formData, company: e.target.value})}
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-brand-accent hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-95"
                >
                  ЗАРЕЄСТРУВАТИСЯ
                </button>
                <p className="text-xs text-center text-slate-400 mt-4">
                  Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Registration;