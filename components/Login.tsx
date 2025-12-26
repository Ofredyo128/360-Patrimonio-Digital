
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (credentials: { email: string, pass: string }) => boolean;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (isRegister) {
      // No protótipo, o registo apenas mostra um erro pois não estamos a gravar novos utilizadores dinamicamente sem admin
      setError('O registo automático está desativado temporariamente. Contacte o administrador.');
      return;
    }

    const success = onLogin({ email, pass });
    if (!success) {
      setError('Credenciais inválidas. Verifique o email e palavra-passe.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6 shadow-lg rotate-3">
            360
          </div>
          <h2 className="text-3xl font-black mb-2 text-gray-900">{isRegister ? 'Criar Conta' : 'Iniciar Sessão'}</h2>
          <p className="text-gray-500 text-sm">Painel de Acesso ao Património Nacional.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 text-sm font-bold rounded-2xl animate-scale-up">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase ml-1">Nome Completo</label>
              <input 
                type="text" 
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                placeholder="Ex: João Manuel"
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">E-mail</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              placeholder="seu@email.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Palavra-passe</label>
            <input 
              type="password" 
              required
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95 mt-4"
          >
            {isRegister ? 'Solicitar Registo' : 'Entrar'}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
           <p className="text-sm text-gray-500">
             {isRegister ? 'Já tem conta?' : 'Ainda não é membro?'} {' '}
             <button 
               onClick={() => { setIsRegister(!isRegister); setError(''); }}
               className="text-indigo-600 font-bold hover:underline"
             >
               {isRegister ? 'Inicie Sessão' : 'Registe-se aqui'}
             </button>
           </p>
           
           <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400 font-bold">Acesso Restrito</span></div>
           </div>
           
           <p className="text-[10px] text-gray-400 font-medium">
             Utilize as suas credenciais de administrador ou usuário para aceder aos recursos pagos e gestão do sistema.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
