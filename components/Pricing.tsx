
import React from 'react';
import { Language, PlanType } from '../types';
import { translations } from '../translations';

interface PricingProps {
  lang: Language;
  onSelect: (name: string, price: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ lang, onSelect }) => {
  const t = translations[lang];

  const plans = [
    {
      type: PlanType.DAILY,
      name: t.planDaily,
      price: '1.500,00',
      features: lang === 'pt' ? ['Acesso 24h a todo acervo', 'Visualização 3D ilimitada', 'Suporte Básico'] : ['24h full access', 'Unlimited 3D viewing', 'Basic Support'],
      color: 'bg-white',
      accent: 'text-gray-900',
      btn: 'border-gray-900 text-gray-900 border-2'
    },
    {
      type: PlanType.MONTHLY,
      name: t.planMonthly,
      price: '3.000,00',
      features: lang === 'pt' ? ['Acesso mensal completo', 'VR Experiences', 'Download de documentos (PDF)', 'Suporte Prioritário'] : ['Full monthly access', 'VR Experiences', 'PDF Downloads', 'Priority Support'],
      color: 'bg-white border-indigo-600 border-2 scale-105 z-10',
      accent: 'text-indigo-600',
      popular: true,
      btn: 'bg-indigo-600 text-white shadow-indigo-200 shadow-xl'
    },
    {
      type: PlanType.ANNUAL,
      name: t.planAnnual,
      price: '27.000,00',
      features: lang === 'pt' ? ['Acesso anual completo', 'Tudo do mensal', 'Convite para eventos físicos', '25% Desconto incluído'] : ['Full annual access', 'Everything in monthly', 'Physical events invite', '25% Discount included'],
      color: 'bg-indigo-900 text-white',
      accent: 'text-indigo-300',
      btn: 'bg-white text-indigo-900 shadow-lg'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">{t.navPricing}</h2>
          <p className="text-gray-600 text-lg">
            {lang === 'pt' ? 'Escolha o plano que melhor se adapta às suas necessidades de exploração e pesquisa.' : 'Choose the plan that best fits your exploration and research needs.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-center">
          {plans.map(plan => (
            <div 
              key={plan.type}
              className={`${plan.color} p-8 rounded-[2.5rem] relative flex flex-col h-full transition-transform hover:-translate-y-2 duration-300 shadow-sm`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                  {lang === 'pt' ? 'Mais Popular' : 'Most Popular'}
                </div>
              )}
              {plan.type === PlanType.ANNUAL && (
                <div className="absolute top-6 right-8 bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  -25% OFF
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-lg font-bold uppercase tracking-widest mb-2 opacity-70">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-sm font-bold opacity-60">Kzs</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <svg className={`w-5 h-5 flex-shrink-0 ${plan.accent}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="opacity-80">{f}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => onSelect(plan.name, plan.price)}
                className={`w-full py-4 rounded-2xl font-bold transition-all active:scale-95 ${plan.btn}`}
              >
                {t.ctaSubscribe}
              </button>
            </div>
          ))}
        </div>
        
        <p className="text-center mt-12 text-sm text-gray-400">
          {lang === 'pt' ? '* Preços em Kwanzas (AOA). Conteúdo gratuito sempre disponível.' : '* Prices in Kwanzas (AOA). Free content always available.'}
        </p>
      </div>
    </section>
  );
};

export default Pricing;
