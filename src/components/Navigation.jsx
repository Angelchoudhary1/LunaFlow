import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Home, 
  Layers, 
  Calendar, 
  Smile, 
  MessageCircle, 
  Users, 
  Music, 
  BarChart2, 
  AlertTriangle, 
  Sparkles, 
  Settings 
} from 'lucide-react';

export default function Navigation({ activePage, setActivePage }) {
  const { partnerActions, user } = useContext(AppContext);
  const unreadPartnerCount = partnerActions.filter(a => !a.read).length;

  const navItems = [
    { id: 'dashboard', name: 'Tracker', icon: Layers, color: 'text-rose-500' },
    { id: 'calendar', name: 'Calendar', icon: Calendar, color: 'text-purple-500' },
    { id: 'mood', name: 'Log', icon: Smile, color: 'text-amber-500' },
    { id: 'ai-assistant', name: 'Luna AI', icon: MessageCircle, color: 'text-blue-500' },
    { id: 'partner', name: 'Partner', icon: Users, color: 'text-emerald-500', badge: unreadPartnerCount },
    { id: 'wellness', name: 'Wellness', icon: Music, color: 'text-teal-500' },
    { id: 'analytics', name: 'Insights', icon: BarChart2, color: 'text-indigo-500' },
    { id: 'premium', name: 'Premium', icon: Sparkles, color: 'text-amber-500', premium: true },
    { id: 'emergency', name: 'Cramp SOS', icon: AlertTriangle, color: 'text-red-500' },
    { id: 'settings', name: 'Settings', icon: Settings, color: 'text-slate-500' }
  ];

  return (
    <>
      {/* 1. MOBILE BOTTOM FLOATING NAVIGATION (Hidden on Desktop) */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <div className="glass-panel px-4 py-2 flex items-center justify-around bg-opacity-80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`relative flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                  isActive ? 'scale-110 text-pink-500' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Icon className={`w-6 h-6 transition-transform duration-300 ${isActive ? 'stroke-[2.5px] drop-shadow-md' : 'stroke-[1.8px]'}`} />
                <span className="text-[10px] font-medium mt-0.5">{item.name}</span>
                
                {/* Active Indicator Dot */}
                {isActive && (
                  <span className="absolute -bottom-1 w-1 h-1 bg-pink-500 rounded-full animate-pulse"></span>
                )}

                {/* Badge Notification */}
                {item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          
          {/* Quick Menu Button for other items */}
          <button
            onClick={() => setActivePage(activePage === 'settings' ? 'dashboard' : 'settings')}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
              ['wellness', 'analytics', 'emergency', 'premium', 'settings'].includes(activePage) 
                ? 'scale-110 text-pink-500' 
                : 'text-slate-400'
            }`}
          >
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-medium mt-0.5">More</span>
          </button>
        </div>
      </div>

      {/* 2. DESKTOP STICKY SIDEBAR (Hidden on Mobile) */}
      <aside className="hidden md:flex flex-col w-64 fixed left-0 top-0 bottom-0 z-40 p-4 border-r border-white/20 bg-white/40 backdrop-blur-xl theme-night:bg-night-900/60 transition-all duration-500">
        {/* App Logo */}
        <div className="flex items-center gap-3 px-3 py-6 select-none cursor-pointer" onClick={() => setActivePage('home')}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-400 to-rose-500 flex items-center justify-center shadow-premium animate-pulse-slow">
            <span className="text-xl">🌸</span>
          </div>
          <div>
            <h1 className="font-serif font-bold text-xl tracking-tight bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent theme-night:from-pink-400 theme-night:to-purple-400">
              LunaFlow
            </h1>
            <p className="text-[10px] uppercase tracking-wider font-semibold opacity-60">
              Your Cozy Companion
            </p>
          </div>
        </div>

        {/* User Mini Profile */}
        <div className="mx-2 mb-6 p-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-white/40 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center text-lg shadow-inner">
            {user.avatar.includes('🦊') ? '🦊' : user.avatar.includes('🐰') ? '🐰' : '🐱'}
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-sm truncate">{user.name}</div>
            <div className="text-xs text-slate-400 flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Day {3 + 1} of cycle
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 px-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-r from-pink-400/20 to-purple-400/10 border-l-4 border-pink-500 text-pink-600 dark:text-pink-300 shadow-premium-inner pl-4' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/30 dark:hover:bg-white/5 hover:translate-x-1'
                }`}
              >
                <Icon className={`w-5 h-5 ${item.color} ${isActive ? 'scale-110 stroke-[2.5px]' : 'opacity-80'}`} />
                <span className="flex-1 text-left">{item.name}</span>

                {item.premium && (
                  <span className="bg-amber-100 dark:bg-amber-950/40 text-amber-600 text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-md border border-amber-300/40">
                    Pro
                  </span>
                )}

                {item.badge > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-bounce">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick SOS Card */}
        <div className="mt-auto p-4 rounded-2xl bg-gradient-to-tr from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 border border-red-100 dark:border-red-950/40 text-center">
          <p className="text-xs font-semibold text-red-600 dark:text-red-400 mb-2">Feeling severe cramps? 🥺</p>
          <button 
            onClick={() => setActivePage('emergency')} 
            className="w-full bg-red-500 hover:bg-red-600 text-white text-xs font-bold py-2 rounded-xl transition-all duration-300 shadow-md shadow-red-200 dark:shadow-none hover:shadow-lg"
          >
            Open Cramp SOS
          </button>
        </div>
      </aside>
    </>
  );
}
