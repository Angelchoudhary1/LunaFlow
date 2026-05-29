import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import {
  Shield, ArrowRight, Eye, EyeOff, Mail, Lock, User,
  KeyRound, Heart, CheckCircle, AlertCircle, HeartHandshake,
  LogIn, UserPlus, X
} from 'lucide-react';

function PartnerInput({ label, type, value, onChange, placeholder, required, icon: Icon, rightElement }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: 'inherit', opacity: 0.7 }}>
        {label}
      </label>
      <div className="relative flex items-center">
        {Icon && <Icon className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />}
        <input
          type={type} required={required} value={value} onChange={onChange} placeholder={placeholder}
          className={`w-full ${Icon ? 'pl-10' : 'pl-4'} ${rightElement ? 'pr-12' : 'pr-4'} py-3 rounded-xl border border-slate-200/60 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-400/40 transition-all text-sm font-medium text-slate-800 placeholder-slate-400/60`}
        />
        {rightElement && <div className="absolute right-3">{rightElement}</div>}
      </div>
    </div>
  );
}

function Alert({ type, message }) {
  if (!message) return null;
  const isError = type === 'error';
  return (
    <div className={`flex items-center gap-2.5 p-3 rounded-xl text-xs font-semibold ${isError ? 'bg-rose-50 border border-rose-200/70 text-rose-700' : 'bg-emerald-50 border border-emerald-200/70 text-emerald-700'}`}>
      {isError ? <AlertCircle className="w-4 h-4 flex-shrink-0" /> : <CheckCircle className="w-4 h-4 flex-shrink-0" />}
      <span>{message}</span>
    </div>
  );
}

