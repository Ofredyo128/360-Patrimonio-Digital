
import React, { useState } from 'react';
import { Language, User } from '../types';
import { translations } from '../translations';

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (lang: Language) => void;
  user: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, lang, setLang, user, activeTab, setActiveTab, onLogout }) => {
  const t = translations[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.navHome },
    { id: 'acervos', label: t.navAcervos },
    // Show 3D tab only if logged in and has a subscription
    ...(user?.subscription ? [{ id: 'virtual-tours', label: t.nav3D }] : []),
    { id: 'pricing', label: t.navPricing },
    { id: 'about', label: t.navAbout },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              360
            </div>
            <span className="font-bold text-xl">Património <span className="text-indigo-600">Digital</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-semibold transition-colors ${
                  activeTab === item.id ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as Language)}
              className="bg-transparent text-sm font-medium focus:outline-none border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="pt">PT</option>
              <option value="en">EN</option>
            </select>

            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <button 
                  onClick={() => handleNavClick('user')}
                  className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-indigo-200"
                >
                  {user.name.charAt(0)}
                </button>
                {user.role === 'admin' && (
                  <button onClick={() => handleNavClick('admin')} className="text-xs font-bold text-rose-500 uppercase tracking-widest">{t.navAdmin}</button>
                )}
                <button onClick={onLogout} className="text-xs text-gray-400 hover:text-rose-500">Sair</button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className="hidden md:block bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md active:scale-95"
              >
                {t.navLogin}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 py-4 px-4 space-y-4 animate-fade-in">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left py-2 text-base font-semibold ${
                  activeTab === item.id ? 'text-indigo-600' : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            {!user ? (
              <button
                onClick={() => handleNavClick('login')}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold"
              >
                {t.navLogin}
              </button>
            ) : (
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <button onClick={() => handleNavClick('user')} className="font-bold text-gray-700 block text-left">{user.name}</button>
                  {user.role === 'admin' && <button onClick={() => handleNavClick('admin')} className="text-rose-500 text-xs font-bold uppercase">{t.navAdmin}</button>}
                </div>
                <button onClick={onLogout} className="text-rose-500 font-bold">Sair</button>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold mb-4">360 Património Digital</h3>
            <p className="text-gray-400 text-sm">
              Digitalizando e preservando a rica história de Angola para as gerações futuras através de tecnologia de ponta.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="cursor-pointer hover:text-indigo-400" onClick={() => setActiveTab('acervos')}>Acervos</li>
              <li className="cursor-pointer hover:text-indigo-400" onClick={() => setActiveTab('about')}>Sobre Nós</li>
              {user?.subscription && <li className="cursor-pointer hover:text-indigo-400" onClick={() => setActiveTab('virtual-tours')}>{t.nav3D}</li>}
              <li>Privacidade</li>
              <li>Termos de Uso</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <p className="text-sm text-gray-400">Luanda, Angola</p>
            <p className="text-sm text-gray-400">info@360patrimonio.ao</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
          © 2024 360 Património Digital. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
