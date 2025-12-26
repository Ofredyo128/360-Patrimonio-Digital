
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { translations } from '../translations';
import { Language, HeritageItem, User } from '../types';
import { Tour, PaymentRequest } from '../services/db';

interface AdminDashboardProps {
  lang: Language;
  heritage: HeritageItem[];
  setHeritage: React.Dispatch<React.SetStateAction<HeritageItem[]>>;
  tours: Tour[];
  setTours: React.Dispatch<React.SetStateAction<Tour[]>>;
  users: User[];
  payments: PaymentRequest[];
  onApprovePayment: (id: string) => void;
}

const STATS_DATA = [
  { name: 'Jan', users: 400, subs: 240 },
  { name: 'Fev', users: 300, subs: 139 },
  { name: 'Mar', users: 600, subs: 980 },
  { name: 'Abr', users: 800, subs: 390 },
  { name: 'Mai', users: 1200, subs: 480 },
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  lang, heritage, setHeritage, tours, setTours, users, payments, onApprovePayment 
}) => {
  const [activeTab, setActiveTab] = useState('stats');
  const [financeSubTab, setFinanceSubTab] = useState<'pricing' | 'approvals'>('approvals');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [viewingProof, setViewingProof] = useState<string | null>(null);
  const t = translations[lang];

  const handleSaveHeritage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newItem: Partial<HeritageItem> = {
      id: editingItem?.id || Math.random().toString(36).substr(2, 9),
      title: formData.get('title') as string,
      category: formData.get('category') as 'monument' | 'document',
      description: formData.get('description') as string,
      imageUrl: editingItem?.imageUrl || 'https://images.unsplash.com/photo-1590059530462-8e10d655060f',
      isPaid: formData.get('isPaid') === 'on',
    };

    if (editingItem) {
      setHeritage(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...newItem } as HeritageItem : item));
    } else {
      setHeritage(prev => [...prev, newItem as HeritageItem]);
    }
    setEditingItem(null);
    setIsAdding(false);
  };

  const renderStats = () => (
    <div className="animate-fade-in space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Utilizadores', value: users.length.toString(), change: '+12%', color: 'text-indigo-600' },
          { label: 'Subscritores Ativos', value: users.filter(u => u.subscription).length.toString(), change: '+8%', color: 'text-emerald-600' },
          { label: 'Receita Total (Kzs)', value: '2.5M', change: '+24%', color: 'text-rose-600' },
          { label: 'Acervos Digitais', value: heritage.length.toString(), change: '+15', color: 'text-amber-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 transition-hover hover:shadow-md">
            <p className="text-xs font-bold text-gray-400 uppercase mb-1 tracking-wider">{stat.label}</p>
            <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-96">
          <h3 className="font-bold mb-6 text-gray-800">Crescimento de Utilizadores</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={STATS_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="users" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderHeritageManager = () => (
    <div className="space-y-8 animate-fade-in">
      {!isAdding && !editingItem ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 flex items-center justify-between border-b border-gray-50">
            <h3 className="text-xl font-bold">{t.adminHeritageList}</h3>
            <button onClick={() => setIsAdding(true)} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">+ {t.adminAddHeritage}</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Item</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Categoria</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Acesso</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {heritage.map((item, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-5 font-bold text-gray-900">{item.title}</td>
                    <td className="px-8 py-5 text-sm text-gray-500 uppercase">{item.category}</td>
                    <td className="px-8 py-5">
                       <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${item.isPaid ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>{item.isPaid ? 'Premium' : 'Livre'}</span>
                    </td>
                    <td className="px-8 py-5">
                      <button onClick={() => setEditingItem(item)} className="text-indigo-600 font-bold text-sm hover:underline">Editar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-fade-in max-w-4xl mx-auto">
          <h3 className="text-2xl font-black mb-8">{editingItem ? t.adminEditHeritage : t.adminAddHeritage}</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSaveHeritage}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Título</label>
              <input name="title" type="text" defaultValue={editingItem?.title} required className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 ring-indigo-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Categoria</label>
              <select name="category" defaultValue={editingItem?.category} className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 outline-none">
                <option value="monument">{t.filterMonuments}</option>
                <option value="document">{t.filterDocuments}</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Descrição</label>
              <textarea name="description" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 h-32 outline-none" defaultValue={editingItem?.description}></textarea>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" name="isPaid" defaultChecked={editingItem?.isPaid} />
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Conteúdo Pago (Premium)</label>
            </div>
            <div className="md:col-span-2 flex gap-4 pt-6">
               <button type="submit" className="bg-indigo-600 text-white px-10 py-3 rounded-2xl font-bold shadow-xl shadow-indigo-100">Guardar</button>
               <button type="button" onClick={() => { setIsAdding(false); setEditingItem(null); }} className="bg-gray-100 text-gray-600 px-10 py-3 rounded-2xl font-bold">Cancelar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );

  const renderTourManager = () => (
    <div className="space-y-8 animate-fade-in">
      {!isAdding && !editingItem ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 flex items-center justify-between border-b border-gray-50">
            <h3 className="text-xl font-bold">{t.adminTourList}</h3>
            <button onClick={() => setIsAdding(true)} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">+ {t.adminAddTour}</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Experiência VR</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {tours.map((tour, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-5 font-bold text-gray-900">{tour.title}</td>
                    <td className="px-8 py-5">
                      <button onClick={() => setEditingItem(tour)} className="text-indigo-600 font-bold text-sm hover:underline">Editar 3D</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-fade-in max-w-2xl mx-auto">
          <h3 className="text-2xl font-black mb-8">{editingItem ? t.adminEditTour : t.adminAddTour}</h3>
          <form className="space-y-6" onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const newTour: Tour = {
              id: editingItem?.id || Math.random().toString(36).substr(2, 9),
              title: formData.get('title') as string,
              url: formData.get('url') as string,
              description: '',
              coverImage: editingItem?.coverImage || 'https://images.unsplash.com/photo-1590059530462-8e10d655060f'
            };
            if (editingItem) setTours(prev => prev.map(t => t.id === editingItem.id ? newTour : t));
            else setTours(prev => [...prev, newTour]);
            setEditingItem(null); setIsAdding(false);
          }}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.tourTitleLabel}</label>
              <input name="title" type="text" defaultValue={editingItem?.title} required className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.tourUrlLabel}</label>
              <input name="url" type="url" defaultValue={editingItem?.url} required className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 outline-none" placeholder="https://..." />
            </div>
            <div className="flex gap-4 pt-6">
               <button type="submit" className="bg-indigo-600 text-white px-10 py-3 rounded-2xl font-bold shadow-xl">Guardar</button>
               <button type="button" onClick={() => { setIsAdding(false); setEditingItem(null); }} className="bg-gray-100 text-gray-600 px-10 py-3 rounded-2xl font-bold">Cancelar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
      <div className="p-8 border-b border-gray-50">
        <h3 className="text-xl font-bold">{t.adminManageUsers}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Utilizador</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Plano</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-8 py-5">
                  <p className="font-bold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                </td>
                <td className="px-8 py-5 text-sm font-bold text-indigo-600">{user.subscription?.type || 'Nenhum'}</td>
                <td className="px-8 py-5">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${user.subscription ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'}`}>
                    {user.subscription ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderApprovals = () => (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
      <div className="p-8 border-b border-gray-50">
        <h3 className="text-xl font-bold text-gray-900">{t.adminPendingPayments}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Utilizador</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Plano / Valor</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {payments.map(payment => (
              <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-8 py-5">
                   <p className="font-bold text-gray-900">{payment.userName}</p>
                   <p className="text-xs text-gray-400">{payment.userEmail}</p>
                </td>
                <td className="px-8 py-5">
                   <p className="text-sm font-bold text-indigo-600">{payment.plan}</p>
                   <p className="text-xs font-medium text-gray-400">{payment.amount} Kzs</p>
                </td>
                <td className="px-8 py-5">
                   <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${payment.status === 'Aprovado' ? 'bg-emerald-100 text-emerald-600' : payment.status === 'Rejeitado' ? 'bg-rose-100 text-rose-500' : 'bg-amber-100 text-amber-600'}`}>
                     {payment.status}
                   </span>
                </td>
                <td className="px-8 py-5">
                   <div className="flex gap-4">
                     <button onClick={() => setViewingProof(payment.proofUrl)} className="text-xs font-bold text-indigo-600 hover:underline">{t.adminViewProof}</button>
                     {payment.status === 'Pendente' && (
                       <button onClick={() => onApprovePayment(payment.id)} className="text-xs font-bold text-emerald-600 hover:underline">{t.adminApprove}</button>
                     )}
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h2 className="text-4xl font-black text-gray-900">{t.navAdmin}</h2>
          <p className="text-gray-500 text-lg">Central de administração do Património Digital.</p>
        </div>
        <div className="flex gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto max-w-full">
           {['stats', 'content', 'tours', 'users', 'finance'].map(tab => (
             <button key={tab} onClick={() => { setActiveTab(tab); setEditingItem(null); setIsAdding(false); }} className={`px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
           ))}
        </div>
      </div>

      {activeTab === 'stats' && renderStats()}
      {activeTab === 'content' && renderHeritageManager()}
      {activeTab === 'tours' && renderTourManager()}
      {activeTab === 'users' && renderUsers()}
      {activeTab === 'finance' && (
        <div className="space-y-10">
           <div className="flex gap-4 border-b border-gray-200">
             <button onClick={() => setFinanceSubTab('approvals')} className={`pb-4 px-4 text-sm font-bold transition-all ${financeSubTab === 'approvals' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-400'}`}>{t.adminPendingPayments}</button>
           </div>
           {financeSubTab === 'approvals' && renderApprovals()}
        </div>
      )}

      {viewingProof && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setViewingProof(null)}></div>
           <div className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-scale-up">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h4 className="font-bold text-gray-900">Comprovativo de Pagamento</h4>
                <button onClick={() => setViewingProof(null)} className="text-gray-400"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
              </div>
              <div className="p-8 bg-gray-50 flex justify-center"><img src={viewingProof} className="max-h-[70vh] rounded-xl shadow-lg" alt="Proof" /></div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
