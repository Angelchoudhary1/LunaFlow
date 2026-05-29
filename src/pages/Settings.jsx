import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Settings as SettingsIcon, Shield, Sliders, Palette, Heart, Check } from 'lucide-react';

export default function Settings() {
  const { 
    theme, 
    setTheme, 
    user, 
    setUser, 
    privacyDisguise, 
    setPrivacyDisguise 
  } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: user.name,
    partnerName: user.partnerName,
    cycleLength: user.cycleLength,
    periodLength: user.periodLength,
    lastPeriodDate: user.lastPeriodDate // ✅ new field
  });

  const [success, setSuccess] = useState(false);

  const themes = [
    { id: 'theme-pink', name: 'Soft Pink Mode 🌸', bg: 'from-pink-100 to-rose-50 border-pink-200' },
    { id: 'theme-lavender', name: 'Calm Lavender Mode 🪻', bg: 'from-purple-100 to-indigo-50 border-purple-200' },
    { id: 'theme-night', name: 'Cozy Night Mode 🌌', bg: 'from-slate-900 via-slate-800 to-indigo-950 border-indigo-900 text-white' },
    { id: 'theme-pastel', name: 'Cute Pastel Mode 🍑', bg: 'from-orange-100 to-yellow-50 border-orange-200' }
  ];

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      name: formData.name,
      partnerName: formData.partnerName,
      cycleLength: parseInt(formData.cycleLength) || 28,
      periodLength: parseInt(formData.periodLength) || 5,
      lastPeriodDate: formData.lastPeriodDate // ✅ save karo
    }));
    
    setSuccess(true);
    setTimeout(() => setSuccess(false), 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-10 relative">
      
      {/* Save Success Alert */}
      {success && (
        <div className="fixed bottom-20 right-6 z-50 p-4 rounded-2xl bg-pink-500 text-white font-bold text-xs shadow-lg border border-pink-300 flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>Profile configuration saved! 🌸</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-slate-500/10 flex items-center justify-center text-2xl">
          ⚙️
        </div>
        <div>
          <h2 className="font-serif font-bold text-3xl tracking-tight">Configuration & Preferences</h2>
          <p className="text-sm text-color-secondary font-medium">Fine-tune your themes, secret privacy disguises, and profile settings.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Profile & Themes (7 columns) */}
        <div className="md:col-span-7 space-y-6">
          
          {/* 1. Profile Setup Form */}
          <form onSubmit={handleSaveProfile} className="glass-panel p-5 bg-white/40 space-y-4">
            <h3 className="font-serif font-bold text-lg mb-2 flex items-center gap-1.5">
              <Sliders className="w-5 h-5 text-pink-500" />
              <span>Bio details Editor</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase opacity-65 mb-1">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase opacity-65 mb-1">Partner's Name</label>
                <input 
                  type="text" 
                  value={formData.partnerName}
                  onChange={e => setFormData({ ...formData, partnerName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase opacity-65 mb-1">Cycle Duration (days)</label>
                <input 
                  type="number" 
                  value={formData.cycleLength}
                  onChange={e => setFormData({ ...formData, cycleLength: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase opacity-65 mb-1">Flow length (days)</label>
                <input 
                  type="number" 
                  value={formData.periodLength}
                  onChange={e => setFormData({ ...formData, periodLength: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white text-xs font-semibold"
                />
              </div>

              {/* ✅ NEW: Last Period Start Date — full width */}
              <div className="col-span-2">
                <label className="block text-[10px] font-bold uppercase opacity-65 mb-1">
                  Last Period Start Date 🩸
                </label>
                <input 
                  type="date" 
                  value={formData.lastPeriodDate}
                  onChange={e => setFormData({ ...formData, lastPeriodDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-pink-200/50 bg-white/60 focus:bg-white text-xs font-semibold"
                />
                <p className="text-[9px] opacity-50 mt-1 font-medium">
                  Isko sahi set karo — calendar, cycle day, aur ovulation sab isi se calculate hote hain.
                </p>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs shadow-md transition-all"
            >
              Update Settings Bio
            </button>
          </form>

          {/* 2. Cozy Theme Picker */}
          <div className="glass-panel p-5 bg-white/40">
            <h3 className="font-serif font-bold text-lg mb-4 flex items-center gap-1.5">
              <Palette className="w-5 h-5 text-purple-500" />
              <span>Cozy Theme Modes Selection</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {themes.map((t) => {
                const isActive = theme === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`p-4 rounded-2xl border bg-gradient-to-tr text-left flex items-center justify-between transition-all ${t.bg} ${
                      isActive ? 'ring-2 ring-pink-500 scale-102 font-bold shadow-md' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span className="text-xs font-semibold">{t.name}</span>
                    {isActive && <Check className="w-4 h-4 text-pink-600 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Secret Privacy disguise (5 columns) */}
        <div className="md:col-span-5 space-y-6">
          
          <div className="glass-panel p-5 bg-white/40 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-serif font-bold text-lg mb-1 flex items-center gap-1.5 text-indigo-600 dark:text-indigo-300">
                <Shield className="w-5 h-5 text-indigo-500" />
                <span>Secret Privacy Disguise Mode</span>
              </h3>
              <p className="text-xs opacity-60 mb-4">Disguise the Period Tracker instantly behind a decoy system.</p>

              <div className="space-y-3.5 mb-6 text-xs">
                <p className="leading-relaxed opacity-95">
                  When active, opening this website displays a fully interactive, decoy <strong>Cozy Notes App</strong>. To return to the tracker dashboard, simply click the secret <strong>glowing Heart emoji 💖</strong> in the notes header.
                </p>

                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase opacity-65">Choose Decoy Disguise</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setPrivacyDisguise('none')}
                      className={`py-2 px-3 rounded-xl border font-bold text-[10px] uppercase transition-all ${
                        privacyDisguise === 'none'
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                          : 'bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 border-slate-100 dark:border-white/10 text-color-primary'
                      }`}
                    >
                      No Disguise
                    </button>
                    
                    <button
                      onClick={() => setPrivacyDisguise('notes')}
                      className={`py-2 px-3 rounded-xl border font-bold text-[10px] uppercase transition-all ${
                        privacyDisguise === 'notes'
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                          : 'bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 border-slate-100 dark:border-white/10 text-color-primary'
                      }`}
                    >
                      Notes App 📝
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-indigo-500/10 dark:bg-indigo-950/20 border border-indigo-500/20 text-[10px] text-indigo-700 dark:text-indigo-300 font-semibold leading-relaxed">
              💡 <strong>Demo Guidance:</strong> Set Decoy to <strong>Notes App</strong>, then click anywhere on dashboard to trigger notes disguise. Tap the pink 💖 note header to return.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}