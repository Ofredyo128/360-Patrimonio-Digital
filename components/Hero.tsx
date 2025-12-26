
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

const Hero: React.FC<{ lang: Language, onExplore: () => void }> = ({ lang, onExplore }) => {
  const t = translations[lang];

  return (
    <div className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-gray-900">
      <img 
        src="https://picsum.photos/id/10/1920/1080?grayscale" 
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        alt="Heritage background"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
      
      <div className="relative z-10 text-center max-w-4xl px-4">
        <div className="inline-block bg-indigo-600/20 border border-indigo-400/30 text-indigo-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
          Angola 360° Experience
        </div>
        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          {t.heroTitle.split(',').map((part, i) => (
            <span key={i} className={i === 1 ? "gradient-text block" : "block"}>
              {part}
            </span>
          ))}
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          {t.heroSub}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onExplore}
            className="w-full sm:w-auto bg-indigo-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
          >
            {t.ctaExplore}
          </button>
          <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
            Tour Virtual
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
