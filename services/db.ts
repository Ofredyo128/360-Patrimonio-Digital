
import { HeritageItem, User, PlanType } from '../types';

export interface PaymentRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  plan: string;
  date: string;
  amount: string;
  status: 'Pendente' | 'Aprovado' | 'Rejeitado';
  proofUrl: string;
}

export interface Tour {
  id: string;
  title: string;
  url: string;
  description: string;
  coverImage: string;
}

const DB_KEYS = {
  HERITAGE: '360_heritage_db',
  TOURS: '360_tours_db',
  USERS: '360_users_db',
  PAYMENTS: '360_payments_db'
};

// Initial Data Seed
const initialHeritage: HeritageItem[] = [
  { id: '1', title: 'Fortaleza de São Miguel', category: 'monument', isPaid: true, description: 'Símbolo histórico de Luanda.', imageUrl: 'https://images.unsplash.com/photo-1590059530462-8e10d655060f?auto=format&fit=crop&q=80&w=800', year: '1576', location: 'Luanda' },
  { id: '2', title: 'Constituição de Angola', category: 'document', isPaid: true, description: 'Lei Fundamental da República.', imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800', year: '2010', publicationDate: '2010', conservationSite: 'Arquivo Nacional' },
  { id: '4', title: 'Palácio de Ferro', category: 'monument', isPaid: true, description: 'Estrutura atribuída a Gustave Eiffel.', imageUrl: 'https://live.staticflickr.com/65535/51296720510_39d48b1bc7_b.jpg', year: '1890', location: 'Luanda' },
  { id: '5', title: 'Cristo Rei (Lubango)', category: 'monument', isPaid: false, description: 'Estátua icónica na Huíla.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Cristo_Rei_Lubango.jpg', year: '1957', location: 'Lubango' },
];

const initialTours: Tour[] = [
  {
    id: 'tour-1',
    title: 'Museu Nacional da Escravatura',
    url: 'https://www.theasys.io/viewer/AkdQcdmebO9Spfa8qTbgWy9UzAKTqG/',
    description: 'Imersão na memória da escravatura.',
    coverImage: 'https://images.unsplash.com/photo-1590059530462-8e10d655060f?auto=format&fit=crop&q=80&w=800'
  }
];

// O ADMINISTRADOR OFICIAL
const initialUsers: (User & { password?: string })[] = [
  { 
    id: 'admin-1', 
    name: 'Ofredyo (Admin)', 
    email: 'ofredyo128@gmail.com', 
    role: 'admin',
    password: '130917' // Em produção real, isto seria encriptado
  },
  { 
    id: 'u2', 
    name: 'João Manuel', 
    email: 'joao@bwe.com', 
    role: 'user', 
    password: 'user123',
    subscription: { type: PlanType.MONTHLY, expiryDate: '2024-12-31' } 
  },
];

const initialPayments: PaymentRequest[] = [];

// Database Controller
export const db = {
  getHeritage: (): HeritageItem[] => {
    const data = localStorage.getItem(DB_KEYS.HERITAGE);
    if (!data) {
      localStorage.setItem(DB_KEYS.HERITAGE, JSON.stringify(initialHeritage));
      return initialHeritage;
    }
    return JSON.parse(data);
  },
  setHeritage: (data: HeritageItem[]) => localStorage.setItem(DB_KEYS.HERITAGE, JSON.stringify(data)),

  getTours: (): Tour[] => {
    const data = localStorage.getItem(DB_KEYS.TOURS);
    if (!data) {
      localStorage.setItem(DB_KEYS.TOURS, JSON.stringify(initialTours));
      return initialTours;
    }
    return JSON.parse(data);
  },
  setTours: (data: Tour[]) => localStorage.setItem(DB_KEYS.TOURS, JSON.stringify(data)),

  getUsers: (): (User & { password?: string })[] => {
    const data = localStorage.getItem(DB_KEYS.USERS);
    if (!data) {
      localStorage.setItem(DB_KEYS.USERS, JSON.stringify(initialUsers));
      return initialUsers;
    }
    return JSON.parse(data);
  },
  setUsers: (data: User[]) => localStorage.setItem(DB_KEYS.USERS, JSON.stringify(data)),

  getPayments: (): PaymentRequest[] => {
    const data = localStorage.getItem(DB_KEYS.PAYMENTS);
    if (!data) {
      localStorage.setItem(DB_KEYS.PAYMENTS, JSON.stringify(initialPayments));
      return initialPayments;
    }
    return JSON.parse(data);
  },
  setPayments: (data: PaymentRequest[]) => localStorage.setItem(DB_KEYS.PAYMENTS, JSON.stringify(data))
};
