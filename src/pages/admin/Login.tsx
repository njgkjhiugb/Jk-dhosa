import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ChevronRight, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('jkspicydosacafe@gmail.com');
  const [password, setPassword] = useState('jkdosa@12345');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Check hardcoded credentials
      if (email === 'jkspicydosacafe@gmail.com' && password === 'jkdosa@12345') {
        localStorage.setItem('is_admin', 'true');
        navigate('/admin/dashboard');
        return;
      }
      
      setError('Invalid credentials. Access restricted to authorized owners.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-12">
          <motion.img 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src="/logo.png" 
            alt="JK Admin" 
            className="h-24 mx-auto mb-6"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/100x100/black/white?text=JK';
            }}
          />
          <h1 className="text-3xl font-display font-black uppercase italic italic tracking-tighter">
            Admin <span className="text-brand">Hub</span>
          </h1>
          <p className="text-gray-500 text-sm mt-2 font-serif italic">Secure access for restaurant owners</p>
        </div>

        <div className="glass-dark p-8 md:p-12 rounded-[40px] border-white/10">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 mb-2 ml-4">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm focus:border-brand focus:outline-none transition-all"
                  placeholder="jkspicydosacafe@gmail.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 mb-2 ml-4">
                Master Password
              </label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm focus:border-brand focus:outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-brand/10 border border-brand/20 p-4 rounded-2xl flex items-center gap-3 text-brand text-xs italic"
              >
                <AlertCircle size={16} />
                <span>{error}</span>
              </motion.div>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-brand hover:bg-brand-light text-white font-bold uppercase tracking-[0.2em] rounded-2xl neon-glow transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isLoading ? 'Authenticating...' : (
                <>
                  Enter Dashboard <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-8 text-gray-600 text-[10px] uppercase tracking-widest leading-loose">
          Authorized personnel only.<br />
          All actions are logged for security.
        </p>
      </motion.div>
    </div>
  );
}
