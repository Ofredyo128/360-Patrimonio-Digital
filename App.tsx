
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
import { db, Tour, PaymentRequest } from './services/db';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('pt');
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<{name: string, price: string} | null>(null);

  // Database States initialized from localStorage
  const [dbHeritage, setDbHeritage] = useState<HeritageItem[]>([]);
  const [dbTours, setDbTours] = useState<Tour[]>([]);
  const [dbUsers, setDbUsers] = useState<User[]>([]);
  const [dbPayments, setDbPayments] = useState<PaymentRequest[]>([]);

  // Load Database on Mount
  useEffect(() => {
    setDbHeritage(db.getHeritage());
    setDbTours(db.getTours());
    setDbUsers(db.getUsers());
    setDbPayments(db.getPayments());
  }, []);

  // Sync state changes to localStorage
  useEffect(() => { if (dbHeritage.length > 0) db.setHeritage(dbHeritage); }, [dbHeritage]);
  useEffect(() => { if (dbTours.length > 0) db.setTours(dbTours); }, [dbTours]);
  useEffect(() => { if (dbUsers.length > 0) db.setUsers(dbUsers); }, [dbUsers]);
  useEffect(() => { if (dbPayments.length > 0) db.setPayments(dbPayments); }, [dbPayments]);

  const handleLogin = (credentials: { email: string, pass: string }) => {
    const users = db.getUsers();
    const foundUser = users.find(u => u.email === credentials.email && u.password === credentials.pass);
    
    if (foundUser) {
      // Create a clean user object for the state without password
      const { password, ...safeUser } = foundUser;
      setUser(safeUser as User);
      setActiveTab('home');
      return true;
    }
    return false;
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
    const updatedPayments = dbPayments.map(p => p.id === paymentId ? { ...p, status: 'Aprovado' as const } : p);
    setDbPayments(updatedPayments);

    // Update user subscription in global user list
    const planType = payment.plan.toUpperCase() as PlanType;
    const updatedUsers = dbUsers.map(u => u.id === payment.userId ? {
      ...u,
      subscription: {
        type: planType,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }
    } : u);
    setDbUsers(updatedUsers);

    // If current logged in user is the one getting approved, update current user state
    if (user && user.id === payment.userId) {
      setUser({
        ...user,
        subscription: {
          type: planType,
          expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        }
      });
    }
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
          <div className="max-w-4xl mx-auto px-4 py-20 animate-fade-in">
            <h2 className="text-3xl font-black mb-8 text-gray-900">{lang === 'pt' ? `Painel de ${user.name}` : `${user.name}'s Panel`}</h2>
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
                <button onClick={() => setActiveTab('pricing')} className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 shadow-lg">{lang === 'pt' ? 'Explorar Planos' : 'Explore Plans'}</button>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-400 uppercase text-xs mb-4 tracking-widest">{lang === 'pt' ? 'Dados da Conta' : 'Account Details'}</h3>
                <p className="font-bold text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>
          </div>
        ) : <Login onLogin={handleLogin} />;
      case 'about':
        return (
          <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-fade-in">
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
