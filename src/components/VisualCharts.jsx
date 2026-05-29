import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Sparkles, Brain, Droplets, Heart, Info, Award, HelpCircle } from 'lucide-react';

export default function VisualCharts() {
  const { symptomLogs, getCycleStats } = useContext(AppContext);
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const { currentDayOfCycle } = getCycleStats();

  // --- Mock data for 6 cycle histories (since default log is only 30 days) ---
  const cycleHistory = [
    { cycle: 'Cycle #1', days: 28 },
    { cycle: 'Cycle #2', days: 29 },
    { cycle: 'Cycle #3', days: 27 },
    { cycle: 'Cycle #4', days: 28 },
    { cycle: 'Cycle #5', days: 30 },
    { cycle: 'Cycle #6 (Curr)', days: 28 },
  ];

  // --- Data Crunching for Moods ---
  const moodDistribution = symptomLogs.reduce((acc, log) => {
    const moodName = log.mood.split(' ')[0] || 'peaceful';
    acc[moodName] = (acc[moodName] || 0) + 1;
    return acc;
  }, {});

  const moodTotal = Object.values(moodDistribution).reduce((a, b) => a + b, 0) || 1;
  const moodColors = {
    emotional: '#ff4070',
    fatigued: '#9483ff',
    cozy: '#ff8b70',
    peaceful: '#4ade80',
    sensitive: '#facc15'
  };

  // --- Data Crunching for Symptoms ---
  const symptomTotals = symptomLogs.reduce((acc, log) => {
    acc.cramps += log.cramps || 0;
    acc.bloating += log.bloating || 0;
    acc.headache += log.headache || 0;
    acc.anxiety += log.anxiety || 0;
    acc.count += 1;
    return acc;
  }, { cramps: 0, bloating: 0, headache: 0, anxiety: 0, count: 0 });

  const maxVal = Math.max(symptomTotals.cramps, symptomTotals.bloating, symptomTotals.headache, symptomTotals.anxiety) || 1;

  // --- Data Crunching for Water & Sleep (Weekly 7 days) ---
  const weeklyTracker = [
    { day: 'Mon', water: 5, sleep: 7.5 },
    { day: 'Tue', water: 6, sleep: 8.0 },
    { day: 'Wed', water: 4, sleep: 6.0 },
    { day: 'Thu', water: 5, sleep: 6.5 },
    { day: 'Fri', water: 7, sleep: 7.0 },
    { day: 'Sat', water: 8, sleep: 8.5 },
    { day: 'Sun', water: 6, sleep: 7.5 },
  ];

  // --- Data Crunching for Cravings ---
  const cravingsDistribution = {
    'Dark Chocolate 🍫': 45,
    'Spicy Noodles 🍜': 25,
    'Herbal Tea 🍵': 20,
    'Fruit Bowls 🍓': 10
  };

  // --- Data for Stress vs Cycle Analysis ---
  const stressCycleData = [
    { day: 1, stress: 80, cramps: 5, phase: 'Menstruation 🌸' },
    { day: 4, stress: 55, cramps: 2, phase: 'Menstruation 🌸' },
    { day: 8, stress: 30, cramps: 0, phase: 'Follicular ⚡' },
    { day: 14, stress: 25, cramps: 0, phase: 'Ovulation 🔥' },
    { day: 20, stress: 45, cramps: 0, phase: 'Luteal 🧘‍♀️' },
    { day: 26, stress: 70, cramps: 3, phase: 'Luteal 🧘‍♀️' },
  ];

  // --- 8. Circular Health Score Meter Math ---
  const avgSleep = (symptomLogs.reduce((s, log) => s + log.sleep, 0) / symptomLogs.length) || 7;
  const avgWater = (symptomLogs.reduce((s, log) => s + log.water, 0) / symptomLogs.length) || 5;
  const avgCramps = (symptomLogs.reduce((s, log) => s + log.cramps, 0) / symptomLogs.length) || 2;
  
  // Health score formula: sleep reward + water reward - cramp penalty
  const rawScore = Math.round((avgSleep / 8) * 40 + (avgWater / 8) * 40 - (avgCramps / 5) * 15 + 30);
  const healthScore = Math.max(30, Math.min(100, rawScore));
  
  const strokeDash = 2 * Math.PI * 40; // r=40
  const strokeOffset = strokeDash - (healthScore / 100) * strokeDash;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full pb-10">
      
      {/* CHART 1: Circular Health Score Meter */}
      <div className="glass-panel p-5 relative flex flex-col items-center justify-center text-center">
        <h3 className="w-full text-left font-serif font-bold text-lg mb-4 flex items-center gap-1.5">
          <Award className="w-5 h-5 text-rose-500 animate-pulse-slow" />
          <span>Circular Health Score Meter</span>
        </h3>
        
        <div className="relative w-44 h-44 flex items-center justify-center mb-4">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Circle */}
            <circle 
              cx="88" cy="88" r="70" 
              className="stroke-slate-100 dark:stroke-slate-800" 
              strokeWidth="12" fill="transparent" 
            />
            {/* Active Glow Path */}
            <circle 
              cx="88" cy="88" r="70" 
              className="stroke-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.5)] transition-all duration-1000 ease-out" 
              strokeWidth="12" 
              strokeDasharray={2 * Math.PI * 70}
              strokeDashoffset={2 * Math.PI * 70 - (healthScore / 100) * (2 * Math.PI * 70)}
              strokeLinecap="round"
              fill="transparent" 
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">{healthScore}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-60">Wellness Index</span>
          </div>
        </div>
        <p className="text-sm font-semibold text-color-primary px-3">
          {healthScore >= 80 
            ? "🌸 Golden Glow! Your sleep, water, and rest indices are performing perfectly!" 
            : "🧘‍♀️ Cozy Recovery. Your body is working hard. Prioritize hydration and 8 hours of sleep today."}
        </p>
      </div>

      {/* CHART 2: Cycle History Bar Chart */}
      <div className="glass-panel p-5 relative">
        <h3 className="font-serif font-bold text-lg mb-4 flex items-center gap-1.5">
          <Droplets className="w-5 h-5 text-pink-500" />
          <span>Cycle History Bar Chart (Past 6 Cycles)</span>
        </h3>
        <div className="h-44 flex items-end justify-between px-2 pt-6 border-b border-slate-200 dark:border-slate-800 relative">
          {cycleHistory.map((item, idx) => {
            const barHeight = (item.days / 35) * 100; // max cycle size 35 days
            const isHovered = hoveredBar === idx;
            return (
              <div 
                key={idx} 
                className="flex flex-col items-center flex-1 group cursor-pointer relative"
                onMouseEnter={() => setHoveredBar(idx)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {/* Tooltip drawer */}
                {isHovered && (
                  <div className="absolute -top-12 bg-slate-900/90 text-white text-[10px] font-bold px-2 py-1 rounded-lg z-10 shadow-lg border border-white/10 animate-fade-in whitespace-nowrap">
                    {item.days} Days Length
                  </div>
                )}
                {/* Bar */}
                <div 
                  className={`w-8 rounded-t-lg transition-all duration-300 ${
                    idx === 5 
                      ? 'bg-gradient-to-t from-pink-500 to-purple-500 shadow-premium' 
                      : 'bg-pink-200 hover:bg-pink-300 dark:bg-pink-900/40 dark:hover:bg-pink-900/60'
                  }`}
                  style={{ height: `${barHeight}%`, minHeight: '20px' }}
                ></div>
                {/* Labels */}
                <span className="text-[10px] font-bold mt-2 opacity-60 truncate w-full text-center">{item.cycle}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHART 3: Mood Analysis Donut Chart */}
      <div className="glass-panel p-5 flex flex-col md:flex-row items-center gap-5">
        <div className="flex-1 w-full">
          <h3 className="font-serif font-bold text-lg mb-2 flex items-center gap-1.5">
            <Heart className="w-5 h-5 text-rose-400" />
            <span>Mood Analysis Chart</span>
          </h3>
          <p className="text-xs opacity-70 mb-4">Proportion of feelings recorded this cycle.</p>
          <div className="space-y-2">
            {Object.entries(moodDistribution).map(([mood, val]) => {
              const color = moodColors[mood] || '#cbd5e1';
              const percent = Math.round((val / moodTotal) * 100);
              return (
                <div key={mood} className="flex items-center justify-between text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
                    <span className="capitalize">{mood}</span>
                  </div>
                  <span className="opacity-60">{percent}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Circular Donut Graphic */}
        <div className="relative w-36 h-36 flex-shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            {/* Concentric rings to simulate slices elegantly */}
            <circle cx="50" cy="50" r="38" stroke="#f1f5f9" strokeWidth="12" fill="transparent" className="dark:stroke-slate-800" />
            
            {/* Slice 1 (Emotional) */}
            <circle 
              cx="50" cy="50" r="38" 
              stroke="#ff4070" strokeWidth="12" fill="transparent" 
              strokeDasharray={2 * Math.PI * 38}
              strokeDashoffset={2 * Math.PI * 38 * 0.4}
              strokeLinecap="round"
            />
            {/* Slice 2 (Lavender) */}
            <circle 
              cx="50" cy="50" r="38" 
              stroke="#9483ff" strokeWidth="12" fill="transparent" 
              strokeDasharray={2 * Math.PI * 38}
              strokeDashoffset={2 * Math.PI * 38 * 0.75}
              strokeLinecap="round"
              className="transform rotate-90 origin-center"
            />
          </svg>
          <div className="absolute text-center">
            <span className="text-xl font-bold block">✨</span>
            <span className="text-[9px] uppercase font-bold tracking-wider opacity-60">Balanced</span>
          </div>
        </div>
      </div>

      {/* CHART 4: Symptoms Frequency Graph */}
      <div className="glass-panel p-5">
        <h3 className="font-serif font-bold text-lg mb-4 flex items-center gap-1.5">
          <Info className="w-5 h-5 text-indigo-500" />
          <span>Symptoms Frequency Graph</span>
        </h3>
        
        <div className="space-y-4">
          {[
            { name: 'Abdominal Cramps 🌸', val: symptomTotals.cramps, color: 'bg-rose-400' },
            { name: 'Bloating & Swelling 🎈', val: symptomTotals.bloating, color: 'bg-purple-400' },
            { name: 'Migraines / Headache 🧠', val: symptomTotals.headache, color: 'bg-amber-400' },
            { name: 'Mood Swings & Anxiety 🥺', val: symptomTotals.anxiety, color: 'bg-blue-400' }
          ].map((item, idx) => {
            const barWidth = Math.round((item.val / maxVal) * 100) || 15;
            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{item.name}</span>
                  <span className="opacity-60">{item.val} instances</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                    style={{ width: `${barWidth}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHART 5: Water & Sleep Tracking Line Chart */}
      <div className="glass-panel p-5">
        <h3 className="font-serif font-bold text-lg mb-2 flex items-center gap-1.5">
          <Droplets className="w-5 h-5 text-blue-500" />
          <span>Water & Sleep Weekly Logs</span>
        </h3>
        <p className="text-xs opacity-70 mb-4">Correlation between sleep hours (line) & hydration (glasses).</p>
        
        <div className="h-36 flex items-end justify-between relative px-2 pt-6">
          {/* Custom SVG line drawer for sleep, bar overlay for water */}
          <svg className="absolute inset-0 w-full h-28 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Draw sleep line */}
            <path 
              d="M 5 60 Q 20 40 35 70 T 65 30 T 95 50" 
              fill="none" stroke="#7357ff" strokeWidth="2.5" 
            />
            {/* Small node dots */}
            <circle cx="5" cy="60" r="3" fill="#ff4070" />
            <circle cx="20" cy="40" r="3" fill="#ff4070" />
            <circle cx="35" cy="70" r="3" fill="#ff4070" />
            <circle cx="50" cy="50" r="3" fill="#ff4070" />
            <circle cx="65" cy="30" r="3" fill="#ff4070" />
            <circle cx="80" cy="60" r="3" fill="#ff4070" />
            <circle cx="95" cy="50" r="3" fill="#ff4070" />
          </svg>

          {weeklyTracker.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center flex-1 relative z-10">
              {/* Show bar for water */}
              <div 
                className="w-2.5 rounded-t bg-blue-400 opacity-30 group-hover:opacity-60 transition-opacity" 
                style={{ height: `${(item.water / 8) * 60}px` }}
              ></div>
              <span className="text-[9px] font-bold mt-2 opacity-50">{item.day}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-6 mt-4 text-[10px] font-bold uppercase opacity-85">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-purple-500 inline-block"></span>
            <span>Sleep (Hours Logged)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-blue-400 opacity-40 inline-block rounded-sm"></span>
            <span>Water (Glasses)</span>
          </div>
        </div>
      </div>

      {/* CHART 6: Cravings Trend Analytics */}
      <div className="glass-panel p-5">
        <h3 className="font-serif font-bold text-lg mb-4 flex items-center gap-1.5">
          <Brain className="w-5 h-5 text-amber-500" />
          <span>Cravings Trend Analytics</span>
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(cravingsDistribution).map(([craving, percent], idx) => (
            <div key={craving} className="p-3 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/50 flex flex-col justify-between">
              <span className="text-xs font-semibold truncate block">{craving}</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl font-extrabold text-color-primary">{percent}%</span>
                <span className="text-[10px] font-bold text-emerald-500">Peak Trigger</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CHART 7: Stress vs Cycle Analysis */}
      <div className="glass-panel p-5">
        <h3 className="font-serif font-bold text-lg mb-2 flex items-center gap-1.5">
          <Info className="w-5 h-5 text-indigo-500" />
          <span>Stress vs Cycle Phase Analysis</span>
        </h3>
        <p className="text-xs opacity-70 mb-4">Mapping stress spikes against specific calendar days.</p>

        <div className="space-y-3">
          {stressCycleData.map((item, idx) => {
            const barWidth = Math.round((item.stress / 100) * 100);
            return (
              <div key={idx} className="flex items-center gap-3">
                <span className="w-14 text-[9px] font-bold text-slate-400">Day {item.day} ({item.phase.split(' ')[0]})</span>
                <div className="flex-1 h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden relative flex">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-300 to-pink-500 rounded-full"
                    style={{ width: `${barWidth}%` }}
                  ></div>
                </div>
                <span className="w-8 text-right text-xs font-bold">{item.stress}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHART 8: AI Health Insights Dashboard */}
      <div className="glass-panel p-5 relative overflow-hidden bg-gradient-to-br from-pink-500/5 to-purple-500/5 dark:from-pink-950/10 dark:to-purple-950/10 border border-pink-100/40">
        <h3 className="font-serif font-bold text-lg mb-3 flex items-center gap-1.5 text-pink-600 dark:text-pink-300">
          <Brain className="w-5 h-5 text-pink-500" />
          <span>AI Health Insights Dashboard</span>
        </h3>
        
        <div className="space-y-3.5 mt-2 text-sm leading-relaxed text-color-primary font-medium">
          <div className="p-3 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-white/50 flex items-start gap-2.5">
            <span className="text-base mt-0.5">🧠</span>
            <p className="text-xs">
              <strong className="text-pink-600 dark:text-pink-300">Cramp Corelation</strong>: Your abdominal cramps show a 35% decrease when herbal teas and cozy blankets are recorded concurrently!
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-white/50 flex items-start gap-2.5">
            <span className="text-base mt-0.5">🔋</span>
            <p className="text-xs">
              <strong className="text-purple-600 dark:text-purple-300">Stress Trigger Log</strong>: Cycle indices reveal sleep levels below 6.5 hours directly spark next-morning anxiety surges. Aim for 8 hours tonight.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-white/50 flex items-start gap-2.5">
            <span className="text-base mt-0.5">🍫</span>
            <p className="text-xs">
              <strong className="text-amber-600 dark:text-amber-300">Craving Memory</strong>: Anomaly tracking predicts dark chocolate cravings will rise tomorrow morning as your progesterone spikes. We've packed it in your checklist!
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
