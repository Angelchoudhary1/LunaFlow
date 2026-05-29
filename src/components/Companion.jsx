import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Heart, Sparkles, Cookie, Hand, Smile } from 'lucide-react';

export default function Companion() {
  const { companion, interactWithCompanion, theme } = useContext(AppContext);
  const [clickEffect, setClickEffect] = useState(false);

  const handleAction = (action) => {
    interactWithCompanion(action);
    setClickEffect(true);
    setTimeout(() => setClickEffect(false), 800);
  };

  // SVG parameters based on emotion
  const getPetFace = () => {
    switch (companion.currentEmotion) {
      case 'worried':
        return (
          <>
            {/* Worried / Comforting Eyes */}
            <ellipse cx="38" cy="45" rx="3.5" ry="4.5" fill="#4d2d34" />
            <ellipse cx="62" cy="45" rx="3.5" ry="4.5" fill="#4d2d34" />
            {/* Eyebrows angled down */}
            <path d="M33 39 Q38 41 42 38" stroke="#4d2d34" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M58 38 Q62 41 67 39" stroke="#4d2d34" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Soft sad mouth */}
            <path d="M47 54 Q50 51 53 54" stroke="#4d2d34" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Slight blush */}
            <circle cx="32" cy="50" r="4" fill="#ffccd4" opacity="0.6" />
            <circle cx="68" cy="50" r="4" fill="#ffccd4" opacity="0.6" />
          </>
        );
      case 'sleepy':
        return (
          <>
            {/* Sleeping curved lines for eyes */}
            <path d="M33 46 Q38 50 43 46" stroke="#4d2d34" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M57 46 Q62 50 67 46" stroke="#4d2d34" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Cute sleep mouth */}
            <path d="M48 53 Q50 56 52 53" stroke="#4d2d34" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            {/* Big pink blushes */}
            <circle cx="31" cy="51" r="5" fill="#ffccd4" opacity="0.8" />
            <circle cx="69" cy="51" r="5" fill="#ffccd4" opacity="0.8" />
            {/* Floating Zzz */}
            <text x="75" y="25" className="text-[12px] font-bold fill-purple-400 animate-bounce">z</text>
            <text x="82" y="16" className="text-[14px] font-bold fill-purple-400 animate-pulse-slow">Z</text>
          </>
        );
      case 'comfort':
        return (
          <>
            {/* Heart Eyes */}
            <path d="M33 42 C30 38, 35 34, 38 38 C41 34, 46 38, 43 42 L38 47 Z" fill="#ff4070" />
            <path d="M57 42 C54 38, 59 34, 62 38 C65 34, 70 38, 67 42 L62 47 Z" fill="#ff4070" />
            {/* Open happy smile */}
            <path d="M46 51 Q50 56 54 51" stroke="#4d2d34" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Soft cheeks */}
            <circle cx="30" cy="50" r="5" fill="#ffccd4" opacity="0.8" />
            <circle cx="70" cy="50" r="5" fill="#ffccd4" opacity="0.8" />
          </>
        );
      case 'happy':
      default:
        return (
          <>
            {/* Happy Eyes */}
            <ellipse cx="38" cy="45" rx="4" fill="#4d2d34" />
            <ellipse cx="62" cy="45" rx="4" fill="#4d2d34" />
            {/* Happy W-mouth */}
            <path d="M46 52 Q48 54 50 52 Q52 54 54 52" stroke="#4d2d34" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Cute cheeks */}
            <circle cx="31" cy="51" r="4.5" fill="#ffccd4" opacity="0.75" />
            <circle cx="69" cy="51" r="4.5" fill="#ffccd4" opacity="0.75" />
            {/* Forehead twinkle */}
            <path d="M50 32 L51 35 L54 36 L51 37 L50 40 L49 37 L46 36 L49 35 Z" fill="#fef5d1" className="animate-spin-slow" />
          </>
        );
    }
  };

  return (
    <div className="glass-panel p-5 relative overflow-hidden flex flex-col md:flex-row items-center gap-5 bg-white/40 dark:bg-white/5 border border-white/40 shadow-premium transition-all duration-300">
      {/* Sparkles active overlay */}
      {clickEffect && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
          <div className="w-full h-full bg-pink-300/10 backdrop-blur-[1px] absolute top-0 left-0"></div>
          <Sparkles className="w-16 h-16 text-yellow-300 animate-ping absolute" />
          <Heart className="w-12 h-12 text-rose-400 animate-bounce absolute" />
        </div>
      )}

      {/* SVG Cute Pet Renderer */}
      <div className="relative w-36 h-36 flex-shrink-0 cursor-pointer hover:scale-105 transition-transform duration-300" onClick={() => handleAction('pet')}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Shadow of pet */}
          <ellipse cx="50" cy="90" rx="30" ry="6" fill="#000" opacity="0.08" />

          {/* FLUFFY TAIL */}
          <path 
            d="M72 65 C85 65, 92 50, 85 40 C78 30, 68 45, 72 65" 
            fill={theme === 'theme-lavender' ? '#7357ff' : theme === 'theme-night' ? '#4f4582' : theme === 'theme-pastel' ? '#ff8b70' : '#ff6b8b'}
            className="animate-wave origin-bottom-left" 
            style={{ animationDuration: '4s' }}
          />
          <path d="M82 45 C86 42, 88 38, 85 40 C82 42, 80 48, 82 45" fill="#faf9f6" /> {/* Tail Tip */}

          {/* Cute pointy fox ears */}
          <path d="M22 42 L12 18 C15 15, 28 24, 30 32 Z" fill={theme === 'theme-lavender' ? '#7357ff' : theme === 'theme-night' ? '#4f4582' : theme === 'theme-pastel' ? '#ff8b70' : '#ff6b8b'} />
          <path d="M24 38 L17 22 C18 20, 26 26, 28 32 Z" fill="#ffe5d9" /> {/* Inner Ear Left */}
          
          <path d="M78 42 L88 18 C85 15, 72 24, 70 32 Z" fill={theme === 'theme-lavender' ? '#7357ff' : theme === 'theme-night' ? '#4f4582' : theme === 'theme-pastel' ? '#ff8b70' : '#ff6b8b'} />
          <path d="M76 38 L83 22 C82 20, 74 26, 72 32 Z" fill="#ffe5d9" /> {/* Inner Ear Right */}

          {/* Circular Head */}
          <circle cx="50" cy="50" r="28" fill={theme === 'theme-lavender' ? '#9483ff' : theme === 'theme-night' ? '#4f4582' : theme === 'theme-pastel' ? '#ffccd4' : '#ff8b70'} />
          
          {/* White face cheeks layout */}
          <path d="M24 54 C24 64, 40 70, 50 68 C60 70, 76 64, 76 54 C76 44, 60 48, 50 48 C40 48, 24 44, 24 54" fill="#faf9f6" />

          {/* Nose */}
          <polygon points="47,60 53,60 50,64" fill="#4d2d34" />

          {/* Render face expression depending on active state */}
          {getPetFace()}

          {/* Tiny cute paws */}
          <circle cx="36" cy="80" r="5" fill="#faf9f6" stroke="#e0dbff" strokeWidth="1" />
          <circle cx="64" cy="80" r="5" fill="#faf9f6" stroke="#e0dbff" strokeWidth="1" />
        </svg>
        
        {/* Adorable little level tag */}
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full border border-white/50 shadow-md">
          Lv. {companion.level}
        </span>
      </div>

      {/* Bubble text & interactive controls */}
      <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
        {/* Dialogue Bubble */}
        <div className="relative p-3.5 rounded-2xl bg-white/75 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-premium-inner text-color-primary font-medium text-sm leading-relaxed mb-3">
          <div className="absolute left-6 -top-2 w-4 h-4 bg-white/75 dark:bg-night-800 rotate-45 border-t border-l border-white/60 dark:border-white/10 hidden md:block"></div>
          <p className="flex items-start gap-1 font-sans">
            <span className="text-xl">💬</span> 
            <span>{companion.dialogue}</span>
          </p>
        </div>

        {/* Level EXP status */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs font-semibold opacity-70 mb-1">
            <span>Luna's Happiness: {companion.happiness}%</span>
            <span>EXP: {companion.exp}/{companion.maxExp}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden shadow-inner flex">
            <div 
              className="h-full bg-gradient-to-r from-pink-400 to-purple-500 transition-all duration-500"
              style={{ width: `${(companion.exp / companion.maxExp) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Interaction controls */}
        <div className="grid grid-cols-3 gap-2">
          <button 
            onClick={() => handleAction('pet')}
            className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl text-xs font-semibold bg-pink-100 hover:bg-pink-200 dark:bg-pink-950/30 dark:hover:bg-pink-900/30 border border-pink-200/50 text-pink-700 dark:text-pink-300 transition-all active:scale-95"
          >
            <Hand className="w-3.5 h-3.5" />
            <span>Scratch Ears</span>
          </button>
          
          <button 
            onClick={() => handleAction('treat')}
            className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl text-xs font-semibold bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/30 dark:hover:bg-purple-900/30 border border-purple-200/50 text-purple-700 dark:text-purple-300 transition-all active:scale-95"
          >
            <Cookie className="w-3.5 h-3.5" />
            <span>Feed Snack</span>
          </button>
          
          <button 
            onClick={() => handleAction('cuddle')}
            className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl text-xs font-semibold bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/30 dark:hover:bg-amber-900/30 border border-amber-200/50 text-amber-700 dark:text-amber-300 transition-all active:scale-95"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Snuggle Fox</span>
          </button>
        </div>
      </div>
    </div>
  );
}
