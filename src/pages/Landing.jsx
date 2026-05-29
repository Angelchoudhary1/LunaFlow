import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Sun, Moon, ArrowRight } from 'lucide-react';

export default function Landing() {
  const { theme, setTheme } = useContext(AppContext);

  const toggleTheme = () => {
    const next = theme === 'theme-pink' ? 'theme-lavender' : theme === 'theme-lavender' ? 'theme-night' : theme === 'theme-night' ? 'theme-pastel' : 'theme-pink';
    setTheme(next);
  };

  return (
    <div className="min-h-screen bg-theme-main text-color-primary flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-white/70 to-white/40 dark:from-slate-900/60 dark:to-slate-900/30">
        <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600 mb-4">
          LunaFlow Premium Portal
        </h1>
        <p className="text-lg text-color-secondary mb-6">
          Seamless, elegant, and completely sound‑free.
        </p>
        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold shadow-md hover:shadow-lg transition-all"
        >
          {theme === 'theme-night' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          Change Theme
        </button>
      </section>

      {/* Hidden‑Message Section */}
      <section className="p-8 bg-white/30 dark:bg-white/5 backdrop-blur-xl border-t border-white/20">
        <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Secret Corner</h2>
        <p className="invisible-text text-base">
          This text is deliberately invisible – it blends with the background. It can be revealed by selecting the text.
        </p>
      </section>

      {/* Long Content Sections */}
      <section className="p-12 bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20">
        <div className="max-w-4xl mx-auto space-y-8">
          <article className="glass-panel p-6">
            <h3 className="font-serif font-bold text-xl mb-2 text-slate-800 dark:text-white">Feature 1 – Partner Sync</h3>
            <p className="text-sm text-color-secondary">
              Real‑time partner dashboard without any clunky audio alerts. Fully responsive and themed.
            </p>
          </article>
          <article className="glass-panel p-6">
            <h3 className="font-serif font-bold text-xl mb-2 text-slate-800 dark:text-white">Feature 2 – Cycle Insights</h3>
            <p className="text-sm text-color-secondary">
              Beautiful radial charts, premium UI, and hidden help texts that you can reveal on hover.
            </p>
          </article>
          <article className="glass-panel p-6">
            <h3 className="font-serif font-bold text-xl mb-2 text-slate-800 dark:text-white">Feature 3 – Wellness Library</h3>
            <p className="text-sm text-color-secondary">
              A curated library of articles, all stylized with glass‑morphism, no background sounds.
            </p>
          </article>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-6 text-center text-xs text-color-secondary bg-white/40 dark:bg-white/5 border-t border-white/20">
        © 2026 LunaFlow. All rights reserved.
      </footer>
    </div>
  );
}
