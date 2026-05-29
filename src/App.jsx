import React, { useState, useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navigation from './components/Navigation';

// Page Imports
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import CalendarTracker from './pages/CalendarTracker';
import MoodTracker from './pages/MoodTracker';
import AIAssistant from './pages/AIAssistant';
import PartnerDashboard from './pages/PartnerDashboard';
import PartnerAuth from './pages/PartnerAuth';
import GirlfriendDashboard from './pages/GirlfriendDashboard';
import Wellness from './pages/Wellness';
import Analytics from './pages/Analytics';
import Emergency from './pages/Emergency';
import Premium from './pages/Premium';
import Settings from './pages/Settings';

import { Search, Plus, LogOut } from 'lucide-react';

function MainAppContent() {
  const [activePage, setActivePage] = useState('home');
  const {
    privacyDisguise, setPrivacyDisguise,
    privacyNotes, addPrivacyNote,
    user, partnerUser, partnerLogout,
    girlfriendUser, girlfriendLogout,
  } = useContext(AppContext);

  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddDecoyNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    addPrivacyNote(noteTitle, noteContent);
    setNoteTitle('');
    setNoteContent('');
  };

  // ── Privacy Disguise Mode ──
  if (privacyDisguise === 'notes') {
    const filteredNotes = privacyNotes.filter(n =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 p-6 font-sans">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📝</span>
              <h1 className="text-xl font-bold tracking-tight">Cozy Notes Planner</h1>
            </div>
            <button
              onClick={() => setPrivacyDisguise('none')}
              className="w-8 h-8 rounded-full bg-pink-50 hover:bg-pink-100 flex items-center justify-center text-pink-500 hover:scale-110 active:scale-95 transition-all shadow-sm border border-pink-100"
            >💖</button>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search active notes..."
              className="w-full pl-9 pr-4 py-2 border rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-slate-400 text-xs font-semibold" />
          </div>
          <form onSubmit={handleAddDecoyNote} className="p-4 bg-white border rounded-2xl shadow-sm space-y-3">
            <h3 className="font-bold text-xs uppercase opacity-65 flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /><span>Create New Note</span>
            </h3>
            <input type="text" required value={noteTitle} onChange={e => setNoteTitle(e.target.value)}
              placeholder="Note Title" className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white focus:outline-none text-xs font-semibold" />
            <textarea rows="2" value={noteContent} onChange={e => setNoteContent(e.target.value)}
              placeholder="Note details..." className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white focus:outline-none text-xs leading-relaxed" />
            <button type="submit" className="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl transition-all">Add Note Entry</button>
          </form>
          <div className="space-y-3">
            {filteredNotes.map((note) => (
              <div key={note.id} className="p-4 bg-white border rounded-2xl shadow-sm space-y-1.5">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-sm text-slate-800">{note.title}</h4>
                  <span className="text-[9px] text-slate-400 font-semibold">{note.date}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{note.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Public Pages ──
  if (activePage === 'home') return <Home setActivePage={setActivePage} />;
  if (activePage === 'auth') return <Auth setActivePage={setActivePage} />;

  // ─────────────────────────────────────────────────────────────
  // 💑 BOYFRIEND/HUSBAND PORTAL — activePage === 'partner'
  // Sirf BF/Husband dekhta hai — Angel ki stats, care actions
  // ─────────────────────────────────────────────────────────────
  if (activePage === 'partner') {
    if (!partnerUser.isAuthenticated) {
      return <PartnerAuth setActivePage={setActivePage} portalType="partner" />;
    }
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 text-color-primary flex flex-col">
        {/* BF Portal Header */}
        <header className="px-6 py-4 border-b border-teal-100/50 bg-white/70 backdrop-blur-xl flex items-center justify-between shadow-sm sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 flex items-center justify-center shadow-md">
              <span className="text-xl">💑</span>
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                LunaFlow Partner Portal
              </h1>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                Logged in as <span className="text-teal-600 font-bold">{partnerUser.name}</span>
                {partnerUser.connectedTo && (
                  <> · Connected to <span className="text-pink-500 font-bold">{partnerUser.connectedTo}</span></>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setActivePage('home')}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold transition-all">
              ← Back to Home
            </button>
            <button onClick={() => { partnerLogout(); setActivePage('home'); }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200/50 text-rose-600 text-xs font-bold transition-all">
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full">
          {/* ✅ BF ka dashboard — Angel ki stats dekhta hai */}
          <PartnerDashboard />
        </main>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // 🌸 GIRLFRIEND PORTAL — activePage === 'girlfriend'
  // Sirf GF/Angel dekhti hai — apne messages, mood, needs
  // ─────────────────────────────────────────────────────────────
  if (activePage === 'girlfriend') {
    if (!girlfriendUser?.isAuthenticated) {
      return <PartnerAuth setActivePage={setActivePage} portalType="girlfriend" />;
    }
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-fuchsia-50 text-color-primary flex flex-col">
        {/* GF Portal Header */}
        <header className="px-6 py-4 border-b border-pink-100/50 bg-white/70 backdrop-blur-xl flex items-center justify-between shadow-sm sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-400 to-rose-500 flex items-center justify-center shadow-md">
              <span className="text-xl">🌸</span>
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg tracking-tight bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                LunaFlow · Mera Portal
              </h1>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                Logged in as <span className="text-pink-500 font-bold">{girlfriendUser?.name ?? 'Angel'}</span>
                {girlfriendUser?.connectedTo && (
                  <> · Connected with <span className="text-teal-500 font-bold">{girlfriendUser.connectedTo}</span></>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setActivePage('home')}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold transition-all">
              ← Back to Home
            </button>
            <button onClick={() => { girlfriendLogout?.(); setActivePage('home'); }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200/50 text-rose-600 text-xs font-bold transition-all">
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full">
          {/* ✅ GF ka dashboard — apne messages, mood, needs */}
          <GirlfriendDashboard />
        </main>
      </div>
    );
  }

  // ── Private Tracker Pages (Main GF App) ──
  const renderActivePage = () => {
    switch (activePage) {
      case 'dashboard':    return <Dashboard setActivePage={setActivePage} />;
      case 'calendar':     return <CalendarTracker setActivePage={setActivePage} />;
      case 'mood':         return <MoodTracker setActivePage={setActivePage} />;
      case 'ai-assistant': return <AIAssistant />;
      case 'wellness':     return <Wellness />;
      case 'analytics':    return <Analytics />;
      case 'emergency':    return <Emergency />;
      case 'premium':      return <Premium />;
      case 'settings':     return <Settings />;
      default:             return <Dashboard setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-theme-main text-color-primary flex flex-col md:flex-row transition-all duration-500">
      <Navigation activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 p-4 md:p-10 md:pl-72 min-w-0 transition-all duration-500">
        {renderActivePage()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}