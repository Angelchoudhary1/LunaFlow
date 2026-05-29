import React, { useState } from 'react';
import { AlertOctagon, Heart, Flame, ShieldAlert, Sparkles, Plus, Check, X, Phone, MessageCircle, Video } from 'lucide-react';

export default function Emergency() {
  // --- Tea Builder State ---
  const [ingredients, setIngredients] = useState([]);
  const [brewed, setBrewed] = useState(false);

  // --- Consult Modal State ---
  const [showConsultModal, setShowConsultModal] = useState(false);

  const ingredientOptions = [
    { name: 'Chamomile 🍵', desc: 'Relaxes muscle spasms.' },
    { name: 'Ginger Root 🫚', desc: 'Powerful anti-inflammatory.' },
    { name: 'Peppermint 🍃', desc: 'Soothes bloating & cramps.' },
    { name: 'Pure Honey 🍯', desc: 'Natural antioxidant sweetener.' }
  ];

  const consultOptions = [
    {
      icon: '📞',
      label: 'Call Doctor',
      desc: 'Dial women\'s health helpline directly',
      color: 'bg-green-500 hover:bg-green-600',
      action: () => window.open('tel:+911800118600', '_self')
    },
    {
      icon: '💬',
      label: 'WhatsApp Consult',
      desc: 'Chat with a gynaecologist on WhatsApp',
      color: 'bg-emerald-500 hover:bg-emerald-600',
      action: () => window.open('https://wa.me/911800118600?text=I need help with severe menstrual cramps', '_blank')
    },
    {
      icon: '🏥',
      label: 'Book Appointment',
      desc: 'Schedule an online consultation',
      color: 'bg-blue-500 hover:bg-blue-600',
      action: () => window.open('https://www.practo.com/gynecologist', '_blank')
    },
    {
      icon: '🚨',
      label: 'Emergency Help',
      desc: 'Call 112 for severe emergency',
      color: 'bg-red-500 hover:bg-red-600',
      action: () => window.open('tel:112', '_self')
    }
  ];

  const handleToggleIngredient = (name) => {
    if (ingredients.includes(name)) {
      setIngredients(prev => prev.filter(i => i !== name));
    } else {
      setIngredients(prev => [...prev, name]);
    }
    setBrewed(false);
  };

  const handleBrewTea = () => {
    if (ingredients.length === 0) return;
    setBrewed(true);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-10">

      {/* Consult Modal */}
      {showConsultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 space-y-4 relative animate-fade-in">
            
            {/* Close button */}
            <button
              onClick={() => setShowConsultModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
            >
              <X className="w-4 h-4 opacity-60" />
            </button>

            <div>
              <h3 className="font-serif font-bold text-xl text-red-600 dark:text-red-400 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" />
                Professional Consultation
              </h3>
              <p className="text-xs opacity-60 mt-1">Choose how you want to connect with a specialist.</p>
            </div>

            <div className="space-y-2.5">
              {consultOptions.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => { opt.action(); setShowConsultModal(false); }}
                  className={`w-full py-3 px-4 rounded-2xl ${opt.color} text-white font-bold text-xs shadow-md transition-all flex items-center gap-3`}
                >
                  <span className="text-lg">{opt.icon}</span>
                  <div className="text-left">
                    <div className="font-black">{opt.label}</div>
                    <div className="font-medium opacity-80 text-[10px]">{opt.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            <p className="text-[9px] opacity-40 text-center font-semibold">
              If it's a life-threatening emergency, always call 112 immediately.
            </p>
          </div>
        </div>
      )}
      
      {/* Top Header */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-red-500 to-pink-600 text-white flex items-center justify-between shadow-premium relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 blur-xl"></div>
        <div className="space-y-1 relative z-10">
          <span className="inline-block px-3 py-0.5 rounded-full bg-white/20 text-[9px] uppercase font-black tracking-widest mb-1">Emergency Help</span>
          <h2 className="font-serif font-extrabold text-2xl tracking-tight flex items-center gap-2">
            <AlertOctagon className="w-6 h-6 text-yellow-300 animate-bounce" />
            <span>Abdominal Cramp SOS</span>
          </h2>
          <p className="text-xs opacity-90">Instant therapeutic solutions to soothe heavy flows and severe pain days.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Hot Tea Builder & Acupressure (7 columns) */}
        <div className="md:col-span-7 space-y-6">
          
          {/* 1. Interactive Hot Tea Recipe Builder */}
          <div className="glass-panel p-5 bg-white/40">
            <h3 className="font-serif font-bold text-base mb-1 flex items-center gap-1.5 text-orange-600 dark:text-orange-400">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>Cozy Herbal Tea Recipe Builder</span>
            </h3>
            <p className="text-xs opacity-60 mb-4">Select calming ingredients to brew a therapeutic cup of cramp relief tea.</p>
            
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              {ingredientOptions.map((opt) => {
                const isSelected = ingredients.includes(opt.name);
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => handleToggleIngredient(opt.name)}
                    className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                      isSelected 
                        ? 'bg-gradient-to-tr from-amber-100 to-orange-50 dark:from-orange-950/20 dark:to-orange-900/20 border-orange-300 text-orange-800 dark:text-orange-300 shadow-sm scale-[1.01]' 
                        : 'bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 border-slate-100 dark:border-white/10'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="text-xs font-bold">{opt.name}</span>
                      {isSelected ? <Check className="w-3.5 h-3.5 text-orange-600 flex-shrink-0" /> : <Plus className="w-3.5 h-3.5 opacity-40 flex-shrink-0" />}
                    </div>
                    <span className="text-[10px] opacity-75 mt-1.5 leading-relaxed font-semibold">{opt.desc}</span>
                  </button>
                );
              })}
            </div>

            {ingredients.length > 0 && (
              <button
                onClick={handleBrewTea}
                className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-all active:scale-98"
              >
                Brew Soothing Cup ☕✨
              </button>
            )}

            {brewed && (
              <div className="mt-4 p-4 rounded-2xl bg-gradient-to-tr from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border border-orange-200/50 text-xs leading-relaxed text-orange-900 dark:text-orange-300 animate-fade-in">
                <span className="text-lg block mb-1">☕ Soothing Tea Ready!</span>
                <strong className="block font-bold">Preparation instructions:</strong>
                <ol className="list-decimal list-inside space-y-1 mt-1 opacity-90 font-semibold">
                  <li>Boil 250ml of clean fresh water.</li>
                  <li>Steep {ingredients.map(i => i.split(' ')[0]).join(', ')} for 6-8 minutes under a closed lid.</li>
                  <li>Drink slowly while sitting in a reclining posture with a heating pad on your abdomen.</li>
                </ol>
              </div>
            )}
          </div>

          {/* 2. Acupressure Points Guide */}
          <div className="glass-panel p-5 bg-white/40">
            <h3 className="font-serif font-bold text-base mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span>Therapeutic Acupressure Points for Cramp Relief</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/40">
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 text-[9px] uppercase font-bold tracking-widest mb-1.5">Spleen 6 (SP6)</span>
                <h4 className="font-bold mb-1">Location: Lower leg</h4>
                <p className="opacity-90 leading-relaxed font-semibold">
                  Located four finger-widths above the inner ankle bone on the back of the lower shin. Massage firmly with your thumb in circular paths for 2-3 minutes to ease pelvic spasms.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-white/5 border border-white/40">
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-[9px] uppercase font-bold tracking-widest mb-1.5">Large Intestine 4 (LI4)</span>
                <h4 className="font-bold mb-1">Location: Hand web</h4>
                <p className="opacity-90 leading-relaxed font-semibold">
                  Located in the fleshy web between your thumb and index finger. Press firmly in a squeezing path to relieve headaches, uterine contractions, and associated anxiety blocks.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Severe Cramps advice & Consultations (5 columns) */}
        <div className="md:col-span-5 space-y-6">
          
          {/* Severe cramps guidance */}
          <div className="glass-panel p-5 bg-white/40">
            <h3 className="font-serif font-bold text-base mb-3 flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Severe Cramps Cheat Sheet</span>
            </h3>
            <ul className="space-y-3 text-xs opacity-95">
              <li className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-rose-500 mt-0.5">🛋️</span>
                <span>
                  <strong className="font-bold block">Uterine Recline</strong>
                  Lie down in a fetal position or bolster your knees with a pillow. This shifts pressure off your lower spine.
                </span>
              </li>
              <li className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-rose-500 mt-0.5">🛀</span>
                <span>
                  <strong className="font-bold block">Epsom Warm Bath</strong>
                  Magnesium sulfate in epsom salts dissolves in warm baths, relaxing smooth uterine muscles directly.
                </span>
              </li>
              <li className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-rose-500 mt-0.5">💊</span>
                <span>
                  <strong className="font-bold block">Cramp Relievers</strong>
                  If logged intensity is over 4, consult your doctor about standard anti-inflammatory relievers.
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Doctor Consultation — now opens modal */}
          <div className="glass-panel p-5 bg-gradient-to-tr from-red-500/5 to-pink-500/5 border border-red-200/30 flex flex-col justify-between">
            <div>
              <h3 className="font-serif font-bold text-base mb-1 flex items-center gap-1.5 text-red-600 dark:text-red-400">
                <ShieldAlert className="w-4 h-4 text-red-500" />
                <span>Professional Consultation</span>
              </h3>
              <p className="text-[11px] leading-relaxed opacity-85 mb-4">
                If your cramps feel severe, irregular, or you suspect cycle anomalies, connect instantly with a friendly women's health specialist.
              </p>
            </div>
            
            {/* ✅ Button now opens modal instead of broken tel: link */}
            <button
              onClick={() => setShowConsultModal(true)}
              className="w-full py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs shadow-md transition-all text-center block"
            >
              Consult Luna Doc 📞
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}