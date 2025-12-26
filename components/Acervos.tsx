
import React, { useState } from 'react';
import { HeritageItem, Language } from '../types';
import { translations } from '../translations';
import { getHeritageContext } from '../services/gemini';

interface AcervosProps {
  lang: Language;
  items: HeritageItem[];
}

const DetailedModal: React.FC<{ item: HeritageItem, lang: Language, onClose: () => void }> = ({ item, lang, onClose }) => {
  const t = translations[lang];
  const itemData = t.heritageItems[item.id] || { title: item.title, desc: item.description };
  const isMonument = item.category === 'monument';

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-scale-up max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 bg-white shadow-md hover:bg-gray-100 p-2 rounded-full transition-colors">
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="flex flex-col md:flex-row h-full">
          <div className="md:w-1/2 bg-gray-100 min-h-[400px]">
            <img src={item.imageUrl} className="w-full h-full object-cover" alt={itemData.title} />
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
            <div className="mb-6">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{isMonument ? t.filterMonuments : t.filterDocuments}</span>
              <h2 className="text-3xl font-black text-gray-900 mt-2">{itemData.title}</h2>
              {item.year && <p className="text-gray-400 font-bold text-lg">{item.year}</p>}
            </div>

            <div className="space-y-6 text-gray-600 flex-grow">
              <p className="leading-relaxed text-lg">{itemData.desc}</p>
              
              <div className="grid grid-cols-1 gap-4 border-t border-gray-100 pt-6">
                {(itemData.location || item.location) && (
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <div>
                      <p className="text-xs font-bold uppercase text-gray-400">{t.labelLocation}</p>
                      <p className="text-sm font-semibold text-gray-800">{itemData.location || item.location}</p>
                    </div>
                  </div>
                )}
                {!isMonument && (
                  <>
                    {(itemData.conservation || item.conservationSite) && (
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2" /></svg>
                        <div>
                          <p className="text-xs font-bold uppercase text-gray-400">{t.labelConservation}</p>
                          <p className="text-sm font-semibold text-gray-800">{itemData.conservation || item.conservationSite}</p>
                        </div>
                      </div>
                    )}
                    {item.publicationDate && (
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <div>
                          <p className="text-xs font-bold uppercase text-gray-400">{t.labelPubDate}</p>
                          <p className="text-sm font-semibold text-gray-800">{item.publicationDate}</p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HeritageCard: React.FC<{ item: HeritageItem, lang: Language }> = ({ item, lang }) => {
  const [aiInfo, setAiInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const t = translations[lang];
  const itemData = t.heritageItems[item.id] || { title: item.title, desc: item.description };

  const handleAiAsk = async () => {
    setLoading(true);
    const context = await getHeritageContext(itemData.title, lang);
    setAiInfo(context);
    setLoading(false);
  };

  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all group flex flex-col h-full">
        <div className="relative h-60 overflow-hidden bg-gray-200">
          <img 
            src={item.imageUrl} 
            alt={itemData.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 right-4">
            {item.isPaid ? (
              <span className="bg-indigo-600/90 backdrop-blur text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 uppercase tracking-wider">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"/></svg>
                {t.premiumBadge}
              </span>
            ) : (
              <span className="bg-emerald-500/90 backdrop-blur text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider">{t.freeBadge}</span>
            )}
          </div>
        </div>
        <div className="p-7 flex-grow flex flex-col">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
              {item.category === 'monument' ? t.filterMonuments : t.filterDocuments}
            </span>
            {item.year && <span className="text-xs text-gray-400 font-bold">{item.year}</span>}
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{itemData.title}</h3>
          <p className="text-gray-500 text-sm mb-6 flex-grow line-clamp-2 leading-relaxed">{itemData.desc}</p>
          
          <div className="flex gap-3 mt-auto">
            <button 
              onClick={() => setShowDetail(true)}
              className="flex-1 bg-gray-900 text-white py-3 rounded-2xl font-bold text-sm hover:bg-black hover:shadow-lg transition-all"
            >
              {item.category === 'monument' ? t.btnKnowMore : t.btnReadDoc}
            </button>
            <button 
              onClick={handleAiAsk}
              disabled={loading}
              className="w-12 h-12 border border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 hover:bg-indigo-50 transition-all disabled:opacity-50"
            >
              {loading ? <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div> : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
            </button>
          </div>
          {aiInfo && <p className="mt-4 p-4 bg-indigo-50 rounded-xl text-xs text-indigo-800 leading-relaxed italic border border-indigo-100">{aiInfo}</p>}
        </div>
      </div>
      {showDetail && <DetailedModal item={item} lang={lang} onClose={() => setShowDetail(false)} />}
    </>
  );
};

const Acervos: React.FC<AcervosProps> = ({ lang, items }) => {
  const [filter, setFilter] = useState('all');
  const t = translations[lang];

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div className="max-w-xl">
          <h2 className="text-5xl font-black mb-6 tracking-tight text-gray-900">{t.navAcervos}</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {lang === 'pt' ? 'Explore o acervo histórico digitalizado.' : 'Explore the digitized historical collection.'}
          </p>
        </div>
        <div className="flex gap-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
          {['all', 'monument', 'document'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-8 py-3 rounded-xl text-sm font-bold capitalize transition-all ${filter === f ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              {f === 'all' ? t.filterAll : f === 'monument' ? t.filterMonuments : t.filterDocuments}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredItems.map(item => (
          <HeritageCard key={item.id} item={item} lang={lang} />
        ))}
      </div>
    </section>
  );
};

export default Acervos;
