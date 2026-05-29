import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Sparkles, Check, Activity, Info, X } from 'lucide-react';

export default function Premium() {
  const { user, setUser, getCycleStats } = useContext(AppContext);
  const [coupleMode, setCoupleMode] = useState(user.premiumUnlocked);
  const [selectedPlan, setSelectedPlan] = useState('monthly');

  const { cyclePhase } = getCycleStats();

  // ✅ REPLACE THIS WITH YOUR RAZORPAY KEY ID
  const RAZORPAY_KEY_ID = 'rzp_test_SvAgFGGQFK10RV';

  const MONTHLY_AMOUNT = 19900;  // ₹199 in paise
  const ANNUAL_AMOUNT  = 99900;  // ₹999 in paise
  const AMOUNT = selectedPlan === 'annual' ? ANNUAL_AMOUNT : MONTHLY_AMOUNT;
  const DISPLAY_AMOUNT = selectedPlan === 'annual' ? '₹999' : '₹199';

  const handleTogglePremium = () => {
    if (!coupleMode) {
      openRazorpay();
    } else {
      setUser(prev => ({ ...prev, premiumUnlocked: false }));
      setCoupleMode(false);
    }
  };

  const openRazorpay = () => {
    // Load Razorpay script dynamically if not already loaded
    if (!window.Razorpay) {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => launchRazorpay();
      document.body.appendChild(script);
    } else {
      launchRazorpay();
    }
  };

  const launchRazorpay = () => {
    const options = {
      key: RAZORPAY_KEY_ID,

      amount: AMOUNT,
      currency: 'INR',
      name: 'LunaFlow',
      description: `LunaFlow ${selectedPlan === 'annual' ? 'Annual' : 'Monthly'} Premium`,
      image: '', // optional: your logo URL
      handler: function (response) {
        // Payment successful
        console.log('Payment ID:', response.razorpay_payment_id);
        setUser(prev => ({ ...prev, premiumUnlocked: true }));
        setCoupleMode(true);
      },
      prefill: {
        name: user.name || 'LunaFlow User',
        email: '',
        contact: ''
      },
      notes: {
        plan: selectedPlan
      },
      theme: {
        color: '#ec4899' // pink-500
      },
      modal: {
        ondismiss: function () {
          console.log('Payment modal closed');
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response) {
      alert('Payment failed: ' + response.error.description);
    });
    rzp.open();
  };

  const getCycleGuidance = () => {
    const phase = cyclePhase.split(' ')[0];
    if (phase === 'Menstrual') {
      return {
        workout: 'Gentle Yoga & Stretching',
        intensity: 'Low (15-20%)',
        pose: 'Child\'s Pose (Balasana) & Reclining Bound Angle',
        foods: 'Warm herbal tea, dark leafy greens, iron-rich foods, dark chocolate 🍫',
        desc: 'Focus on recovery. Avoid high impact runs; give your body space to flow.'
      };
    } else if (phase === 'Ovulatory') {
      return {
        workout: 'Cardio & Pilates / Strength Training',
        intensity: 'Peak (80-90%)',
        pose: 'Sun Salutations (Surya Namaskar) & Warrior Poses',
        foods: 'Fresh leafy vegetables, fiber-rich fruits, quinoa, water berries 🍓',
        desc: 'Your estrogen levels are at peak. Your endurance and energy are highest!'
      };
    } else if (phase === 'Luteal') {
      return {
        workout: 'Pilates, Light Jogging, Swimming',
        intensity: 'Medium (50-60%)',
        pose: 'Cat-Cow Stretch & Legs Up The Wall',
        foods: 'Spicy noodle soups, avocados, wild salmon, sweet potato, nuts 🥜',
        desc: 'Wind down. Progesterone peak may cause bloating; light movement eases gas.'
      };
    } else {
      return {
        workout: 'HIIT & Moderate Cardio',
        intensity: 'High (70%)',
        pose: 'Cobra Pose (Bhujangasana) & Bridge Pose',
        foods: 'Fermented foods (Kimchi, Yogurt), healthy fats, chicken, citrus fruits 🍊',
        desc: 'Estrogen is starting to rise. Great time for muscle building and stamina drills!'
      };
    }
  };

  const plan = getCycleGuidance();

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-10">

      {/* ── Header ── */}
      <div>
        <h2 className="font-serif font-bold text-3xl tracking-tight flex items-center gap-1.5">
          <Sparkles className="w-8 h-8 text-amber-500 animate-pulse-slow" />
          <span>LunaFlow Premium Portal</span>
        </h2>
        <p className="text-sm text-color-secondary font-medium">Unlock advanced couple modes, customized workout designs, and AI diagnostics.</p>
      </div>

      {/* ── Subscription Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">

        {/* Pricing Plan (5 columns) */}
        <div className="md:col-span-5 glass-panel p-6 bg-gradient-to-tr from-pink-500/10 via-purple-500/5 to-white/40 border border-pink-200/50 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 text-[10px] font-black uppercase tracking-wider">
              {coupleMode ? 'Couple Premium Active ✨' : 'Go Premium Pro'}
            </span>
            <div>
              <h3 className="font-serif font-extrabold text-2xl tracking-tight">LunaFlow Couple Mode</h3>
              <p className="text-xs text-color-secondary mt-1">Unlock real-time sync and enable premium cycle tracking tools.</p>
            </div>

            <ul className="space-y-2 text-xs">
              {['Couple Dashboard Sync', 'AI Cycle Health Monitor', 'Personalized Diet & Workout Plans', 'Secret Privacy Disguises'].map((feature, i) => (
                <li key={i} className="flex items-center gap-2 font-semibold">
                  <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            {/* Plan Toggle */}
            <div className="flex rounded-2xl bg-pink-50 p-1 mb-4 border border-pink-100">
              <button
                onClick={() => setSelectedPlan('monthly')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedPlan === 'monthly'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setSelectedPlan('annual')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all relative ${
                  selectedPlan === 'annual'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Annual
                <span className="absolute -top-2 -right-1 bg-emerald-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">
                  -58%
                </span>
              </button>
            </div>

            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-black">{DISPLAY_AMOUNT}</span>
              <span className="text-xs opacity-60">
                {selectedPlan === 'annual' ? '/ year' : '/ month'} (Cancel anytime)
              </span>
            </div>
            {selectedPlan === 'annual' && (
              <p className="text-xs text-emerald-500 font-bold mb-2">🎉 Save 58% vs monthly!</p>
            )}

            {/* ✅ Razorpay CTA Button */}
            <button
              onClick={handleTogglePremium}
              className={`w-full py-3 rounded-2xl font-bold text-sm shadow-premium transition-all ${
                coupleMode
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:scale-[1.01] active:scale-98'
              }`}
            >
              {coupleMode ? 'Couple Premium Unlocked! 💑' : `Pay ${DISPLAY_AMOUNT} via Razorpay 💳`}
            </button>

            {/* Razorpay badge */}
            {!coupleMode && (
              <div className="flex items-center justify-center gap-1.5 mt-3">
                <span className="text-[10px] opacity-40 font-semibold">Powered by</span>
                <span className="text-[10px] font-black text-blue-500 opacity-60">Razorpay</span>
                <span className="text-[10px] opacity-40">🔒 100% Secure</span>
              </div>
            )}

            {coupleMode && (
              <button
                onClick={handleTogglePremium}
                className="w-full mt-2 py-2 rounded-2xl font-semibold text-xs text-slate-400 hover:text-red-400 transition-colors"
              >
                Cancel Subscription
              </button>
            )}
          </div>
        </div>

        {/* Cycle Workout & Diet Guidance (7 columns) */}
        <div className="md:col-span-7 space-y-6">
          <div className="glass-panel p-5 bg-white/40">
            <h3 className="font-serif font-bold text-lg mb-2 flex items-center gap-1.5 text-pink-600 dark:text-pink-300">
              <Activity className="w-5 h-5 text-pink-500" />
              <span>Cycle-Based Diet & Workout Plans</span>
            </h3>
            <p className="text-xs opacity-60 mb-4">Currently optimized for your <strong className="text-pink-500">{cyclePhase.split(' ')[0]}</strong> rhythms.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-white/10 border border-slate-200/60">
                <span className="font-extrabold text-slate-600 dark:text-slate-300 text-[9px] uppercase">Recommended Movement</span>
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-50 mt-1">{plan.workout}</div>
                <div className="text-[10px] text-slate-700 dark:text-slate-300 font-bold mt-0.5">Workout Intensity: {plan.intensity}</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-white/10 border border-slate-200/60">
                <span className="font-extrabold text-slate-600 dark:text-slate-300 text-[9px] uppercase">Soothing Yoga Poses</span>
                <div className="text-sm font-extrabold text-purple-900 dark:text-purple-200 mt-1 truncate">{plan.pose}</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-white/10 border border-slate-200/60 sm:col-span-2">
                <span className="font-extrabold text-slate-600 dark:text-slate-300 text-[9px] uppercase">Comfort Diet & Food Suggestions</span>
                <div className="text-sm font-extrabold text-slate-900 dark:text-slate-50 mt-1">{plan.foods}</div>
              </div>
            </div>

            <div className="mt-4 p-3.5 rounded-2xl bg-pink-100/70 dark:bg-pink-950/40 border border-pink-200/60 text-xs font-bold leading-relaxed text-pink-950 dark:text-pink-200">
              💡 <strong>Luna's Tips:</strong> {plan.desc}
            </div>
          </div>
        </div>
      </div>

      {/* ── AI Irregularity health advisor ── */}
      <div className="glass-panel p-5 bg-white/40">
        <h3 className="font-serif font-bold text-lg mb-1 flex items-center gap-1.5">
          <Info className="w-5 h-5 text-indigo-500" />
          <span>AI Cycle Irregularity guidance (Missed/Early Periods)</span>
        </h3>
        <p className="text-xs opacity-60 mb-4">LunaFlow translates body changes into clear, caring advice.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/40">
            <h4 className="font-bold text-rose-500 mb-1.5">Possible Causes of Irregularities 🩺</h4>
            <ul className="space-y-1.5 list-disc list-inside opacity-90 font-semibold">
              <li>High Cortisol Levels (Stress, study deadlines, anxious sleep).</li>
              <li>Sudden Dietary or Lifestyle alterations.</li>
              <li>Hormonal Imbalance (Estrogen/Progesterone spikes).</li>
              <li>Altered sleep patterns (Sleeping less than 6 hours).</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/40">
            <h4 className="font-bold text-purple-600 dark:text-purple-300 mb-1.5">Self-Care Recommendations 🧘‍♀️</h4>
            <ul className="space-y-1.5 list-disc list-inside opacity-90 font-semibold">
              <li>Sleep 8 hours to restore pituitary clock syncs.</li>
              <li>Hydrate with warm herbal chamomile teas.</li>
              <li>Use the Wellness Room breathing bubble to lower anxiety.</li>
              <li>Perform pregnancy guidance tests if cycle is 7+ days late.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}