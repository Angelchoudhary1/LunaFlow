import React, { useState, useEffect } from 'react';
import {
  Heart, Sparkles, Users, Shield, Brain, Calendar,
  Star, ChevronRight, Check, Zap, Moon, ArrowRight,
  Activity, Smile, Gift, HeartHandshake, Lock, TrendingUp, X
} from 'lucide-react';

<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
// ─── QR Payment Modal ────────────────────────────────────────────────────────
function QRModal({ plan, onClose, onSuccess }) {
  const UPI_ID = 'yourUPI@upi';
  const UPI_NAME = 'LunaFlow';
  const amount = plan === 'Annual' ? '999' : '199';
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${UPI_ID}%26pn=${UPI_NAME}%26am=${amount}%26cu=INR%26tn=LunaFlow${plan}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="relative bg-white rounded-3xl p-8 shadow-2xl max-w-sm w-full text-center">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
          <X className="w-4 h-4 text-slate-500" />
        </button>
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
          {plan === 'Annual' ? '🏆' : '✨'}
        </div>
        <h3 className="font-serif font-black text-xl text-slate-800 mb-1">
          {plan === 'Annual' ? 'LunaFlow Annual Plan' : 'LunaFlow Premium'}
        </h3>
        <p className="text-xs text-slate-400 font-medium mb-1">Scan to pay via UPI</p>
        <p className="text-3xl font-black text-pink-600 mb-1">
          ₹{amount}<span className="text-sm text-slate-400 font-medium">{plan === 'Annual' ? ' / year' : ' / month'}</span>
        </p>
        {plan === 'Annual' && <p className="text-xs text-emerald-500 font-bold mb-4">🎉 Save 58% vs monthly!</p>}
        {plan === 'Premium' && <p className="text-xs text-purple-500 font-bold mb-4">🎁 7-day free trial included</p>}
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-5 mb-5 border border-pink-100 flex flex-col items-center">
          <img src={qrUrl} alt="UPI QR Code" className="w-48 h-48 rounded-xl shadow-md" />
          <p className="text-[11px] text-slate-400 font-semibold mt-3">UPI ID: <span className="text-pink-500 font-bold">{UPI_ID}</span></p>
        </div>
        <div className="text-left space-y-2 mb-5 bg-slate-50 rounded-2xl p-4">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">How to pay</p>
          {['1. Open GPay, PhonePe or Paytm', '2. Tap "Scan QR" and scan the code above', `3. Pay ₹${amount} and click "I've Paid" below`].map((s, i) => (
            <p key={i} className="text-[12px] text-slate-600 font-medium">{s}</p>
          ))}
        </div>
        <div className="text-left space-y-1.5 mb-5">
          {(plan === 'Annual'
            ? ['Everything in Premium', 'Save 58% vs monthly', 'Early feature access', 'Exclusive themes', 'Dedicated support']
            : ['Everything in Free', 'AI Memory Companion', 'Unlimited history', 'Advanced analytics', 'Partner portal full access', 'Priority support']
          ).map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
              <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />{f}
            </div>
          ))}
        </div>
        <button onClick={onSuccess} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-98 transition-all mb-2">
          ✅ I've Paid — Unlock {plan}!
        </button>
        <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-slate-400 text-xs font-semibold hover:text-slate-600 transition-colors">Cancel</button>
        <p className="text-[10px] text-slate-300 mt-3">🔒 Secure payment • Cancel anytime</p>
      </div>
    </div>
  );
}

