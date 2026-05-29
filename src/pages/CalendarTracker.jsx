import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Calendar as CalendarIcon, Heart, ChevronLeft, ChevronRight, Edit3 } from 'lucide-react';

export default function CalendarTracker({ setActivePage }) {
  const { user, symptomLogs, getCycleStats, getLogForDate, getRelativeDateStr } = useContext(AppContext);
  const [selectedDateOffset, setSelectedDateOffset] = useState(0); // 0 = today
  
  const selectedDateStr = getRelativeDateStr(selectedDateOffset);
  const selectedLog = getLogForDate(selectedDateStr);

  const { 
    currentDayOfCycle, 
    ovulationDayOfCycle, 
    fertileStart, 
    fertileEnd 
  } = getCycleStats();

  // Draw 28-day cycle representation dynamically!
  const daysArray = Array.from({ length: user.cycleLength }, (_, i) => i + 1);

  // Math to map cycle days to actual dates relative to user.lastPeriodDate
  const getCycleDayDateStr = (cycleDay) => {
    const start = new Date(user.lastPeriodDate);
    start.setDate(start.getDate() + (cycleDay - 1));
    return start.toISOString().split('T')[0];
  };

  const getDayType = (day) => {
    if (day <= user.periodLength) {
      return {
        label: 'Flow active 🌸',
        bg: 'bg-rose-100 hover:bg-rose-200 border-rose-300 text-rose-700',
        dot: 'bg-rose-500'
      };
    } else if (day === ovulationDayOfCycle) {
      return {
        label: 'Ovulation Day 🔥',
        bg: 'bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-700',
        dot: 'bg-purple-500'
      };
    } else if (day >= fertileStart && day <= fertileEnd) {
      return {
        label: 'Peak Fertile Window ⚡',
        bg: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-700',
        dot: 'bg-emerald-400'
      };
    } else {
      return {
        label: 'Cozy Recovery 🛌',
        bg: 'bg-white/50 hover:bg-white border-slate-200 text-slate-700 dark:bg-white/5 dark:border-white/10 dark:text-slate-300',
        dot: 'bg-slate-300'
      };
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-10">
      
      {/* Header */}
      <div>
        <h2 className="font-serif font-bold text-3xl tracking-tight flex items-center gap-2">
          <CalendarIcon className="w-8 h-8 text-pink-500" />
          <span>Interactive Cycle Calendar</span>
        </h2>
        <p className="text-sm text-color-secondary font-medium">Color-coded predictions representing your biological clock.</p>
      </div>

      {/* Main layout grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Calendar Day Grid (7 columns) */}
        <div className="md:col-span-8 glass-panel p-6">
          
          {/* Calendar Navigation header */}
          <div className="flex items-center justify-between mb-6">
            <span className="font-serif font-extrabold text-lg">May - June 2026</span>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl hover:bg-white/60 dark:hover:bg-white/5 border border-transparent hover:border-slate-200"><ChevronLeft className="w-4 h-4" /></button>
              <button className="p-2 rounded-xl hover:bg-white/60 dark:hover:bg-white/5 border border-transparent hover:border-slate-200"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Color-coded Legends */}
          <div className="grid grid-cols-4 gap-2 mb-6 text-[10px] uppercase font-bold text-center">
            <div className="p-2 rounded-xl bg-rose-100 text-rose-700 border border-rose-300/30">🌸 Flow</div>
            <div className="p-2 rounded-xl bg-purple-100 text-purple-700 border border-purple-300/30">🔥 Ovulation</div>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-300/30">⚡ Fertile</div>
            <div className="p-2 rounded-xl bg-slate-100 text-slate-600 border border-slate-200/30 dark:bg-white/5 dark:text-slate-400">🛌 Normal</div>
          </div>

          {/* Interactive Date Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Week Labels */}
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(w => (
              <span key={w} className="text-center text-[10px] uppercase font-extrabold opacity-40 py-1">{w}</span>
            ))}
            
            {/* Grid days */}
            {daysArray.map((day) => {
              const dayType = getDayType(day);
              const dateStr = getCycleDayDateStr(day);
              const hasLog = symptomLogs.some(log => log.date === dateStr);
              
              // Calculate if this matches the currently highlighted drawer date
              const isSelected = selectedDateStr === dateStr;

              return (
                <button
                  key={day}
                  onClick={() => {
                    const today = new Date();
                    const target = new Date(dateStr);
                    const diffDays = Math.round((target - today) / (24 * 60 * 60 * 1000)) + 1;
                    setSelectedDateOffset(diffDays);
                  }}
                  className={`aspect-square p-2 rounded-2xl border flex flex-col justify-between transition-all ${dayType.bg} ${
                    isSelected ? 'ring-2 ring-pink-500 scale-102 shadow-premium' : ''
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold">{day}</span>
                    {/* Has logs dot */}
                    {hasLog && <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-ping"></span>}
                  </div>
                  <div className="w-full flex justify-end">
                    <span className={`w-2 h-2 rounded-full ${dayType.dot}`}></span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Details Log Drawer (4 columns) */}
        <div className="md:col-span-4 space-y-6">
          <div className="glass-panel p-5 bg-white/40 border border-white/50 h-full flex flex-col justify-between">
            <div>
              <h3 className="font-serif font-bold text-lg mb-1 flex items-center gap-1.5">
                <Heart className="w-5 h-5 text-pink-500" />
                <span>Log Details</span>
              </h3>
              <p className="text-xs opacity-60 mb-4">{new Date(selectedDateStr).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</p>

              {/* Log Details Content */}
              <div className="space-y-4 text-xs">
                <div className="p-3 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/50">
                  <div className="font-bold opacity-60 uppercase text-[9px] mb-1">Feeling Status</div>
                  <div className="text-sm font-bold capitalize">{selectedLog.mood}</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-white/60 dark:bg-white/5 border border-white/40">
                    <div className="font-bold opacity-50 uppercase text-[8px] mb-0.5">Cramps</div>
                    <div className="text-xs font-black">{selectedLog.cramps}/5</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/60 dark:bg-white/5 border border-white/40">
                    <div className="font-bold opacity-50 uppercase text-[8px] mb-0.5">Bloating</div>
                    <div className="text-xs font-black">{selectedLog.bloating}/5</div>
                  </div>
                </div>

                {selectedLog.cravings && selectedLog.cravings !== 'None' && (
                  <div className="p-3 rounded-2xl bg-pink-50/50 dark:bg-pink-950/20 border border-pink-100 text-pink-700 dark:text-pink-300">
                    <div className="font-bold uppercase text-[9px] opacity-70 mb-0.5">Spike Craving</div>
                    <div className="font-bold">{selectedLog.cravings}</div>
                  </div>
                )}

                <div className="p-3 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/50">
                  <div className="font-bold opacity-60 uppercase text-[9px] mb-1">Notes Taken</div>
                  <p className="text-[11px] leading-relaxed italic opacity-95">
                    {selectedLog.notes || 'No custom notes logged for this cycle date.'}
                  </p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setActivePage('mood')}
              className="w-full py-2.5 mt-6 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-95 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Update Log Records</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
