
import React, { useState, useEffect } from 'react';
import { Language, User, PlanType, HeritageItem } from './types';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Acervos from './components/Acervos';
import Pricing from './components/Pricing';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import PaymentModal from './components/PaymentModal';
import VirtualTours from './components/VirtualTours';
import { initialHeritage, initialTours, initialUsers, initialPayments, Tour, PaymentRequest } from './services/db';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('pt');
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<{name: string, price: string} | null>(null);

  // Database State
  const [dbHeritage, setDbHeritage] = useState<HeritageItem[]>(initialHeritage);
  const [dbTours, setDbTours] = useState<Tour[]>(initialTours);
  const [dbUsers, setDbUsers] = useState<User[]>(initialUsers);
  const [dbPayments, setDbPayments] = useState<PaymentRequest[]>(initialPayments);

  const handleLogin = (role: 'user' | 'admin') => {
    const foundUser = dbUsers.find(u => u.role === role);
    if (foundUser) {
      setUser(foundUser);
    } else {
      // Fallback for demo
      setUser({
        id: Math.random().toString(),
        name: role === 'admin' ? 'Admin Demo' : 'User Demo',
        email: role === 'admin' ? 'admin@demo.ao' : 'user@demo.ao',
        role: role
      });
    }
    setActiveTab('home');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('home');
  };

  const handleAddPaymentRequest = (planName: string, amount: string) => {
    if (!user) return;
    const newPayment: PaymentRequest = {
      id: 'p' + Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      plan: planName,
      date: new Date().toISOString().split('T')[0],
      amount: amount,
      status: 'Pendente',
      proofUrl: 'https://images.unsplash.com/photo-1554224155-169641357599?auto=format&fit=crop&q=80&w=400'
    };
    setDbPayments(prev => [newPayment, ...prev]);
  };

  const handleApprovePayment = (paymentId: string) => {
    const payment = dbPayments.find(p => p.id === paymentId);
    if (!payment) return;

    // Update payment status
    setDbPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status: 'Aprovado' } : p));

    // Update user subscription
    const planType = payment.plan.toUpperCase() as PlanType;
    setDbUsers(prev => prev.map(u => u.id === payment.userId ? {
      ...u,
      subscription: {
        type: planType,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // +30 days
      }
    } : u));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero lang={lang} onExplore={() => setActiveTab('acervos')} />
            <Acervos lang={lang} items={dbHeritage} />
            <Pricing lang={lang} onSelect={(name, price) => setSelectedPlan({ name, price })} />
          </>
        );
      case 'acervos':
        return <Acervos lang={lang} items={dbHeritage} />;
      case 'virtual-tours':
        return user?.subscription ? <VirtualTours lang={lang} tours={dbTours} /> : <Pricing lang={lang} onSelect={(name, price) => setSelectedPlan({ name, price })} />;
      case 'pricing':
        return <Pricing lang={lang} onSelect={(name, price) => setSelectedPlan({ name, price })} />;
      case 'admin':
        return user?.role === 'admin' ? (
          <AdminDashboard 
            lang={lang} 
            heritage={dbHeritage} 
            setHeritage={setDbHeritage}
            tours={dbTours}
            setTours={setDbTours}
            users={dbUsers}
            payments={dbPayments}
            onApprovePayment={handleApprovePayment}
          />
        ) : <Login onLogin={handleLogin} />;
      case 'user':
        return user ? (
          <div className="max-w-4xl mx-auto px-4 py-20">
            <h2 className="text-3xl font-bold mb-8">{lang === 'pt' ? `Olá, ${user.name}` : `Hello, ${user.name}`}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-400 uppercase text-xs mb-4 tracking-widest">{lang === 'pt' ? 'Minha Subscrição' : 'My Subscription'}</h3>
                {user.subscription ? (
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-black text-indigo-600">{user.subscription.type}</p>
                      <p className="text-sm text-gray-500">{lang === 'pt' ? 'Expira em:' : 'Expires at:'} {user.subscription.expiryDate}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500">{lang === 'pt' ? 'Nenhuma subscrição ativa.' : 'No active subscription.'}</p>
                )}
                <button onClick={() => setActiveTab('pricing')} className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700">{lang === 'pt' ? 'Explorar Planos' : 'Explore Plans'}</button>
              </div>
            </div>
          </div>
        ) : <Login onLogin={handleLogin} />;
      case 'about':
        return (
          <div className="max-w-4xl mx-auto px-4 py-20 text-center">
            <h2 className="text-5xl font-black mb-10 gradient-text">{lang === 'pt' ? 'Sobre o 360 Património' : 'About 360 Heritage'}</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed text-left max-w-2xl mx-auto">
              <p>{lang === 'pt' ? 
                'O 360 Património Digital é um projecto ambicioso que nasceu do desejo de preservar e democratizar o acesso à cultura e história de Angola.' : 
                '360 Digital Heritage is an ambitious project born from the desire to preserve and democratize access to Angola\'s culture and history.'}</p>
              <p>{lang === 'pt' ? 
                'Utilizamos tecnologias de ponta como fotogrametria, scanners laser de alta resolução e virtualização 3D para criar gémeos digitais de monumentos históricos e documentos raros do nosso acervo nacional.' : 
                'We use cutting-edge technologies like photogrammetry, high-resolution laser scanners, and 3D virtualization to create digital twins of historical monuments and rare documents from our national archive.'}</p>
            </div>
          </div>
        );
      case 'login':
        return <Login onLogin={handleLogin} />;
      default:
        return <Hero lang={lang} onExplore={() => setActiveTab('acervos')} />;
    }
  };

  return (
    <Layout 
      lang={lang} 
      setLang={setLang} 
      user={user} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      onLogout={handleLogout}
    >
      {renderContent()}
      {selectedPlan && (
        <PaymentModal 
          lang={lang} 
          onClose={() => setSelectedPlan(null)} 
          planName={selectedPlan.name} 
          planPrice={selectedPlan.price}
          onSubmitProof={(amount) => {
            handleAddPaymentRequest(selectedPlan.name, amount);
            setSelectedPlan(null);
          }}
        />
      )}
    </Layout>
  );
};

export default App;
