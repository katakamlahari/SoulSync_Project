import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { Heart, Mail, Lock, ArrowRight, Sparkles, Shield } from 'lucide-react';
import { FloatingHearts, FloatingBlobs } from './Animations';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const { signIn } = useAuth();
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const waitForAuthSession = async () => {
    const authTokenKey = 'sb-hhdvfumtbciqpjkxbaoh-auth-token';
    const deadline = Date.now() + 2000;

    while (Date.now() < deadline) {
      if (localStorage.getItem(authTokenKey)) {
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error } = await signIn(email, password);
      if (error) {
        setError(error);
        return;
      }

      await waitForAuthSession();
      onNavigate('dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 flex items-center justify-center px-4 pt-16 relative overflow-hidden">
      <FloatingBlobs />
      <FloatingHearts count={25} />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div key={`extra-${i}`} className="absolute"
            initial={{ x: `${Math.random() * 100}%`, y: '110%', opacity: 0, scale: 0.2 + Math.random() * 0.4 }}
            animate={{ y: '-10%', opacity: [0, 0.5, 0.3, 0], rotate: [0, 20, -20, 0], x: `${Math.random() * 100}%` }}
            transition={{ duration: 6 + Math.random() * 8, repeat: Infinity, delay: Math.random() * 6, ease: 'easeOut' }}
          >
            <Heart className="text-fuchsia-300/30" fill="currentColor" style={{ width: `${16 + Math.random() * 20}px`, height: `${16 + Math.random() * 20}px` }} />
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative w-full max-w-md z-10">
        {/* Auth required banner */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mb-4 flex items-center gap-3 px-4 py-3 bg-white/70 backdrop-blur-sm rounded-2xl border border-pink-100 shadow-sm">
          <Shield className="w-5 h-5 text-pink-500 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-800">Sign in to access SoulSync</p>
            <p className="text-xs text-gray-500">All features require a free account to use</p>
          </div>
        </motion.div>

        <div className="bg-white/60 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-pink-100/50 border border-white/50 p-8">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col items-center mb-8">
            <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-14 h-14 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-200 mb-4">
              <Heart className="w-7 h-7 text-white" fill="white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-gray-900">{t('auth.login')}</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back to SoulSync 💗</p>
          </motion.div>

          {error && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-4 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('auth.email')}</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all"
                  placeholder="you@example.com" required />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('auth.password')}</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all"
                  placeholder="Enter your password" required />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center justify-end">
              <button type="button" className="text-sm text-pink-500 hover:text-pink-600 transition-colors">{t('auth.forgot')}</button>
            </motion.div>

            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:from-pink-600 hover:to-fuchsia-600 text-white font-medium shadow-lg shadow-pink-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{t('auth.login')}<ArrowRight className="w-4 h-4" /></>}
            </motion.button>
          </form>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              {t('auth.noAccount')}{' '}
              <button onClick={() => onNavigate('signup')} className="text-pink-500 hover:text-pink-600 font-medium transition-colors">{t('nav.signup')}</button>
            </p>
          </motion.div>

          {/* Feature preview */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center mb-3 flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3" /> What you'll unlock
            </p>
            <div className="grid grid-cols-2 gap-2">
              {['🎂 Plan Celebrations', '🤖 AI Planner', '💬 Find Companions', '📸 Memory Timeline'].map((f, i) => (
                <div key={i} className="text-xs text-gray-500 bg-gray-50 rounded-lg px-2.5 py-1.5 text-center">{f}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
