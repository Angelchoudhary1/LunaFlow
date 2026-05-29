import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Shield, Heart, ArrowRight, Copy, CheckCircle } from 'lucide-react';

// ─── Step 3: Partner Name + Invite Code Display ──────────────────────────────
function StepThreeContent({ formData, setFormData }) {
  const { user } = useContext(AppContext);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(user.inviteCode || '847291').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Partner Name */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">
          Partner's Name (To connect dashboards)
        </label>
        <input
          type="text"
          required
          value={formData.partnerName}
          onChange={e => setFormData({ ...formData, partnerName: e.target.value })}
          placeholder="Dorian"
          className="w-full px-4 py-2.5 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm"
        />
      </div>

      {/* Invite Code Box */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-200/60 space-y-2">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-base">💌</span>
          <span className="text-xs font-bold uppercase tracking-wider text-pink-700">Your Partner Invite Code</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Code display */}
          <div className="flex-1 text-center py-3 px-4 rounded-xl bg-white border-2 border-dashed border-pink-300 font-black text-3xl tracking-[0.4em] text-pink-600 select-all">
            {user.inviteCode || '847291'}
          </div>
          {/* Copy button */}
          <button
            type="button"
            onClick={handleCopy}
            className={`p-3 rounded-xl font-bold transition-all flex flex-col items-center gap-1 text-[10px] ${
              copied
                ? 'bg-emerald-100 text-emerald-600 border border-emerald-200'
                : 'bg-pink-100 hover:bg-pink-200 text-pink-600 border border-pink-200'
            }`}
          >
            {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <p className="text-[10px] text-pink-700/70 leading-relaxed font-medium text-center">
          Share this code with <strong>{formData.partnerName || 'your partner'}</strong> — they'll enter it in the Partner Portal to sync your dashboards 💑
        </p>
      </div>

      {/* Info note */}
      <div className="p-3 rounded-xl bg-pink-50/50 border border-pink-100 flex items-start gap-2">
        <Heart className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
        <p className="text-[10px] text-pink-700 leading-relaxed">
          Once connected, {formData.partnerName || 'your partner'} can see when you are low-energy, crave chocolate, or need extra warm reminders — and send you care actions!
        </p>
      </div>
    </div>
  );
}

// ─── Main Auth Component ──────────────────────────────────────────────────────
export default function Auth({ setActivePage }) {
  const { user, setUser } = useContext(AppContext);
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1); // 1 = Creds, 2 = Cycle Setup, 3 = Partner Connect
  const [formData, setFormData] = useState({
    name: user.name,
    partnerName: user.partnerName,
    cycleLength: user.cycleLength,
    periodLength: user.periodLength,
    email: '',
    password: ''
  });

  const handleNextStep = (e) => {
    e.preventDefault();
    if (isLogin) {
      // Direct pass for easy demo!
      setActivePage('dashboard');
    } else {
      if (step < 3) {
        setStep(prev => prev + 1);
      } else {
        // Save user settings and enter!
        setUser(prev => ({
          ...prev,
          name: formData.name,
          partnerName: formData.partnerName,
          cycleLength: parseInt(formData.cycleLength) || 28,
          periodLength: parseInt(formData.periodLength) || 5
        }));
        setActivePage('dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen bg-theme-main text-color-primary flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Decorative floating shapes */}
      <div className="absolute top-10 left-10 w-44 h-44 rounded-full bg-pink-200/40 blur-2xl animate-float-slow"></div>
      <div className="absolute bottom-10 right-10 w-52 h-52 rounded-full bg-purple-200/30 blur-2xl animate-float-medium"></div>

      <div className="max-w-md w-full glass-panel p-8 bg-white/55 border border-white/50 shadow-2xl relative z-10">
        
        {/* Top Logo */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-pink-500/10 mx-auto flex items-center justify-center text-2xl mb-2 animate-pulse-slow">
            🌸
          </div>
          <h2 className="font-serif font-extrabold text-2xl tracking-tight">
            {isLogin ? 'Welcome Back, Lovely' : 'Start Your Journey'}
          </h2>
          <p className="text-xs text-color-secondary mt-1">
            {isLogin ? 'Enter your safe space and connect' : 'A supportive, smart wellness companion awaits'}
          </p>
        </div>

        {/* Steps header for signup onboarding */}
        {!isLogin && (
          <div className="flex items-center justify-between mb-6 px-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${
                  step === s 
                    ? 'bg-pink-500 border-pink-500 text-white shadow-md' 
                    : step > s 
                    ? 'bg-pink-100 border-pink-200 text-pink-600'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}>
                  {s}
                </span>
                {s < 3 && <div className={`w-8 h-0.5 ${step > s ? 'bg-pink-300' : 'bg-slate-200'}`}></div>}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleNextStep} className="space-y-4">
          {/* STEP 1: Basic credentials */}
          {step === 1 && (
            <>
              {!isLogin && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">What is your Name?</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Seraphina" 
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-sm"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@gmail.com" 
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">Secret Password</label>
                <input 
                  type="password" 
                  required
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••" 
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all text-sm"
                />
              </div>

              {/* Forgot Password — shown only on login */}
              {isLogin && (
                <div className="text-right">
                  <button
                    type="button"
                    className="text-xs font-bold text-pink-500 hover:text-pink-700 hover:underline transition-all"
                    onClick={() => alert('A password reset link has been sent to your email!')}
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
            </>
          )}

          {/* STEP 2: Cycle Setup Onboarding */}
          {step === 2 && !isLogin && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">Average Cycle Duration (days)</label>
                <input 
                  type="number" 
                  min="20" 
                  max="45"
                  required
                  value={formData.cycleLength}
                  onChange={e => setFormData({ ...formData, cycleLength: e.target.value })}
                  placeholder="28" 
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">Average Flow length (days)</label>
                <input 
                  type="number" 
                  min="3" 
                  max="10"
                  required
                  value={formData.periodLength}
                  onChange={e => setFormData({ ...formData, periodLength: e.target.value })}
                  placeholder="5" 
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-sm"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Partner Connect with Invite Code */}
          {step === 3 && !isLogin && (
            <StepThreeContent formData={formData} setFormData={setFormData} />
          )}

          <button 
            type="submit" 
            className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-sm shadow-premium hover:shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>{isLogin ? 'Log In' : step === 3 ? 'Finish & Celebrate ✨' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Toggle between login/signup */}
        {step === 1 && (
          <div className="text-center mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-xs font-semibold text-pink-600 hover:text-pink-700 dark:text-pink-400"
            >
              {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
            </button>
          </div>
        )}

        <div className="mt-6 flex items-center justify-center gap-1.5 text-[10px] opacity-60">
          <Shield className="w-3.5 h-3.5" />
          <span>Premium Secure Encrypted Database</span>
        </div>

      </div>
    </div>
  );
}
