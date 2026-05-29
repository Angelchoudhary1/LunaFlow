import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  Heart, Send, CheckCircle, Gift, AlertCircle, ShoppingBag,
  Coffee, Video, Smile, Activity, Calendar, Sparkles, User, Clock
} from 'lucide-react';

// Local Storage Keys
const LS_REPLIES = "lunaflow-gf-replies";
const LS_NEEDS = "lunaflow-gf-needs";
const LS_MOOD = "lunaflow-gf-mood";
const LS_ACTIONS = "lunaflow-partner-actions";

export default function PartnerDashboard() {
  const {
    partnerUser,
    getCycleStats,
    getLogForDate,
    getRelativeDateStr,
    user
  } = useContext(AppContext);

  // States for live polling
  const [gfMood, setGfMood] = useState(null);
  const [gfNeeds, setGfNeeds] = useState([]);
  const [gfReplies, setGfReplies] = useState({});
  const [partnerMessages, setPartnerMessages] = useState([]);

  // Local component states
  const [customNote, setCustomNote] = useState("");
  const [toastMessage, setToastMessage] = useState(null);

  // Helper to load and save local storage values
  const loadLS = (key, fallback) => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveLS = (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  };

  // Poll state every 3 seconds to ensure real-time responsiveness
  const pollData = () => {
    setGfMood(loadLS(LS_MOOD, null));
    setGfNeeds(loadLS(LS_NEEDS, []));
    setGfReplies(loadLS(LS_REPLIES, {}));
    setPartnerMessages(loadLS(LS_ACTIONS, []));
  };

  useEffect(() => {
    pollData();
    const timer = setInterval(pollData, 3000);
    return () => clearInterval(timer);
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Get Cycle Stats and Logs
  const { cyclePhase, phaseDescription, isPeriodActive } = getCycleStats();
  const todayLog = getLogForDate(getRelativeDateStr(0));

  // Partner Action triggers (Chocolate, Garam Khana, etc.)
  const executeCareAction = (actionType, title, detailText) => {
    const currentActions = loadLS(LS_ACTIONS, []);
    const newAction = {
      id: Date.now(),
      type: actionType,
      from: partnerUser.name || "Ashish",
      message: title,
      detail: detailText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };

    const updated = [newAction, ...currentActions];
    setPartnerMessages(updated);
    saveLS(LS_ACTIONS, updated);
    triggerToast(`Sent: "${title}" to her inbox! 💌`);
  };

  // Send a custom comfort message
  const handleSendCustomNote = (e) => {
    e.preventDefault();
    if (!customNote.trim()) return;

    executeCareAction("comfort_note", customNote.trim(), `Sent from Partner Portal`);
    setCustomNote("");
  };

  // Fulfill a Girlfriend Need/Request
  const handleFulfillRequest = (requestId) => {
    const currentNeeds = loadLS(LS_NEEDS, []);
    let fulfilledTitle = "";

    const updatedNeeds = currentNeeds.map(need => {
      if (need.id === requestId) {
        fulfilledTitle = need.needs?.join(", ") || need.customNote || "Request";
        return { ...need, done: true };
      }
      return need;
    });

    setGfNeeds(updatedNeeds);
    saveLS(LS_NEEDS, updatedNeeds);

    // Send confirmation in partner messages
    executeCareAction(
      "order",
      `Fulfill ho gaya: ${fulfilledTitle} 💝`,
      `Fulfilled by ${partnerUser.name || "Ashish"} at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    );

    triggerToast(`Marked "${fulfilledTitle}" as fulfilled! 🥰`);
  };

  // Premade message suggestions
  const messageShortcuts = [
    "I love you sweetie, rest up! ❤️",
    "Heating pad is ready, herbal tea is warm ☕",
    "Take a deep breath. I'm right here with you 🌸",
    "You're doing amazing, my queen. 👑"
  ];

  // Tailored partner care instructions based on current cycle phase
  const getCycleAdvice = () => {
    if (cyclePhase.includes("Menstrual") || isPeriodActive) {
      return "She is currently on her period. Progesterone & estrogen are low, causing cramps and fatigue. Keep her warm, make her cozy tea, and be extra patient today.";
    } else if (cyclePhase.includes("Luteal")) {
      return "PMS might be kicking in. She might experience fatigue or emotional swings. Highly recommend ordering some dark chocolate or scheduling a movie night to wind down.";
    } else if (cyclePhase.includes("Ovulatory")) {
      return "Peak energy and high spirits! Celebrate her glowing mood, plan an outdoor date or dinner, and enjoy this active phase together.";
    }
    return "Estrogen levels are rising, and she's gaining energy. A great time to check in, support her projects, and encourage her self-care routines.";
  };

  // Advice based on active mood
  const getMoodAdvice = (moodId) => {
    switch (moodId) {
      case "pain":
        return "She is hurting! Offer to warm up her heating pad, brew some warm tea, or order pain relievers using the actions below.";
      case "emotional":
        return "Feelings are extra intense right now. Be an empathetic listener, avoid giving unsolicited logic, and send a sweet comfort message.";
      case "tired":
        return "Her energy is fully drained. Order a hot comfort meal so she doesn't have to think about dinner, and let her rest peacefully.";
      case "hungry":
        return "She is hungry! Find out what comfort food she wants, or surprise her with a delivery using 'Order Garam Khana'.";
      case "happy":
        return "Yay! She's feeling positive. Send a cute response to keep the good vibes flowing!";
      case "ok":
        return "Doing okay! Keep checking in gently and remind her you're here.";
      default:
        return "Send a sweet check-in message to let her know you're thinking about her.";
    }
  };

  return (
    <div className="space-y-8 font-sans pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-xl border border-emerald-500 animate-bounce">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      {/* ── Cycle & Stats Overview ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Cycle Phase Card */}
        <div className="md:col-span-2 bg-white/80 backdrop-blur-xl border border-teal-100/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-500 bg-teal-50 px-3 py-1 rounded-full border border-teal-100/30">
                Partner Insight Portal
              </span>
              <span className="text-xs font-bold text-slate-400">
                Connected to <span className="text-pink-500 font-extrabold">{user.name}</span>
              </span>
            </div>
            <h2 className="text-2xl font-serif font-black text-teal-800 leading-tight">
              {cyclePhase}
            </h2>
            <p className="text-sm text-slate-600 mt-2 font-medium leading-relaxed">
              {phaseDescription}
            </p>
          </div>

          <div className="mt-5 p-4 bg-teal-50/50 border border-teal-100/30 rounded-2xl">
            <h4 className="text-xs font-extrabold text-teal-700 uppercase tracking-wider flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 fill-teal-500" /> How to Care for Her:
            </h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              {getCycleAdvice()}
            </p>
          </div>
        </div>

        {/* Live Symptom Log Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-teal-100/50 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-500" /> Today's Stats
          </h3>

          <div className="space-y-3">
            {/* Energy */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-600">
                <span>Energy Level</span>
                <span className="text-teal-600">{todayLog?.energy ?? 80}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${todayLog?.energy ?? 80}%` }}
                />
              </div>
            </div>

            {/* Pain / Cramps */}
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                😣 Pain / Cramps
              </span>
              <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                (todayLog?.cramps ?? 0) >= 4
                  ? "bg-rose-50 text-rose-600 border border-rose-100"
                  : (todayLog?.cramps ?? 0) >= 2
                  ? "bg-amber-50 text-amber-600 border border-amber-100"
                  : "bg-teal-50 text-teal-600 border border-teal-100"
              }`}>
                {todayLog?.cramps ?? 0}/5
              </span>
            </div>

            {/* Cravings */}
            <div className="flex justify-between items-center py-1">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                🎁 Cravings
              </span>
              <span className="text-xs font-extrabold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                {todayLog?.cravings ?? "None logged"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Workspace Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Side Command Actions */}
        <div className="md:col-span-7 space-y-8">
          
          {/* Active Mood Monitor */}
          <div className="bg-white/80 backdrop-blur-xl border border-teal-100/50 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Smile className="w-4 h-4 text-teal-500" /> Active Mood Sync
            </h3>

            {gfMood ? (
              <div className="flex gap-4 items-start p-4 bg-teal-50/30 border border-teal-100/30 rounded-2xl">
                <span className="text-5xl">{gfMood.emoji || "🙂"}</span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-teal-800 text-sm">
                      Angel is feeling: "{gfMood.label}"
                    </h4>
                    <span className="text-[10px] text-slate-400 font-bold bg-white px-2 py-0.5 rounded-full border border-slate-100">
                      {gfMood.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {getMoodAdvice(gfMood.id)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-slate-400 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl">
                <p className="text-xs font-bold">She hasn't logged a mood yet today.</p>
              </div>
            )}
          </div>

          {/* Sweet Message Composer */}
          <div className="bg-white/80 backdrop-blur-xl border border-teal-100/50 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> Send Comfort Note
            </h3>

            <form onSubmit={handleSendCustomNote} className="space-y-3">
              <div className="relative">
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Likh kar send karo... e.g., I love you, rest up sweetie! 💕"
                  className="w-full px-5 py-4 pr-14 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-400/40 text-xs font-bold text-slate-700 shadow-inner"
                />
                <button
                  type="submit"
                  disabled={!customNote.trim()}
                  className="absolute right-2 top-2 bottom-2 w-10 h-10 rounded-xl bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center transition-all disabled:opacity-30 active:scale-95 shadow-md"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="space-y-2">
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Quick Suggestions</p>
              <div className="flex gap-2 flex-wrap">
                {messageShortcuts.map((text, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      executeCareAction("comfort_note", text, "Quick message");
                    }}
                    className="text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-100/50 hover:bg-teal-100 hover:scale-102 active:scale-98 transition-all px-3 py-2 rounded-xl text-left"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Comfort Delivery Command Center */}
          <div className="bg-white/80 backdrop-blur-xl border border-teal-100/50 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Gift className="w-4 h-4 text-teal-500" /> One-Click Care Deliveries
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                {
                  id: "chocolate",
                  emoji: "🍫",
                  label: "Send Chocolates",
                  sub: "Cramps Relief",
                  msg: "Chocolate order placed for you 🍫",
                  detail: "Cramps Relief · Estimated 30 mins"
                },
                {
                  id: "hot_meal",
                  emoji: "🍲",
                  label: "Order Garam Khana",
                  sub: "Comfort Food",
                  msg: "Hot delicious meal is on the way 🍲",
                  detail: "Comfort Food · Estimated 45 mins"
                },
                {
                  id: "medicine",
                  emoji: "💊",
                  label: "Send Painkillers",
                  sub: "Pain Relief",
                  msg: "Pain relief medicine dispatched for you 💊",
                  detail: "Cramps reliever pill · Estimated 20 mins"
                },
                {
                  id: "tea",
                  emoji: "☕",
                  label: "Brew Herbal Tea",
                  sub: "Warm Comfort",
                  msg: "Heating pad ready, herbal tea warm ☕",
                  detail: "Warm comfort delivered"
                },
                {
                  id: "movie",
                  emoji: "🎬",
                  label: "Setup Movie Night",
                  sub: "Distraction Mode",
                  msg: "Setup a cozy movie night for us 🎬",
                  detail: "Cuddle & relax session ready"
                },
                {
                  id: "hug",
                  emoji: "🤗",
                  label: "Send Virtual Hug",
                  sub: "Instant Support",
                  msg: "Sending a warm virtual tight hug! 🤗❤️",
                  detail: "Care booster triggered"
                }
              ].map((act) => (
                <button
                  key={act.id}
                  onClick={() => executeCareAction("order", act.msg, act.detail)}
                  className="flex flex-col items-center gap-1.5 p-4 rounded-2xl bg-white border border-slate-100 hover:border-teal-300 hover:scale-102 hover:shadow-md active:scale-98 transition-all text-center"
                >
                  <span className="text-3xl">{act.emoji}</span>
                  <span className="text-xs font-extrabold text-teal-800">{act.label}</span>
                  <span className="text-[9px] text-slate-400 font-semibold">{act.sub}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side Requests / Replies */}
        <div className="md:col-span-5 space-y-8">
          
          {/* Active Needs & Requests */}
          <div className="bg-white/80 backdrop-blur-xl border border-teal-100/50 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-500" /> Active Requests
              </h3>
              <span className="text-xs font-bold text-slate-400">
                {gfNeeds.filter(n => !n.done).length} Pending
              </span>
            </div>

            {gfNeeds.filter(n => !n.done).length === 0 ? (
              <div className="text-center py-10 text-slate-400 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2">
                <span className="text-3xl">🌸</span>
                <p className="text-xs font-bold">Angel has no pending requests right now.</p>
                <p className="text-[10px] text-slate-400">She is completely comfortable!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {gfNeeds.filter(n => !n.done).map((need) => (
                  <div key={need.id} className="p-4 bg-rose-50/30 border border-rose-100 rounded-2xl space-y-3 flex flex-col justify-between hover:shadow-md transition-all">
                    <div>
                      <div className="flex justify-between items-start">
                        <div className="flex gap-1.5 items-center flex-wrap">
                          {need.needs?.map((nLabel, idx) => (
                            <span key={idx} className="text-xs font-extrabold bg-pink-100/80 text-pink-700 px-2.5 py-1 rounded-full border border-pink-200/30">
                              {nLabel}
                            </span>
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 whitespace-nowrap mt-1">
                          <Clock className="w-3 h-3" /> {need.time}
                        </span>
                      </div>
                      
                      {need.customNote && (
                        <p className="text-xs font-bold text-slate-700 bg-white/70 p-3 rounded-xl border border-pink-100/40 leading-relaxed mt-2.5 italic">
                          " {need.customNote} "
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => handleFulfillRequest(need.id)}
                      className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs shadow-md hover:scale-[1.01] active:scale-98 transition-all flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Fulfill Request 💝
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Timeline of her Replies */}
          <div className="bg-white/80 backdrop-blur-xl border border-teal-100/50 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-500" /> Replies from Angel
            </h3>

            {Object.keys(gfReplies).length === 0 ? (
              <div className="text-center py-8 text-slate-400 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl">
                <p className="text-xs font-bold">No replies received yet.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {Object.keys(gfReplies).map((msgId) => {
                  const reply = gfReplies[msgId];
                  // Try to find the original message
                  const originalMsg = partnerMessages.find(m => String(m.id) === String(msgId))?.message || "Your message";

                  return (
                    <div key={msgId} className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2 hover:shadow-sm transition-all">
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        <span>Original: "{originalMsg}"</span>
                        <span>{reply.time}</span>
                      </div>
                      <div className="flex gap-2 items-start bg-emerald-50/50 border border-emerald-100/50 p-2.5 rounded-xl">
                        <span className="text-xs">🌸</span>
                        <p className="text-xs font-extrabold text-emerald-800 leading-relaxed">
                          {reply.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Footer Info */}
      <div className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-4">
        🔒 Real-time Secure sync active with {user.name}'s LunaFlow portal • Synced 1s ago 💕
      </div>
    </div>
  );
}