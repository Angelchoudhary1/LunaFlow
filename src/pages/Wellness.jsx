import React, { useState, useEffect, useRef } from 'react';
import { Music, Wind, Gamepad2, Smile, RefreshCw, Play, Pause, Square } from 'lucide-react';

// Unique sticker for each bubble — all different!
const BUBBLE_STICKERS = [
  '🌸', '💜', '🌙', '⭐', '🦋', '🌺', '💫', '🍀',
  '🌈', '🎀', '🍭', '🌻', '💎', '🫧', '🕊️', '🌷'
];

export default function Wellness() {
  // --- 1. Soundscape Player State ---
  const [activeSound, setActiveSound] = useState('Rain');
  const [isPlaying, setIsPlaying] = useState(false);

  const sounds = [
    { name: 'Cozy Rain 🌧️', type: 'Rain' },
    { name: 'Campfire Crackle 🔥', type: 'Fire' },
    { name: 'Lofi Spa Vibes ☕', type: 'Lofi' },
    { name: 'Calming Piano 🎹', type: 'Piano' }
  ];

  // --- 2. Breathing Bubble State ---
  const [breathPhase, setBreathPhase] = useState('Inhale');
  const [timer, setTimer] = useState(4);
  const [breathingActive, setBreathingActive] = useState(true); // ✅ NEW: stop/start control
  const breathingRef = useRef(null);

  useEffect(() => {
    if (!breathingActive) {
      clearInterval(breathingRef.current);
      return;
    }

    breathingRef.current = setInterval(() => {
      setTimer(t => {
        if (t === 1) {
          setBreathPhase(prev => {
            if (prev === 'Inhale') return 'Hold';
            if (prev === 'Hold') return 'Exhale';
            return 'Inhale';
          });
          return 4;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(breathingRef.current);
  }, [breathingActive, breathPhase]);

  const handleStopBreathing = () => {
    setBreathingActive(false);
    setBreathPhase('Inhale');
    setTimer(4);
  };

  const handleStartBreathing = () => {
    setBreathPhase('Inhale');
    setTimer(4);
    setBreathingActive(true);
  };

  // --- Audio playback ---
  const audioRef = useRef(null);
  const soundUrls = {
    Rain: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    Fire: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    Lofi: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    Piano: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = soundUrls[activeSound] || '';
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [activeSound, isPlaying]);

  // --- 3. Bubble Popper State ---
  const [bubbles, setBubbles] = useState(() =>
    Array.from({ length: 16 }, (_, i) => ({ id: i, popped: false }))
  );
  const [popScore, setPopScore] = useState(0);

  const handlePop = (id) => {
    setBubbles(prev => prev.map(b => {
      if (b.id === id && !b.popped) {
        setPopScore(s => s + 1);
        return { ...b, popped: true };
      }
      return b;
    }));
  };

  const handleResetBubbles = () => {
    setBubbles(Array.from({ length: 16 }, (_, i) => ({ id: i, popped: false })));
    setPopScore(0);
  };

  // Breathing bubble colors per phase
  const phaseColors = {
    Inhale: 'bg-teal-100/60 border-teal-200/50 shadow-teal-200/40',
    Hold:   'bg-pink-100/50 border-pink-200/40 shadow-pink-200/30',
    Exhale: 'bg-slate-100/40 border-slate-200/40 shadow-none',
  };

  const phaseScale = {
    Inhale: 'scale-110',
    Hold:   'scale-110',
    Exhale: 'scale-90',
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-10">

      {/* Header */}
      <div>
        <h2 className="font-serif font-bold text-3xl tracking-tight flex items-center gap-1.5">
          <Wind className="w-8 h-8 text-teal-500 animate-pulse" />
          <span>Comfort & Wellness Room</span>
        </h2>
        <p className="text-sm text-color-secondary font-medium">A silent, safe emotional chamber to calm stress and relax cramps.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        {/* LEFT COLUMN */}
        <div className="md:col-span-7 space-y-6">

          {/* 1. Breathing Bubble */}
          <div className="glass-panel p-6 flex flex-col items-center justify-center text-center relative overflow-hidden bg-white/40">
            <h3 className="w-full text-left font-serif font-bold text-base mb-4 flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-teal-500" />
              <span>Anxiety Calming Breathing Bubble</span>
            </h3>

            {/* Bubble Graphic */}
            <div className="relative w-48 h-48 flex items-center justify-center my-4">
              <div className={`absolute inset-0 rounded-full bg-teal-300/10 blur-xl transition-all duration-[4000ms] ${
                breathPhase === 'Inhale' ? 'scale-125 opacity-100' :
                breathPhase === 'Hold'   ? 'scale-125 opacity-70' : 'scale-75 opacity-20'
              }`} />

              <div className={`w-40 h-40 rounded-full border flex flex-col items-center justify-center text-center shadow-lg transition-all duration-[3000ms] ease-in-out
                ${phaseColors[breathPhase]} ${breathingActive ? phaseScale[breathPhase] : 'scale-100 opacity-60'}`}
              >
                {breathingActive ? (
                  <>
                    <span className="text-base font-extrabold text-teal-800 dark:text-teal-300 uppercase tracking-widest">
                      {breathPhase}
                    </span>
                    <span className="text-3xl font-black mt-1 text-slate-800 dark:text-slate-100">{timer}s</span>
                  </>
                ) : (
                  <span className="text-sm font-bold text-slate-400 px-4">Paused</span>
                )}
              </div>
            </div>

            {/* Hint text */}
            <p className="text-xs text-color-secondary font-semibold max-w-sm mt-1 min-h-[2rem]">
              {!breathingActive && 'Press Start to begin your breathing session 🌿'}
              {breathingActive && breathPhase === 'Inhale' && 'Slowly fill your lungs with warm soothing air... 💨'}
              {breathingActive && breathPhase === 'Hold' && 'Hold gently. Let your abdominal walls relax fully... 🧘‍♀️'}
              {breathingActive && breathPhase === 'Exhale' && 'Slowly release all stress, pressure, and cramp tension... 🍃'}
            </p>

            {/* ✅ Stop / Start controls */}
            <div className="flex items-center gap-3 mt-4">
              {breathingActive ? (
                <button
                  onClick={handleStopBreathing}
                  className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-600 font-bold text-xs border border-rose-200 transition-all active:scale-95"
                >
                  <Square className="w-3.5 h-3.5 fill-rose-500" />
                  Stop Session
                </button>
              ) : (
                <button
                  onClick={handleStartBreathing}
                  className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  Start Session
                </button>
              )}
            </div>
          </div>

          {/* 2. Soundscape Player */}
          <div className="glass-panel p-5 bg-white/40">
            <h3 className="font-serif font-bold text-base mb-2 flex items-center gap-1.5">
              <Music className="w-4 h-4 text-pink-500" />
              <span>Cozy Sleep Sounds & Soundscapes</span>
            </h3>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-white/40 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📻</span>
                <div>
                  <h4 className="font-bold text-xs">SoundScape Mode: {activeSound}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                    {isPlaying ? 'Playing therapeutic ambient audio wave...' : 'Audio paused. Press play to start.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {isPlaying && (
                  <div className="flex items-end h-4 mr-2">
                    <span className="sound-bar"></span>
                    <span className="sound-bar" style={{ animationDelay: '0.2s' }}></span>
                    <span className="sound-bar" style={{ animationDelay: '0.4s' }}></span>
                    <span className="sound-bar" style={{ animationDelay: '0.1s' }}></span>
                  </div>
                )}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`px-4 py-1.5 rounded-xl text-[10px] uppercase font-black transition-all flex items-center gap-1.5 ${
                    isPlaying
                      ? 'bg-rose-500 hover:bg-rose-600 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                  }`}
                >
                  {isPlaying
                    ? <><Pause className="w-3 h-3" /> Pause</>
                    : <><Play className="w-3 h-3 fill-white" /> Play Sound</>
                  }
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {sounds.map((sound) => (
                <button
                  key={sound.type}
                  onClick={() => { setActiveSound(sound.type); setIsPlaying(true); }}
                  className={`py-2 px-3 rounded-xl border text-[11px] font-bold text-left transition-all ${
                    activeSound === sound.type
                      ? 'bg-gradient-to-tr from-pink-500 to-purple-600 text-white border-pink-500 shadow-md scale-102'
                      : 'bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 border-slate-100 dark:border-white/10'
                  }`}
                >
                  {sound.name}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="md:col-span-5 space-y-6">

          {/* Bubble Popper */}
          <div className="glass-panel p-5 bg-white/40 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-serif font-bold text-base mb-1 flex items-center gap-1.5">
                <Gamepad2 className="w-4 h-4 text-pink-500" />
                <span>Cozy Bubble Popper Wrap</span>
              </h3>
              <p className="text-xs opacity-60 mb-4">Click and pop bubbles to relieve stress and focus your mind.</p>

              {/* Bubble Grid */}
              <div className="grid grid-cols-4 gap-2 bg-white/60 dark:bg-white/5 border border-white/50 p-3 rounded-3xl mb-4">
                {bubbles.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handlePop(b.id)}
                    disabled={b.popped}
                    style={{ width: '48px', height: '48px' }}
                    className={`rounded-full transition-all duration-300 transform flex items-center justify-center text-sm shadow-inner mx-auto
                      ${b.popped
                        ? 'bg-slate-100/50 border border-slate-200/30 scale-75 opacity-30 cursor-default'
                        : 'bg-gradient-to-tr from-pink-300 to-purple-400 border border-white/40 hover:scale-110 active:scale-75 cursor-pointer shadow-md hover:shadow-pink-200/50'
                      }`}
                  >
                    {b.popped
                      ? <span>{BUBBLE_STICKERS[b.id]}</span>
                      : <span className="w-1.5 h-1.5 bg-white/70 rounded-full" />
                    }
                  </button>
                ))}
              </div>
            </div>

            {/* Score + Reset */}
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="font-semibold">
                Pops completed: <strong className="text-pink-600">{popScore}/16</strong>
                {popScore === 16 && <span className="ml-2 text-emerald-500 font-bold">All popped! 🎉</span>}
              </span>
              <button
                onClick={handleResetBubbles}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5 font-bold flex items-center gap-1 transition-all active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset wrap</span>
              </button>
            </div>
          </div>

          {/* Meditation Mantra */}
          <div className="glass-panel p-4 bg-gradient-to-tr from-indigo-500/5 to-pink-500/5 border border-indigo-200/30">
            <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1">
              <Smile className="w-3.5 h-3.5" />
              <span>Cycle Meditation Mantra</span>
            </h4>
            <p className="text-[11px] leading-relaxed italic opacity-95">
              "My body is beautiful and working perfectly in harmony. Every phase of my cycle serves a purpose to regenerate, rest, and strengthen my soul. I deserve comfort, care, and peaceful quietness today." 🌸🧘‍♀️
            </p>
          </div>

        </div>
      </div>

      <audio ref={audioRef} loop hidden />
    </div>
  );
}