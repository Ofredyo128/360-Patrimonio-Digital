
import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Tour } from '../services/db';

interface VirtualToursProps {
  lang: Language;
  tours: Tour[];
}

const VirtualTours: React.FC<VirtualToursProps> = ({ lang, tours }) => {
  const [activeTour, setActiveTour] = useState<Tour | null>(null);
  const t = translations[lang];

  if (activeTour) {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col">
        <div className="p-4 bg-gray-900/90 backdrop-blur-md text-white flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-black">360</div>
            <div>
              <h3 className="font-bold text-lg leading-none">{activeTour.title}</h3>
              <p className="text-[10px] text-indigo-400 uppercase font-black tracking-widest mt-1">Imersão Virtual Ativa</p>
            </div>
          </div>
          <button onClick={() => setActiveTour(null)} className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all active:scale-95"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>
        <div className="flex-grow bg-black">
          <iframe src={activeTour.url} className="w-full h-full border-0" allowFullScreen title={activeTour.title} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="mb-16">
        <h2 className="text-5xl font-black mb-6 tracking-tight text-gray-900">{t.nav3D}</h2>
        <p className="text-gray-500 text-lg max-w-2xl leading-relaxed">
          {lang === 'pt' ? 'Aceda a experiências exclusivas em realidade virtual.' : 'Access exclusive virtual reality experiences.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {tours.map(tour => {
          const tourData = t.heritageItems[tour.id] || { title: tour.title, desc: tour.description };
          return (
            <div key={tour.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-md border border-gray-100 hover:shadow-2xl transition-all">
              <div className="relative h-72 overflow-hidden">
                <img src={tour.coverImage} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={tourData.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                   <button onClick={() => setActiveTour(tour)} className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-sm shadow-2xl hover:bg-indigo-50 transition-all">EXPLORAR AGORA</button>
                </div>
                <div className="absolute bottom-8 left-8 right-8 text-white group-hover:opacity-0 transition-opacity duration-300">
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-2 block">VR Experience</span>
                   <h3 className="font-black text-2xl drop-shadow-lg">{tourData.title}</h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VirtualTours;
