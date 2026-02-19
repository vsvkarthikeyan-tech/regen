
import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Leaf, Mail, Lock, ShieldCheck, Loader2, ArrowRight } from 'lucide-react';

export const Auth: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        setMessage('Registration successful. Please check your email for verification.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100-80px)] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-[#1B5E20] rounded-2xl shadow-gov mb-6">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white serif mb-2 uppercase tracking-tight">
            RegenScore Portal
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-widest">
            Institutional Access Only
          </p>
        </div>

        <div className="bg-white dark:bg-charcoal rounded-3xl shadow-gov-lg border border-slate-200 dark:border-slate-800 p-8">
          <div className="flex mb-8 border-b border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 pb-4 text-xs font-black uppercase tracking-widest transition-all ${
                !isSignUp ? 'text-[#1B5E20] border-b-2 border-[#1B5E20]' : 'text-slate-400'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 pb-4 text-xs font-black uppercase tracking-widest transition-all ${
                isSignUp ? 'text-[#1B5E20] border-b-2 border-[#1B5E20]' : 'text-slate-400'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Mail className="w-3 h-3" /> Professional Email
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-[#1B5E20] outline-none transition-all text-sm dark:text-white"
                placeholder="officer@forest.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Lock className="w-3 h-3" /> Secure Password
              </label>
              <input
                type="password"
                required
                className="w-full px-4 py-3 bg-slate-50 dark:bg-charcoal-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-[#1B5E20] outline-none transition-all text-sm dark:text-white"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl flex gap-3 items-start animate-in fade-in slide-in-from-top-2">
                <ShieldCheck className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                <p className="text-xs text-red-700 dark:text-red-400 font-medium leading-relaxed">
                  {error}
                </p>
              </div>
            )}

            {message && (
              <div className="p-3 bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30 rounded-xl flex gap-3 items-start animate-in fade-in slide-in-from-top-2">
                <ShieldCheck className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                <p className="text-xs text-green-700 dark:text-green-400 font-medium leading-relaxed">
                  {message}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#1B5E20] hover:bg-green-900 text-white font-bold rounded-xl shadow-gov-lg flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isSignUp ? 'Create Officer Account' : 'Authenticate Access'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3 text-slate-400">
              <ShieldCheck className="w-4 h-4" />
              <p className="text-[10px] uppercase font-bold tracking-tighter">
                End-to-End Encrypted | Govt Policy 2024 Compliant
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
