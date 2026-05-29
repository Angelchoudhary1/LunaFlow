import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Smile, Check, ArrowLeft, Heart, Award } from 'lucide-react';

export default function MoodTracker({ setActivePage }) {
  const { logSymptomsForDate, updateCompanionReaction, getRelativeDateStr, user } = useContext(AppContext);
  const [successMsg, setSuccessMsg] = useState(false);

  // Form State
  const [mood, setMood] = useState('cozy ☕');
  const [cramps, setCramps] = useState(2);
  const [bloating, setBloating] = useState(2);
  const [headache, setHeadache] = useState(0);
  const [anxiety, setAnxiety] = useState(1);
  const [stress, setStress] = useState(40);
  const [sleep, setSleep] = useState(8);
  const [water, setWater] = useState(5);
  const [energy, setEnergy] = useState(60);
  const [cravings, setCravings] = useState('None');
  const [notes, setNotes] = useState('');

  const moodOptions = [
    { label: 'cozy ☕', color: 'bg-orange-100 hover:bg-orange-200 border-orange-300 text-orange-700' },
    { label: 'emotional 🥺', color: 'bg-rose-100 hover:bg-rose-200 border-rose-300 text-rose-700' },
    { label: 'fatigued 🥱', color: 'bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-700' },
    { label: 'peaceful 🍃', color: 'bg-emerald-100 hover:bg-emerald-200 border-emerald-300 text-emerald-700' },
    { label: 'sensitive 🌸', color: 'bg-pink-100 hover:bg-pink-200 border-pink-300 text-pink-700' },
    { label: 'energetic ⚡', color: 'bg-yellow-100 hover:bg-yellow-200 border-yellow-300 text-yellow-700' }
  ];

  const cravingOptions = [
    { label: 'None', emoji: '✨' },
    { label: 'Dark Chocolate 🍫', emoji: '🍫' },
    { label: 'Spicy Noodles 🍜', emoji: '🍜' },
    { label: 'Warm Herbal Tea 🍵', emoji: '🍵' },
    { label: 'Cold Ice Cream 🍦', emoji: '🍦' },
    { label: 'Strong Coffee ☕', emoji: '☕' }
  ];

  const handleSaveLog = (e) => {
    e.preventDefault();
    const todayStr = getRelativeDateStr(0);
    
    const loggedData = {
      mood,
      cramps,
      bloating,
      headache,
      anxiety,
      stress,
      sleep,
      water,
      energy,
      cravings,
      notes
    };

    // Save logs to history context
    logSymptomsForDate(todayStr, loggedData);
    
    // Update Companion reactions
    updateCompanionReaction(mood, cramps);

    // Show Success celebration!
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      setActivePage('dashboard');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-24 md:pb-10 relative">
      
      {/* Success Celebration Alert Overlay */}
      {successMsg && (
        <div className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center backdrop-blur-md">
          <div className="glass-panel p-8 bg-white text-center max-w-sm border border-pink-200/50 shadow-2xl flex flex-col items-center gap-4 animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-4xl shadow-inner animate-bounce">
              ✨🏆
            </div>
            <div>
              <h3 className="font-serif font-bold text-2xl">Log Success!</h3>
              <p className="text-xs text-color-secondary font-medium mt-1">Logged successfully! +20 Streak points added 🌸. Luna is cuddling you!</p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setActivePage('dashboard')}
          className="p-2.5 rounded-2xl hover:bg-white/60 dark:hover:bg-white/5 border border-slate-200 dark:border-white/10"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="font-serif font-bold text-3xl tracking-tight flex items-center gap-1.5">
            <Smile className="w-8 h-8 text-pink-500" />
            <span>Daily Log & Symptoms Tracker</span>
          </h2>
          <p className="text-xs text-color-secondary font-medium">Add emotional feelings and physical status logs below.</p>
        </div>
      </div>

      <form onSubmit={handleSaveLog} className="space-y-6">
        
        {/* SECTION 1: Mood selections */}
        <div className="glass-panel p-5 bg-white/40">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 opacity-75">1. How is your emotional mood?</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {moodOptions.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setMood(opt.label)}
                className={`py-3 px-4 rounded-2xl border text-xs font-bold transition-all flex items-center justify-between ${opt.color} ${
                  mood === opt.label 
                    ? 'ring-2 ring-pink-500 scale-102 shadow-premium font-black' 
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <span className="capitalize">{opt.label}</span>
                {mood === opt.label && <Check className="w-4 h-4 text-pink-600 flex-shrink-0" />}
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 2: Physical Symptoms ranges */}
        <div className="glass-panel p-5 bg-white/40 space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-2 opacity-75">2. Physical symptoms log</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Cramps */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="flex items-center gap-1">🌸 Abdominal Cramps</span>
                <span className="text-pink-600 font-bold">{cramps}/5</span>
              </div>
              <input 
                type="range" min="0" max="5" 
                value={cramps} onChange={e => setCramps(parseInt(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] opacity-50 font-bold uppercase"><span>None</span><span>Severe</span></div>
            </div>

            {/* Bloating */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="flex items-center gap-1">🎈 Bloating & Swelling</span>
                <span className="text-purple-600 font-bold">{bloating}/5</span>
              </div>
              <input 
                type="range" min="0" max="5" 
                value={bloating} onChange={e => setBloating(parseInt(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] opacity-50 font-bold uppercase"><span>None</span><span>Intense</span></div>
            </div>

            {/* Headache */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="flex items-center gap-1">🧠 Migraine & Headache</span>
                <span className="text-amber-600 font-bold">{headache}/5</span>
              </div>
              <input 
                type="range" min="0" max="5" 
                value={headache} onChange={e => setHeadache(parseInt(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] opacity-50 font-bold uppercase"><span>None</span><span>Severe</span></div>
            </div>

            {/* Anxiety */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="flex items-center gap-1">🥺 Emotional Anxiety</span>
                <span className="text-blue-600 font-bold">{anxiety}/5</span>
              </div>
              <input 
                type="range" min="0" max="5" 
                value={anxiety} onChange={e => setAnxiety(parseInt(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] opacity-50 font-bold uppercase"><span>Calm</span><span>Heavy</span></div>
            </div>
          </div>
        </div>

        {/* SECTION 3: Vital indices & stress */}
        <div className="glass-panel p-5 bg-white/40 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-2 opacity-75">3. Vital health scores</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stress */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>⚡ Stress Rating</span>
                <span className="font-bold">{stress}%</span>
              </div>
              <input 
                type="range" min="10" max="100" step="5"
                value={stress} onChange={e => setStress(parseInt(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* Energy */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>🔋 Energy Index</span>
                <span className="font-bold">{energy}%</span>
              </div>
              <input 
                type="range" min="10" max="100" step="5"
                value={energy} onChange={e => setEnergy(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Sleep */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span>🛌 Sleep Hours</span>
                <span className="font-bold">{sleep} hrs</span>
              </div>
              <input 
                type="range" min="4" max="12" step="0.5"
                value={sleep} onChange={e => setSleep(parseFloat(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: Personalized Cravings */}
        <div className="glass-panel p-5 bg-white/40">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 opacity-75">4. Any personalized cravings?</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {cravingOptions.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setCravings(opt.label)}
                className={`py-3 px-4 rounded-2xl border text-xs font-bold transition-all flex items-center justify-between ${
                  cravings === opt.label 
                    ? 'bg-pink-500 text-white ring-2 ring-pink-400 scale-102 border-pink-500 shadow-premium' 
                    : 'bg-white/60 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 border-slate-100 dark:border-white/10 text-color-primary'
                }`}
              >
                <span>{opt.label}</span>
                <span className="text-lg">{opt.emoji}</span>
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 5: Notes */}
        <div className="glass-panel p-5 bg-white/40">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-3 opacity-75">5. Cozy Notes & thoughts</h3>
          <textarea 
            rows="3"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Write down any physical feelings, details, or self-care reminders..."
            className="w-full px-4 py-3 rounded-2xl border border-pink-200/50 bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs leading-relaxed"
          ></textarea>
        </div>

        {/* Submit */}
        <button 
          type="submit"
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-sm shadow-premium hover:opacity-95 hover:scale-[1.01] active:scale-98 transition-all"
        >
          Commit Log Entry 🌸✨
        </button>

      </form>

    </div>
  );
}