function ConnectCodeStep({ onConnect, onSkip, partnerName, portalType, connectFn }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConnect = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      const result = connectFn(code);
      setLoading(false);
      if (result.success) {
        onConnect();
      } else {
        setError(result.error);
      }
    }, 900);
  };

  const isGF = portalType === 'girlfriend';

  return (
    <div className="space-y-5">
      <div className={`p-4 rounded-2xl border flex items-start gap-3 ${isGF ? 'bg-pink-50 border-pink-200/50' : 'bg-teal-50 border-teal-200/50'}`}>
        <HeartHandshake className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isGF ? 'text-pink-500' : 'text-teal-500'}`} />
        <p className={`text-xs leading-relaxed font-medium ${isGF ? 'text-pink-800' : 'text-teal-800'}`}>
          {isGF
            ? <>Hi <strong>{partnerName}</strong>! 🌸 Apna 6-digit invite code daalo jo LunaFlow app ke Settings mein milega.</>
            : <>Hi <strong>{partnerName}</strong>! 💑 Apni partner ka 6-digit invite code daalo dashboard sync karne ke liye.</>
          }
        </p>
      </div>

      <Alert type="error" message={error} />

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">6-Digit Invite Code</label>
        <input
          type="text" maxLength={6} value={code}
          onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
          placeholder="e.g. 847291"
          className="w-full text-center text-2xl font-black tracking-[0.5em] px-4 py-4 rounded-xl border-2 border-slate-200 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-400/40 transition-all text-slate-700"
        />
        <p className="text-[10px] text-slate-400 mt-1 text-center">
          {isGF ? 'Settings → Invite Code mein milega' : "Partner ke LunaFlow Settings mein milega"}
        </p>
      </div>

      <button
        onClick={handleConnect}
        disabled={code.length !== 6 || loading}
        className={`w-full py-3 rounded-xl text-white font-bold text-sm shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50 ${isGF ? 'bg-gradient-to-r from-pink-500 to-rose-500' : 'bg-gradient-to-r from-teal-500 to-emerald-600'}`}
      >
        {loading
          ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          : <><HeartHandshake className="w-4 h-4" /><span>Connect & Enter Portal</span></>
        }
      </button>

      <button type="button" onClick={onSkip}
        className="w-full text-center text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors py-1">
        Skip — bina connect ke browse karo →
      </button>
    </div>
  );
}

export default function PartnerAuth({ setActivePage, portalType = 'partner' }) {
  const {
    partnerLogin, partnerSignup, connectPartnerByCode,
    girlfriendLogin, girlfriendSignup, connectGirlfriendByCode,
    partnerUser, girlfriendUser,
  } = useContext(AppContext);

  const [currentPortalType, setCurrentPortalType] = useState(portalType);
  const isGF = currentPortalType === 'girlfriend';

  const loginFn = isGF ? girlfriendLogin : partnerLogin;
  const signupFn = isGF ? girlfriendSignup : partnerSignup;
  const connectFn = isGF ? connectGirlfriendByCode : connectPartnerByCode;
  const currentUser = isGF ? girlfriendUser : partnerUser;
  const redirectPage = isGF ? 'girlfriend' : 'partner';

  const [tab, setTab] = useState('login');
  const [showConnectStep, setShowConnectStep] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [showSignupPwd, setShowSignupPwd] = useState(false);
  const [loginMsg, setLoginMsg] = useState({ type: '', text: '' });
  const [signupMsg, setSignupMsg] = useState({ type: '', text: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);

  const accentFrom = isGF ? 'from-pink-400' : 'from-teal-400';
  const accentTo   = isGF ? 'to-rose-500'  : 'to-emerald-500';
  const btnGradient = isGF ? 'from-pink-500 to-rose-500' : 'from-teal-500 to-emerald-600';
  const bgGradient  = isGF
    ? 'from-pink-50 via-rose-50 to-fuchsia-50'
    : 'from-teal-50 via-emerald-50 to-cyan-50';

  const handlePortalSwitch = (type) => {
    if (type === currentPortalType) return;
    setCurrentPortalType(type);
    setTab('login');
    setShowConnectStep(false);
    setLoginForm({ email: '', password: '' });
    setSignupForm({ name: '', email: '', password: '', confirmPassword: '' });
    setLoginMsg({ type: '', text: '' });
    setSignupMsg({ type: '', text: '' });
    setShowLoginPwd(false);
    setShowSignupPwd(false);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginMsg({ type: '', text: '' });
    setTimeout(() => {
      const result = loginFn({ email: loginForm.email, password: loginForm.password });
      setLoginLoading(false);
      if (result.success) {
        const storageKey = isGF ? 'lunaflow-girlfriend-accounts' : 'lunaflow-partner-accounts';
        const accounts = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const acc = accounts.find(a => a.email.toLowerCase() === loginForm.email.toLowerCase());
        if (acc?.connectedTo) {
          setActivePage(redirectPage);
        } else {
          setShowConnectStep(true);
        }
      } else {
        setLoginMsg({ type: 'error', text: result.error });
      }
    }, 1000);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setSignupMsg({ type: '', text: '' });
    if (signupForm.password !== signupForm.confirmPassword) {
      setSignupMsg({ type: 'error', text: 'Passwords match nahi kar rahe.' });
      return;
    }
    if (signupForm.password.length < 6) {
      setSignupMsg({ type: 'error', text: 'Password kam se kam 6 characters ka hona chahiye.' });
      return;
    }
    setSignupLoading(true);
    setTimeout(() => {
      const result = signupFn({ name: signupForm.name, email: signupForm.email, password: signupForm.password });
      setSignupLoading(false);
      if (result.success) {
        loginFn({ email: signupForm.email, password: signupForm.password });
        setShowConnectStep(true);
      } else {
        setSignupMsg({ type: 'error', text: result.error });
      }
    }, 1000);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient} flex items-center justify-center p-4 relative overflow-hidden transition-all duration-500`}>
      <div className={`absolute top-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none bg-gradient-to-br ${accentFrom} ${accentTo} transition-all duration-500`} />
      <div className={`absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none bg-gradient-to-br ${accentFrom} ${accentTo} transition-all duration-500`} />

      <div className="max-w-md w-full relative z-10">

        {/* ✅ PORTAL SWITCHER — "My Portal" & "Partner Portal" */}
        <div className="mb-4 bg-white/60 backdrop-blur-xl border border-white/50 rounded-2xl p-1.5 flex gap-1.5 shadow-lg">
          <button
            onClick={() => handlePortalSwitch('girlfriend')}
            className={`flex-1 py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all duration-300 ${
              isGF
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-200/50 scale-[1.02]'
                : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
            }`}
          >
            <span className="text-base">🌸</span>
            <span>My Portal</span>
          </button>
          <button
            onClick={() => handlePortalSwitch('partner')}
            className={`flex-1 py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all duration-300 ${
              !isGF
                ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-200/50 scale-[1.02]'
                : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
            }`}
          >
            <span className="text-base">💑</span>
            <span>Partner Portal</span>
          </button>
        </div>

        <div className="bg-white/70 backdrop-blur-xl border border-white/60 rounded-3xl shadow-2xl p-8 space-y-6">

          {/* Header */}
          <div className="text-center">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${accentFrom} ${accentTo} flex items-center justify-center text-3xl mx-auto shadow-xl mb-3 transition-all duration-300`}>
              {isGF ? '🌸' : '💑'}
            </div>
            <h1 className="font-serif font-black text-2xl tracking-tight text-slate-800">
              {showConnectStep
                ? 'Connect Karo'
                : isGF ? 'My Portal' : 'Partner Portal'}
            </h1>
            <p className="text-xs text-slate-600 mt-1 font-medium">
              {showConnectStep
                ? 'Ek aakhri step — dashboards sync karo'
                : isGF
                  ? 'Apne messages, mood aur needs dekho 🌸'
                  : 'Apni caring command center pe aao 💑'}
            </p>
          </div>

          {/* Connect Step */}
          {showConnectStep ? (
            <ConnectCodeStep
              onConnect={() => setActivePage(redirectPage)}
              onSkip={() => setActivePage(redirectPage)}
              partnerName={currentUser?.name}
              portalType={currentPortalType}
              connectFn={connectFn}
            />
          ) : (
            <>
              <div className="flex bg-slate-100/80 rounded-2xl p-1 gap-1">
                {[
                  { key: 'login',  icon: <LogIn className="w-3.5 h-3.5" />,  label: 'Log In'   },
                  { key: 'signup', icon: <UserPlus className="w-3.5 h-3.5" />, label: 'Sign Up' },
                ].map(t => (
                  <button key={t.key}
                    onClick={() => { setTab(t.key); setLoginMsg({ type: '', text: '' }); setSignupMsg({ type: '', text: '' }); }}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${tab === t.key ? 'bg-white shadow-md text-slate-700 border border-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {t.icon}{t.label}
                  </button>
                ))}
              </div>

              {tab === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <Alert type={loginMsg.type} message={loginMsg.text} />
                  <PartnerInput label="Email Address" type="email" value={loginForm.email}
                    onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                    placeholder="you@gmail.com" required icon={Mail} />
                  <PartnerInput label="Password" type={showLoginPwd ? 'text' : 'password'}
                    value={loginForm.password}
                    onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="••••••••" required icon={Lock}
                    rightElement={
                      <button type="button" onClick={() => setShowLoginPwd(v => !v)} className="text-slate-400 hover:text-pink-500 transition-colors">
                        {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    } />
                  <button type="submit" disabled={loginLoading}
                    className={`w-full py-3.5 rounded-xl bg-gradient-to-r ${btnGradient} text-white font-bold text-sm shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-60`}>
                    {loginLoading
                      ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      : <><LogIn className="w-4 h-4" /><span>{isGF ? 'My Portal Kholo' : 'Partner Portal Login'}</span></>
                    }
                  </button>
                </form>
              )}

              {tab === 'signup' && (
                <form onSubmit={handleSignup} className="space-y-4">
                  <Alert type={signupMsg.type} message={signupMsg.text} />
                  <PartnerInput label="Tumhara Naam" type="text" value={signupForm.name}
                    onChange={e => setSignupForm({ ...signupForm, name: e.target.value })}
                    placeholder={isGF ? 'Angel' : 'Ashish'} required icon={User} />
                  <PartnerInput label="Email Address" type="email" value={signupForm.email}
                    onChange={e => setSignupForm({ ...signupForm, email: e.target.value })}
                    placeholder="you@gmail.com" required icon={Mail} />
                  <PartnerInput label="Password banao" type={showSignupPwd ? 'text' : 'password'}
                    value={signupForm.password}
                    onChange={e => setSignupForm({ ...signupForm, password: e.target.value })}
                    placeholder="Min 6 characters" required icon={Lock}
                    rightElement={
                      <button type="button" onClick={() => setShowSignupPwd(v => !v)} className="text-slate-400 hover:text-pink-500 transition-colors">
                        {showSignupPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    } />
                  <PartnerInput label="Password confirm karo" type="password"
                    value={signupForm.confirmPassword}
                    onChange={e => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                    placeholder="Dobara daalo" required icon={KeyRound} />
                  <button type="submit" disabled={signupLoading}
                    className={`w-full py-3.5 rounded-xl bg-gradient-to-r ${btnGradient} text-white font-bold text-sm shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-60`}>
                    {signupLoading
                      ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      : <><Heart className="w-4 h-4" /><span>Account Banao</span></>
                    }
                  </button>
                  <div className={`p-3 rounded-xl border flex items-start gap-2 ${isGF ? 'bg-pink-50 border-pink-100' : 'bg-teal-50 border-teal-100'}`}>
                    <HeartHandshake className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isGF ? 'text-pink-500' : 'text-teal-500'}`} />
                    <p className={`text-[10px] leading-relaxed font-medium ${isGF ? 'text-pink-700' : 'text-teal-700'}`}>
                      {isGF
                        ? 'Sign up ke baad apna 6-digit code daalo jo LunaFlow Settings mein milega.'
                        : 'Sign up ke baad partner ka 6-digit invite code daalo dashboard sync karne ke liye.'
                      }
                    </p>
                  </div>
                </form>
              )}
            </>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button onClick={() => setActivePage('home')}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700 transition-colors">
              ← Home pe wapas jao
            </button>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
              <Shield className="w-3.5 h-3.5" />
              <span>End-to-end encrypted</span>
            </div>
          </div>
        </div>

        <p className="text-center text-xs font-bold mt-4 text-slate-600">
          {isGF ? '🌸 LunaFlow — Apna safe space' : '💑 LunaFlow Partner Portal — Stay connected'}
        </p>
      </div>
    </div>
  );
}