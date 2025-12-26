
import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface PaymentModalProps {
  lang: Language;
  onClose: () => void;
  planName: string;
  planPrice: string;
  onSubmitProof: (amount: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ lang, onClose, planName, planPrice, onSubmitProof }) => {
  const t = translations[lang];
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call and save to "database"
    setTimeout(() => {
      onSubmitProof(planPrice);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 animate-scale-up">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {isSuccess ? (
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">{t.paymentSuccess}</h3>
            <button onClick={onClose} className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold">{t.close}</button>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-black text-gray-900 mb-2">{t.paymentTitle}</h2>
              <p className="text-gray-500">{t.paymentSubtitle}</p>
            </div>

            <div className="bg-indigo-50 p-6 rounded-3xl mb-8 border border-indigo-100 text-sm">
              <h4 className="font-bold text-indigo-600 uppercase tracking-widest mb-4">{t.bankDetails}</h4>
              <p>{t.bankName}</p>
              <p>{t.accountNumber}</p>
              <p className="break-all">{t.iban}</p>
            </div>

            <div className="flex justify-between items-center mb-8 border-t border-b border-gray-100 py-4">
               <div><p className="text-xs font-bold text-gray-400 uppercase">Plano</p><p className="font-bold text-gray-900">{planName}</p></div>
               <div className="text-right"><p className="text-xs font-bold text-gray-400 uppercase">Total</p><p className="font-bold text-indigo-600">{planPrice} Kzs</p></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">{t.uploadProof}</label>
                <input type="file" required accept="image/*,application/pdf" className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200 cursor-pointer" />
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl disabled:opacity-50 transition-all">
                {isSubmitting ? 'A enviar...' : t.submitPayment}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