// ─── Animated Counter ────────────────────────────────────────────────────────
function AnimatedNumber({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (2000 / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

function FeatureCard({ icon: Icon, iconBg, iconColor, title, description, tag, delay = 0 }) {
  return (
    <div className="group relative p-6 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/60 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animationDelay: `${delay}ms` }}>
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl ${iconBg} blur-2xl scale-75`} />
      <div className="relative z-10">
        {tag && <span className="inline-block text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-pink-100 text-pink-600 mb-3">{tag}</span>}
        <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center mb-4 shadow-inner group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-7 h-7 ${iconColor}`} />
        </div>
        <h3 className="font-serif font-bold text-xl text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function TestimonialCard({ avatar, name, role, text, stars = 5 }) {
  return (
    <div className="p-6 rounded-3xl bg-white/80 backdrop-blur-xl border border-white/60 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4">
      <div className="flex gap-0.5">{Array.from({ length: stars }).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
      <p className="text-sm text-slate-600 leading-relaxed italic">"{text}"</p>
      <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500 flex items-center justify-center text-lg shadow-md">{avatar}</div>
        <div>
          <p className="text-sm font-bold text-slate-800">{name}</p>
          <p className="text-[11px] text-slate-400 font-medium">{role}</p>
        </div>
      </div>
    </div>
  );
}

function PricingCard({ plan, price, period, features, highlighted, cta, onCta }) {
  return (
    <div className={`relative p-7 rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${highlighted ? 'bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 border-transparent text-white shadow-2xl shadow-pink-300/40 scale-105' : 'bg-white/80 border-white/60 shadow-xl backdrop-blur-xl text-slate-800 hover:shadow-2xl'}`}>
      {highlighted && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amber-400 text-amber-900 text-[10px] font-extrabold uppercase tracking-wider shadow-lg">✨ Most Popular</div>}
      <div className="mb-6">
        <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${highlighted ? 'text-white/70' : 'text-slate-400'}`}>{plan}</p>
        <div className="flex items-end gap-1">
          <span className="text-4xl font-black">{price}</span>
          {period && <span className={`text-sm mb-1 font-medium ${highlighted ? 'text-white/70' : 'text-slate-400'}`}>/{period}</span>}
        </div>
      </div>
      <ul className="space-y-3 mb-7">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2.5 text-sm font-medium">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${highlighted ? 'bg-white/20' : 'bg-pink-100'}`}>
              <Check className={`w-3 h-3 ${highlighted ? 'text-white' : 'text-pink-500'}`} />
            </div>
            <span className={highlighted ? 'text-white/90' : 'text-slate-600'}>{f}</span>
          </li>
        ))}
      </ul>
      <button onClick={onCta} className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 active:scale-98 ${highlighted ? 'bg-white text-pink-600 hover:bg-pink-50 shadow-lg' : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-lg hover:shadow-pink-300/30'}`}>
        {cta}
      </button>
    </div>
  );
}

function StepCard({ step, emoji, title, desc }) {
  return (
    <div className="flex flex-col items-center text-center gap-3">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center text-3xl shadow-lg">{emoji}</div>
        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] font-black flex items-center justify-center shadow-md">{step}</span>
      </div>
      <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
      <p className="text-xs text-slate-500 leading-relaxed max-w-[140px]">{desc}</p>
    </div>
  );
}

// ─── Main Home Page ───────────────────────────────────────────────────────────
export default function Home({ setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [qrModal, setQrModal] = useState(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handlePricingCta = (plan) => {
    if (plan === 'Free') setActivePage('auth');
    else setQrModal(plan);
  };

  const handlePaymentSuccess = () => {
    setQrModal(null);
    setActivePage('premium');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff2f7] via-[#fdf4ff] to-[#f0f4ff] text-slate-800 font-sans overflow-x-hidden">

      {qrModal && <QRModal plan={qrModal} onClose={() => setQrModal(null)} onSuccess={handlePaymentSuccess} />}

      {/* ── Navbar ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-pink-100/50' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-lg shadow-md">🌸</div>
            <span className="font-serif font-black text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">LunaFlow</span>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-500">
            <a href="#features" className="hover:text-pink-500 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-pink-500 transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-pink-500 transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-pink-500 transition-colors">Reviews</a>
          </nav>
          <div className="flex items-center gap-2">
            {/* ✅ GF login button navbar mein */}
            <button onClick={() => setActivePage('girlfriend')}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-pink-600 hover:text-pink-700 transition-colors">
              🌸 My Portal
            </button>
            <button onClick={() => setActivePage('auth')}
              className="hidden sm:block px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors">
              Log In
            </button>
            <button onClick={() => setActivePage('auth')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold shadow-lg shadow-pink-300/30 hover:shadow-xl hover:scale-105 transition-all duration-300">
              Get Started Free
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-pink-300/30 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-purple-300/20 blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
        <div className="absolute top-32 left-16 text-3xl animate-bounce" style={{ animationDuration: '3s' }}>🌸</div>
        <div className="absolute top-48 right-20 text-2xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>💕</div>
        <div className="absolute bottom-32 left-24 text-2xl animate-bounce" style={{ animationDuration: '5s', animationDelay: '0.5s' }}>✨</div>
        <div className="absolute bottom-48 right-16 text-3xl animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1.5s' }}>🌙</div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 border border-pink-200/60 shadow-lg text-xs font-bold text-pink-600 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 fill-pink-500 text-pink-500 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Trusted by 50,000+ Women Worldwide</span>
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
          </div>

          <h1 className="font-serif font-black text-5xl md:text-7xl leading-tight tracking-tight">
            Your Cycle,<br />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent">Understood & Loved</span>
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 300 8" preserveAspectRatio="none">
                <path d="M0,6 Q75,0 150,6 Q225,12 300,6" stroke="url(#grad)" strokeWidth="3" fill="none" strokeLinecap="round">
                  <defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#ec4899" /><stop offset="100%" stopColor="#9333ea" /></linearGradient></defs>
                </path>
              </svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            LunaFlow is the world's most caring period tracker — combining smart AI cycle prediction, emotional wellness support, and a real-time partner connection dashboard.
            <span className="text-pink-500 font-semibold"> All in one beautiful app.</span>
          </p>

          {/* ✅ 3 buttons — GF, BF, aur Free Start */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button onClick={() => setActivePage('auth')}
              className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-base shadow-2xl shadow-pink-300/40 hover:shadow-pink-400/50 hover:scale-105 active:scale-98 transition-all duration-300 flex items-center justify-center gap-2">
              🌸 Start for Free — No Card Needed
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => setActivePage('partner')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
              <HeartHandshake className="w-5 h-5" />
              I'm a Partner 
            </button>
            
          </div>

          {/* ✅ Clear labels dono portals ke liye */}
          <div className="flex items-center justify-center gap-4 pt-1 flex-wrap">
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
              💑 Partner Portal 
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-pink-600 font-bold bg-pink-50 px-3 py-1.5 rounded-full border border-pink-200">
              🌸 My Portal 
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 pt-1 flex-wrap">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold">
              <div className="flex -space-x-2">
                {['🦊', '🌺', '🐱', '🦋', '🌙'].map((e, i) => (
                  <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-tr from-pink-300 to-purple-400 border-2 border-white flex items-center justify-center text-xs shadow-sm">{e}</div>
                ))}
              </div>
              <span>50K+ happy users this month</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
              <span>4.9/5 on App Store</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              <span>End-to-end encrypted</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce opacity-50">
          <span className="text-xs font-semibold text-slate-400">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-slate-300 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2.5 rounded-full bg-pink-400 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-12 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
        <div className="relative max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[{ value: 50000, suffix: '+', label: 'Active Users' }, { value: 98, suffix: '%', label: 'Satisfaction Rate' }, { value: 2500000, suffix: '+', label: 'Cycles Tracked' }, { value: 15, suffix: '+', label: 'Countries' }].map((stat, i) => (
            <div key={i} className="space-y-1">
              <p className="text-3xl md:text-4xl font-black tracking-tight"><AnimatedNumber target={stat.value} suffix={stat.suffix} /></p>
              <p className="text-xs font-semibold text-white/70 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-pink-500 bg-pink-50 px-4 py-1.5 rounded-full border border-pink-100">Everything You Need</span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-800 leading-tight">Built to Care for<br /><span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Every Part of You</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard icon={Calendar} iconBg="bg-pink-100" iconColor="text-pink-500" title="Smart Cycle Tracking" description="AI-powered predictions learn your unique cycle patterns. Know your period, ovulation, and fertile windows — days in advance." tag="Core Feature" />
          <FeatureCard icon={Brain} iconBg="bg-purple-100" iconColor="text-purple-500" title="AI Memory Companion" description="Luna remembers your cramp patterns, cravings, and bad days. She gives personalized advice that actually fits your body." tag="AI Powered" delay={100} />
          <FeatureCard icon={HeartHandshake} iconBg="bg-emerald-100" iconColor="text-emerald-500" title="Partner Connection" description="Invite your partner to a dedicated portal. They'll see your mood, energy, and cravings — and send you care actions instantly." tag="Unique Feature" delay={200} />
          <FeatureCard icon={Smile} iconBg="bg-amber-100" iconColor="text-amber-500" title="Mood & Symptom Logger" description="Log how you feel in seconds. Beautiful charts show your wellness story over time." delay={300} />
          <FeatureCard icon={Activity} iconBg="bg-rose-100" iconColor="text-rose-500" title="Wellness Analytics" description="Gorgeous visual reports reveal patterns in your health. Spot trends, track improvements, and celebrate your body." delay={400} />
          <FeatureCard icon={Shield} iconBg="bg-slate-100" iconColor="text-slate-500" title="Privacy Disguise Mode" description="A secret mode disguises the app as a simple notes app. Your wellness data stays safe from prying eyes — always." delay={500} />
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 px-6 bg-gradient-to-br from-pink-50/80 via-white to-purple-50/80 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-purple-500 bg-purple-50 px-4 py-1.5 rounded-full border border-purple-100 mb-5">Get Started in Minutes</span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-800 mb-4">Simple. Beautiful.<span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"> Instant.</span></h2>
          <p className="text-slate-500 text-base max-w-md mx-auto mb-16 leading-relaxed">From sign-up to your first cycle insight — it takes less than 3 minutes.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StepCard step="1" emoji="✍️" title="Create Account" desc="Sign up in 30 seconds — no credit card needed" />
            <StepCard step="2" emoji="📅" title="Setup Your Cycle" desc="Enter your last period date and average cycle length" />
            <StepCard step="3" emoji="💑" title="Invite Partner" desc="Share a 6-digit code so they can join your care portal" />
            <StepCard step="4" emoji="🌸" title="Start Thriving" desc="Track, log, and get personalized AI support daily" />
          </div>
          <button onClick={() => setActivePage('auth')} className="mt-14 px-10 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-base shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
            Begin Your Journey 🌸 <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* ── PARTNER + GF PORTALS SECTION ── */}
      <section className="py-24 px-6 max-w-6xl mx-auto space-y-8">

        {/* BF Portal Card */}
        <div className="rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-10 md:p-14 relative overflow-hidden shadow-2xl shadow-emerald-300/30">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-5">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">💑 For Partners </span>
              <h2 className="font-serif font-black text-3xl md:text-4xl leading-tight">Be the Partner<br />She Deserves</h2>
              <p className="text-white/80 text-sm leading-relaxed">See her live mood, energy, and cravings. Send care packages, order food, and show up when she needs you most.</p>
              <ul className="space-y-2">
                {['See her live mood, energy & cramps', 'AI advice on how to support her', 'Send care packages & sweet notes', 'Never miss a "she needs you" moment'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-semibold text-white/90">
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0"><Check className="w-3 h-3 text-white" /></div>
                    {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => setActivePage('partner')} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-emerald-700 font-bold text-sm shadow-xl hover:scale-105 transition-all duration-300">
                <HeartHandshake className="w-5 h-5" /> Join as Partner 
              </button>
            </div>
            <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 border border-white/30 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-lg">💑</div>
                  <div>
                    <p className="text-[10px] font-bold text-white/60 uppercase">Partner Portal</p>
                
                  </div>
                </div>
                <span className="text-[9px] bg-emerald-300/30 text-white font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />Live
                </span>
              </div>
              {[{ label: "Angel's Mood Today", value: 'Cozy ☕', color: 'text-amber-300' }, { label: 'Energy Level', value: '35% — Low 🥱', color: 'text-blue-300' }, { label: 'Cramp Index', value: '4/5 — Needs care ⚠️', color: 'text-rose-300' }].map((stat, i) => (
                <div key={i} className="p-3 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-between">
                  <span className="text-[10px] text-white/60 font-semibold">{stat.label}</span>
                  <span className={`text-xs font-black ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
              <button className="w-full py-2.5 rounded-xl bg-white/20 border border-white/30 text-white text-xs font-bold hover:bg-white/30 transition-colors">💌 Send Sweet Message</button>
            </div>
          </div>
        </div>

        {/* ✅ GF Portal Card — NAYA */}
        <div className="rounded-3xl bg-gradient-to-br from-pink-500 via-rose-500 to-fuchsia-600 p-10 md:p-14 relative overflow-hidden shadow-2xl shadow-pink-300/30">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-5">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">🌸 For You </span>
              <h2 className="font-serif font-black text-3xl md:text-4xl leading-tight">Apna Portal,<br />Apni Duniya 🌸</h2>
              <p className="text-white/80 text-sm leading-relaxed">Partner ke messages dekho, apna mood share karo, aur batao kya chahiye — sab ek jagah pe.</p>
              <ul className="space-y-2">
                {['Partner ke love messages padhna', 'Aaj ka mood share karna', '"Mujhe ye chahiye" bhejna', 'Apna safe space banana'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-semibold text-white/90">
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0"><Check className="w-3 h-3 text-white" /></div>
                    {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => setActivePage('girlfriend')} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-pink-600 font-bold text-sm shadow-xl hover:scale-105 transition-all duration-300">
                🌸 Mera Portal Kholo 
              </button>
            </div>
            <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 border border-white/30 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-lg">🌸</div>
                  <div>
                    <p className="text-[10px] font-bold text-white/60 uppercase">Mera Portal</p>
                    
                  </div>
                </div>
                <span className="text-[9px] bg-pink-300/30 text-white font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-200 animate-ping" />Private
                </span>
              </div>
              {[{ label: '💌 Partner Messages', value: '3 new ✨', color: 'text-pink-200' }, { label: '💭 Aaj ka Mood', value: 'Bahut thakaan 😴', color: 'text-amber-200' }, { label: '🙋 Meri Request', value: 'Chocolate chahiye 🍫', color: 'text-rose-200' }].map((stat, i) => (
                <div key={i} className="p-3 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-between">
                  <span className="text-[10px] text-white/60 font-semibold">{stat.label}</span>
                  <span className={`text-xs font-black ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
              <button className="w-full py-2.5 rounded-xl bg-white/20 border border-white/30 text-white text-xs font-bold hover:bg-white/30 transition-colors">💕 Reply to Ashish</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="py-24 px-6 bg-gradient-to-br from-purple-50/60 via-white to-pink-50/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-4">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-500 bg-amber-50 px-4 py-1.5 rounded-full border border-amber-100">Real Stories ⭐</span>
            <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-800">Women Love<span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent"> LunaFlow</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard avatar="🌺" name="Aanya Sharma" role="Student, Delhi" text="LunaFlow literally changed how I understand my body. The AI predictions are scary accurate and the partner feature made my boyfriend so much more understanding of my hard days!" />
            <TestimonialCard avatar="🦋" name="Priya Mehta" role="Designer, Mumbai" text="I've tried 10 period apps. Nothing comes close to LunaFlow. The UI is gorgeous, it remembers my cravings, and the privacy disguise mode is genius for when I'm at work." />
            <TestimonialCard avatar="🌙" name="Sofia Ramos" role="Teacher, Bangalore" text="My partner uses the Partner Portal every single day now. He orders my chocolate when I'm on my period before I even ask. This app literally improved our relationship!" />
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-14 space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-pink-500 bg-pink-50 px-4 py-1.5 rounded-full border border-pink-100">Simple Pricing</span>
          <h2 className="font-serif font-black text-4xl md:text-5xl text-slate-800">Start Free,<span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent"> Upgrade Anytime</span></h2>
          <p className="text-slate-500 max-w-sm mx-auto text-sm leading-relaxed">No hidden fees. Cancel anytime. Your wellness journey, your terms.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <PricingCard plan="Free Forever" price="₹0" features={['Basic cycle tracking', '7-day history', 'Mood logging', 'Partner invite (1 person)', 'Privacy disguise mode']} cta="Start Free →" onCta={() => handlePricingCta('Free')} />
          <PricingCard plan="Premium" price="₹199" period="month" features={['Everything in Free', 'AI Memory Companion', 'Unlimited history', 'Advanced analytics', 'Partner portal full access', 'Priority support']} highlighted cta="Start 7-Day Free Trial" onCta={() => handlePricingCta('Premium')} />
          <PricingCard plan="Annual" price="₹999" period="year" features={['Everything in Premium', 'Save 58% vs monthly', 'Early feature access', 'Exclusive themes', 'Dedicated support']} cta="Best Value →" onCta={() => handlePricingCta('Annual')} />
        </div>
        <p className="text-center text-xs text-slate-400 mt-8 font-medium">🔒 100% secure payments • ✨ No credit card for free plan • 🇮🇳 Made for India</p>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600" />
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white space-y-7">
          <div className="text-6xl animate-bounce" style={{ animationDuration: '2s' }}>🌸</div>
          <h2 className="font-serif font-black text-4xl md:text-6xl leading-tight">Your Body Deserves<br />to Be Celebrated</h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto leading-relaxed">Join 50,000+ women who track their cycles with love, not fear.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
            <button onClick={() => setActivePage('auth')} className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-white text-pink-600 font-black text-base shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
              🌸 Create Free Account <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => setActivePage('partner')} className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500/80 border border-emerald-300/50 text-white font-bold text-base hover:bg-emerald-500 transition-all duration-300 flex items-center justify-center gap-2">
              <HeartHandshake className="w-5 h-5" /> Partner Portal 
            </button>
            
          </div>
          <div className="flex items-center justify-center gap-6 pt-4 flex-wrap">
            {['No credit card required', 'Free forever plan', 'Cancel anytime', 'Private & secure'].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-white/70 font-semibold">
                <Check className="w-3.5 h-3.5 text-white/60" />{item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-lg">🌸</div>
              <div><p className="font-serif font-black text-lg text-white">LunaFlow</p><p className="text-[10px] text-slate-500">Your Caring Wellness Companion</p></div>
            </div>
            <div className="flex items-center gap-6 text-xs font-semibold flex-wrap justify-center">
              <a href="#features" className="hover:text-pink-400 transition-colors">Features</a>
              <a href="#pricing" className="hover:text-pink-400 transition-colors">Pricing</a>
              <a href="#testimonials" className="hover:text-pink-400 transition-colors">Reviews</a>
              <button onClick={() => setActivePage('partner')} className="hover:text-emerald-400 transition-colors">💑 Partner Portal</button>
              <button onClick={() => setActivePage('girlfriend')} className="hover:text-pink-400 transition-colors">🌸 Mera Portal</button>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-semibold">
              <div className="flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-lg"><Lock className="w-3 h-3 text-emerald-400" /><span>End-to-End Encrypted</span></div>
              <div className="flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-lg"><Shield className="w-3 h-3 text-blue-400" /><span>GDPR Safe</span></div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-600">
            <p>© 2026 LunaFlow Wellness Inc. All rights reserved. Made with 💖 in India.</p>
            <div className="flex items-center gap-4">
              <span className="hover:text-slate-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-slate-400 cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}