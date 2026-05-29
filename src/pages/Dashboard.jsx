import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Companion from '../components/Companion';
import { 
  Heart, 
  Calendar, 
  Sparkles, 
  CheckSquare, 
  Square, 
  Gift, 
  AlertCircle, 
  Droplet,
  Coffee,
  Activity
} from 'lucide-react';

export default function Dashboard({ setActivePage }) {
  const { 
    user, 
    checklist, 
    toggleChecklistItem, 
    getCycleStats, 
    getLogForDate, 
    getRelativeDateStr 
  } = useContext(AppContext);

  const { 
    currentDayOfCycle, 
    isPeriodActive, 
    daysUntilNextPeriod, 
    cyclePhase, 
    phaseDescription 
  } = getCycleStats();

  const todayLog = getLogForDate(getRelativeDateStr(0));

  // Circular calculations for the main cycle dashboard gauge
  const progressPercent = (currentDayOfCycle / user.cycleLength) * 100;
  const strokeDash = 2 * Math.PI * 80;
  const strokeOffset = strokeDash - (progressPercent / 100) * strokeDash;

  // Smart alerts content based on phase
  const getPrepAlerts = () => {
    if (isPeriodActive) {
      return {
        title: "Carry heating pad and snacks 🍫",
        desc: "Your cramps tend to spike on flow days. A warm tea will soothe you.",
        icon: AlertCircle,
        color: "from-rose-50 to-pink-50 dark:from-rose-950/20 dark:to-pink-950/20 text-rose-600 dark:text-rose-400 border-rose-100"
      };
    } else if (currentDayOfCycle > user.cycleLength - 3) {
      return {
        title: "Carry pads today 💖",
        desc: "Your cycle starts in less than 48 hours. Be prepared, lovely!",
        icon: AlertCircle,
        color: "from-amber-50 to-rose-50 dark:from-amber-950/20 dark:to-rose-950/20 text-amber-600 dark:text-amber-400 border-amber-100"
      };
    } else {
      return {
        title: "Stay hydrated & vibrant 💧",
        desc: "You are currently in your high energy phase. Let's hit our hydration targets!",
        icon: Sparkles,
        color: "from-blue-50 to-emerald-50 dark:from-blue-950/20 dark:to-emerald-950/20 text-blue-600 dark:text-blue-400 border-blue-100"
      };
    }
  };

  const alertData = getPrepAlerts();
  const AlertIcon = alertData.icon;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-10">
      
      {/* Top Banner Greetings */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-serif font-bold text-3xl tracking-tight">Hello, Lovely {user.name} 🌸</h2>
          <p className="text-sm text-color-secondary font-medium">You are in your <strong className="text-pink-500">{cyclePhase.split(' ')[0]}</strong>. Be gentle with yourself.</p>
        </div>
        
        {/* Daily Streak widget */}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/50 border border-white/60 shadow-premium-inner">
          <span className="text-xl">🔥</span>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-60">Log Streak</div>
            <div className="text-sm font-black text-pink-600 dark:text-pink-300">{user.streak} Days Active</div>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Radial Cycle Gauge (Take 5 columns) */}
        <div className="md:col-span-5 glass-panel p-6 flex flex-col items-center justify-center text-center">
          <h3 className="w-full text-left font-serif font-bold text-lg mb-4 flex items-center gap-1.5">
            <Calendar className="w-5 h-5 text-pink-500" />
            <span>Cycle Ring</span>
          </h3>

          <div className="relative w-52 h-52 flex items-center justify-center mb-4">
            {/* SVG Progress Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="104" cy="104" r="80" stroke="#f1f5f9" strokeWidth="10" fill="transparent" className="dark:stroke-slate-800" />
              <circle 
                cx="104" 
                cy="104" 
                r="80" 
                className="stroke-pink-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)]" 
                strokeWidth="10" 
                strokeDasharray={strokeDash}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
                fill="transparent" 
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">Day</span>
              <span className="text-5xl font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">{currentDayOfCycle}</span>
              <span className="text-[10px] font-bold text-slate-400 mt-1">of {user.cycleLength} days</span>
            </div>
          </div>

          <div className="space-y-1.5 px-2">
            <span className="inline-block px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 text-xs font-bold uppercase tracking-wider">
              {isPeriodActive ? 'Flow Active' : `${daysUntilNextPeriod} Days Until Next`}
            </span>
            <p className="text-xs text-color-secondary font-medium leading-relaxed mt-2">{phaseDescription}</p>
          </div>
        </div>

        {/* RIGHT COLUMN: Prep Alerts, Carry Checklist, Quick logs (Take 7 columns) */}
        <div className="md:col-span-7 space-y-6">
          
          {/* 1. Smart Preparation Warning Card */}
          <div className={`p-4 rounded-3xl border flex gap-3 shadow-sm ${alertData.color}`}>
            <AlertIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="min-w-0">
              <h4 className="font-bold text-sm truncate">{alertData.title}</h4>
              <p className="text-xs opacity-90 leading-relaxed mt-0.5">{alertData.desc}</p>
            </div>
          </div>

          {/* 2. Smart Carry Checklist */}
          <div className="glass-panel p-5 bg-white/40">
            <h3 className="font-serif font-bold text-lg mb-1 flex items-center gap-1.5">
              <CheckSquare className="w-5 h-5 text-purple-500" />
              <span>Smart Carry Checklist</span>
            </h3>
            <p className="text-xs opacity-60 mb-4">Pack items before heading out today!</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleChecklistItem(item.id)}
                  className={`flex items-center gap-3 p-3 rounded-2xl text-left border transition-all ${
                    item.packed 
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200/50 text-emerald-800 dark:text-emerald-300' 
                      : 'bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 border-slate-100 dark:border-slate-800'
                  }`}
                >
                  {item.packed 
                    ? <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    : <Square className="w-4 h-4 opacity-50 flex-shrink-0" />
                  }
                  <span className="text-xs font-semibold truncate">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Companion Widget integration */}
      <Companion />

      {/* Simulated Partner Quick Notification Block */}
      {user.partnerConnected && (
        <div className="p-4 rounded-3xl bg-emerald-500/10 dark:bg-emerald-950/20 border border-emerald-500/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center text-lg shadow-inner">
              💑
            </div>
            <div>
              <h4 className="font-bold text-xs">Ashish's Partner Link Active</h4>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">They will see your cramps logs and craved foods automatically.</p>
            </div>
          </div>
          <button 
            onClick={() => setActivePage('partner')}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-extrabold tracking-wider uppercase transition-all"
          >
            Manage Link
          </button>
        </div>
      )}

    </div>
  );
}
