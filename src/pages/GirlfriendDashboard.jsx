import { useState, useEffect, useContext } from "react";
import { AppContext } from "../context/AppContext";

const needOptions = [
  { id: "chocolate", emoji: "🍫", label: "Chocolate", sub: "Cramps Relief" },
  { id: "hot_meal", emoji: "🍲", label: "Garam Khana", sub: "Comfort Food" },
  { id: "water", emoji: "💧", label: "Paani chahiye", sub: "Hydration" },
  { id: "hug", emoji: "🤗", label: "Hug chahiye", sub: "Endorphin Boost" },
  { id: "medicine", emoji: "💊", label: "Dawai", sub: "Pain Relief" },
  { id: "rest", emoji: "😴", label: "Akeli rehne do", sub: "Rest Mode" },
  { id: "tea", emoji: "☕", label: "Chai/Tea", sub: "Warm Comfort" },
  { id: "movie", emoji: "🎬", label: "Movie lagao", sub: "Distraction" },
];

const moodOptions = [
  { id: "ok",        emoji: "🙂", label: "Theek hoon" },
  { id: "tired",     emoji: "😴", label: "Bahut thakaan" },
  { id: "pain",      emoji: "😣", label: "Dard ho raha" },
  { id: "emotional", emoji: "😢", label: "Emotional hoon" },
  { id: "hungry",    emoji: "🤤", label: "Bhookh lagi" },
  { id: "happy",     emoji: "😊", label: "Acha lag raha" },
];

// ── localStorage sync helpers ──────────────────────────────────────────────
const LS_REPLIES  = "lunaflow-gf-replies";
const LS_NEEDS    = "lunaflow-gf-needs";
const LS_MOOD     = "lunaflow-gf-mood";
const LS_ACTIONS  = "lunaflow-partner-actions"; // BF ke actions (read-only here)

const loadLS  = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
const saveLS  = (key, val)      => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

// ── Default BF messages (fallback if BF hasn't sent anything yet) ───────────
const defaultMessages = [
  { id: 1, type: "comfort_note", from: "Ashish", message: "I love you sweetie, rest up! ❤️",          time: "2 mins ago",  read: false },
  { id: 2, type: "order",        from: "Ashish", message: "Chocolate order placed for you 🍫",         detail: "Cramps Relief · Estimated 30 mins", time: "15 mins ago", read: true },
  { id: 3, type: "order",        from: "Ashish", message: "Hot meal on the way 🍲",                    detail: "Comfort Food · Estimated 45 mins",  time: "20 mins ago", read: true },
  { id: 4, type: "reminder",     from: "Ashish", message: "Heating pad warmed up, herbal tea ready ☕", time: "1 hour ago",  read: true },
];

export default function GirlfriendDashboard() {
  const { girlfriendUser, getCycleStats, getLogForDate, getRelativeDateStr, partnerUser } = useContext(AppContext);

  const [activeTab,     setActiveTab]     = useState("inbox");
  const [selectedNeeds, setSelectedNeeds] = useState([]);
  const [customNote,    setCustomNote]    = useState("");
  const [sentNeeds,     setSentNeeds]     = useState(false);
  const [replyTexts,    setReplyTexts]    = useState({}); // { msgId: text }
  const [replySent,     setReplySent]     = useState(false);

  // ── BF ke actions from localStorage (BF ne jo bheja) ──────────────────────
  const [bfActions, setBfActions] = useState(() => {
    const saved = loadLS(LS_ACTIONS, []);
    // Merge with default messages for demo
    return saved.length > 0 ? saved : defaultMessages;
  });

  // ── GF replies state (saved to localStorage) ──────────────────────────────
  const [replies, setReplies] = useState(() => loadLS(LS_REPLIES, {}));

  // ── GF needs (saved to localStorage → BF reads this) ─────────────────────
  const [sentNeedsList, setSentNeedsList] = useState(() => loadLS(LS_NEEDS, []));

  // ── GF mood (saved to localStorage → BF reads this) ──────────────────────
  const [selectedMood, setSelectedMood] = useState(() => loadLS(LS_MOOD, null));

  // Poll BF actions, needs, and mood every 3s so updates from Partner sync live
  useEffect(() => {
    const poll = setInterval(() => {
      const savedActions = loadLS(LS_ACTIONS, []);
      if (savedActions.length > 0) setBfActions(savedActions);

      const savedNeeds = loadLS(LS_NEEDS, []);
      setSentNeedsList(savedNeeds);

      const savedMood = loadLS(LS_MOOD, null);
      setSelectedMood(savedMood);
    }, 3000);
    return () => clearInterval(poll);
  }, []);

  // ── Cycle stats ────────────────────────────────────────────────────────────
  const { cyclePhase, phaseDescription, isPeriodActive } = getCycleStats();
  const todayLog = getLogForDate(getRelativeDateStr(0));

  const unreadCount = bfActions.filter(m => !replies[m.id]?.read && !m.read).length;

  // ── Reply to BF message ────────────────────────────────────────────────────
  const sendReply = (msgId) => {
    const text = replyTexts[msgId];
    if (!text?.trim()) return;

    // Save reply to localStorage
    const updated = { ...replies, [msgId]: { text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), read: true } };
    setReplies(updated);
    saveLS(LS_REPLIES, updated);

    // Mark BF action as read
    const updatedActions = bfActions.map(m => m.id === msgId ? { ...m, read: true } : m);
    setBfActions(updatedActions);
    saveLS(LS_ACTIONS, updatedActions);

    // Clear input
    setReplyTexts(prev => ({ ...prev, [msgId]: "" }));
    setReplySent(true);
    setTimeout(() => setReplySent(false), 2500);
  };

  // ── Send needs to BF ───────────────────────────────────────────────────────
  const sendNeeds = () => {
    if (selectedNeeds.length === 0 && !customNote.trim()) return;

    const needLabels = selectedNeeds.map(id => needOptions.find(n => n.id === id)?.label).filter(Boolean);
    const newNeed = {
      id: Date.now(),
      needs: needLabels,
      customNote: customNote.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      from: girlfriendUser?.name ?? 'Angel',
      read: false,
    };

    const updated = [newNeed, ...sentNeedsList];
    setSentNeedsList(updated);
    saveLS(LS_NEEDS, updated);

    setSentNeeds(true);
    setTimeout(() => setSentNeeds(false), 3000);
    setSelectedNeeds([]);
    setCustomNote("");
  };

  // ── Update mood (synced to localStorage → BF sees this) ───────────────────
  const handleMoodSelect = (moodId) => {
    setSelectedMood(moodId);
    const moodData = {
      id: moodId,
      label: moodOptions.find(m => m.id === moodId)?.label,
      emoji: moodOptions.find(m => m.id === moodId)?.emoji,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      from: girlfriendUser?.name ?? 'Angel',
    };
    saveLS(LS_MOOD, moodData);
  };

  const toggleNeed = (id) => setSelectedNeeds(prev => prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-fuchsia-50 font-sans pb-16">

      {/* ── Phase Banner ── */}
      <div className="mx-4 mt-4 bg-white rounded-2xl border border-pink-100 p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-400">Current Phase</span>
            <div className="text-xl font-black text-pink-700 mt-0.5">{cyclePhase}</div>
            <div className="text-sm text-slate-500 mt-1 leading-relaxed">{phaseDescription}</div>
          </div>
          <div className="flex gap-3 flex-wrap">
            {/* Energy */}
            <div className="flex items-center gap-2.5 bg-pink-50 rounded-xl px-4 py-3 border border-pink-100">
              <span className="text-xl">⚡</span>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Energy</div>
                <div className="text-base font-black text-slate-800">{todayLog?.energy ?? 80}%</div>
                <div className="w-20 h-1.5 bg-pink-100 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full transition-all" style={{ width: `${todayLog?.energy ?? 80}%` }} />
                </div>
              </div>
            </div>
            {/* Pain */}
            <div className="flex items-center gap-2.5 bg-pink-50 rounded-xl px-4 py-3 border border-pink-100">
              <span className="text-xl">😣</span>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Pain Level</div>
                <div className="text-base font-black text-slate-800">{todayLog?.cramps ?? 0}/5</div>
              </div>
            </div>
            {/* Cravings */}
            <div className="flex items-center gap-2.5 bg-pink-50 rounded-xl px-4 py-3 border border-pink-100">
              <span className="text-xl">🎁</span>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Cravings</div>
                <div className="text-base font-black text-slate-800">{todayLog?.cravings ?? 'None'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-2 mx-4 mt-5 flex-wrap">
        {[
          { key: "inbox", label: `💌 Partner ke Messages${unreadCount > 0 ? ` (${unreadCount})` : ""}` },
          { key: "needs", label: "🙋 Mujhe Kuch Chahiye" },
          { key: "mood",  label: "💭 Aaj ka Mood" },
        ].map(tab => (
          <button key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-all ${
              activeTab === tab.key
                ? "bg-pink-500 text-white border-pink-500 shadow-md"
                : "bg-white text-slate-400 border-pink-100 hover:text-pink-500"
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── INBOX TAB ── */}
      {activeTab === "inbox" && (
        <div className="mx-4 mt-4 bg-white rounded-2xl border border-pink-100 p-6 shadow-sm">
          <h3 className="text-lg font-black text-pink-700 mb-4">
            {partnerUser?.name ? `${partnerUser.name} ne bheja 💝` : 'Partner ne bheja 💝'}
          </h3>

          {bfActions.length === 0 && (
            <div className="text-center py-10 text-slate-300">
              <div className="text-4xl mb-2">💌</div>
              <p className="text-sm font-semibold">Abhi koi message nahi aaya</p>
            </div>
          )}

          <div className="space-y-3">
            {bfActions.map(msg => (
              <div key={msg.id}
                className={`rounded-2xl p-4 border transition-all ${
                  !replies[msg.id] && !msg.read
                    ? "border-pink-300 bg-pink-50"
                    : "border-pink-100 bg-white"
                }`}>
                <div className="flex gap-3 items-start">
                  <span className="text-2xl mt-0.5">
                    {msg.type === "comfort_note" ? "💌" : msg.type === "order" ? "🛍️" : "🔔"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800">{msg.message}</p>
                    {msg.detail && <p className="text-xs text-slate-400 mt-0.5">{msg.detail}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-1 min-w-fit">
                    <span className="text-[11px] text-slate-400">{msg.time}</span>
                    {!replies[msg.id] && !msg.read && (
                      <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                    )}
                  </div>
                </div>

                {/* ✅ Reply box — sirf comfort_note pe */}
                {msg.type === "comfort_note" && !replies[msg.id] && (
                  <div className="flex gap-2 mt-3">
                    <input
                      value={replyTexts[msg.id] ?? ""}
                      onChange={e => setReplyTexts(prev => ({ ...prev, [msg.id]: e.target.value }))}
                      onKeyDown={e => e.key === "Enter" && sendReply(msg.id)}
                      placeholder="Reply karo... 💕"
                      className="flex-1 px-4 py-2 rounded-full border border-pink-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pink-300/50 bg-pink-50"
                    />
                    <button onClick={() => sendReply(msg.id)}
                      className="px-5 py-2 rounded-full bg-pink-500 text-white text-sm font-bold hover:bg-pink-600 active:scale-95 transition-all shadow-sm">
                      Send 💌
                    </button>
                  </div>
                )}

                {/* ✅ Replied badge */}
                {replies[msg.id] && (
                  <div className="mt-3 px-3 py-2 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2">
                    <span className="text-emerald-500 text-sm">✅</span>
                    <span className="text-xs font-semibold text-emerald-700">
                      Tu ne reply kiya: "<em>{replies[msg.id].text}</em>"
                    </span>
                    <span className="text-[10px] text-slate-400 ml-auto">{replies[msg.id].time}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {replySent && (
            <div className="mt-4 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl px-4 py-3 text-sm font-semibold text-center">
              💌 Reply send ho gaya! {partnerUser?.name || 'Partner'} ko dikh jayega.
            </div>
          )}
        </div>
      )}

      {/* ── NEEDS TAB ── */}
      {activeTab === "needs" && (
        <div className="mx-4 mt-4 bg-white rounded-2xl border border-pink-100 p-6 shadow-sm">
          <h3 className="text-lg font-black text-pink-700 mb-1">Kya chahiye tujhe aaj? 🌸</h3>
          <p className="text-sm text-slate-400 mb-5">
            Select kar — {partnerUser?.name || 'Partner'} ko turant notification jayega!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {needOptions.map(need => (
              <button key={need.id} onClick={() => toggleNeed(need.id)}
                className={`flex flex-col items-center gap-1.5 p-4 rounded-2xl border font-semibold transition-all ${
                  selectedNeeds.includes(need.id)
                    ? "bg-pink-50 border-pink-400 scale-105 shadow-md"
                    : "bg-white border-pink-100 hover:border-pink-300"
                }`}>
                <span className="text-3xl">{need.emoji}</span>
                <span className="text-xs font-bold text-pink-700">{need.label}</span>
                <span className="text-[10px] text-slate-400">{need.sub}</span>
              </button>
            ))}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-bold text-slate-500 mb-2">✍️ Kuch aur bolna hai?</label>
            <textarea
              value={customNote}
              onChange={e => setCustomNote(e.target.value)}
              placeholder="Likh de yahan... e.g. 'Bahut zyada dard ho raha hai' ya 'Bas paas baitho'"
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-pink-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pink-300/50 resize-none bg-pink-50/30"
            />
          </div>

          <button onClick={sendNeeds}
            disabled={selectedNeeds.length === 0 && !customNote.trim()}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-base shadow-lg hover:scale-[1.01] active:scale-98 transition-all disabled:opacity-40">
            📤 {partnerUser?.name || 'Partner'} ko Batao
          </button>

          {sentNeeds && (
            <div className="mt-4 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl px-4 py-3 text-sm font-semibold text-center">
              ✅ {girlfriendUser?.connectedTo ?? 'Partner'} ko bata diya! Wo aa raha hai 💕
            </div>
          )}

          {/* Previous requests */}
          {sentNeedsList.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Pehle ki requests</p>
              <div className="space-y-2">
                {sentNeedsList.slice(0, 5).map(item => (
                  <div key={item.id} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    item.done
                      ? "bg-emerald-50/75 border-emerald-200 text-emerald-800 shadow-sm"
                      : "bg-pink-50 border-pink-100 text-pink-700"
                  }`}>
                    <span className="text-lg">{item.done ? "💝" : "🌸"}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${item.done ? "text-emerald-700 line-through opacity-70" : "text-pink-700"}`}>
                        {item.needs?.join(", ") || item.customNote}
                      </p>
                      {item.customNote && item.needs?.length > 0 && (
                        <p className={`text-[10px] truncate ${item.done ? "text-emerald-600/70" : "text-slate-400"}`}>{item.customNote}</p>
                      )}
                      {item.done && (
                        <p className="text-[9px] font-extrabold uppercase text-emerald-600 mt-0.5 tracking-wider">
                          Fulfilled by Partner!
                        </p>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── MOOD TAB ── */}
      {activeTab === "mood" && (
        <div className="mx-4 mt-4 bg-white rounded-2xl border border-pink-100 p-6 shadow-sm">
          <h3 className="text-lg font-black text-pink-700 mb-5">Aaj kaisi feel ho rahi hai? 💭</h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
            {moodOptions.map(mood => (
              <button key={mood.id} onClick={() => handleMoodSelect(mood.id)}
                className={`flex flex-col items-center gap-2 p-5 rounded-2xl border font-semibold transition-all ${
                  (typeof selectedMood === 'object' ? selectedMood?.id : selectedMood) === mood.id
                    ? "bg-pink-50 border-pink-400 scale-105 shadow-md"
                    : "bg-white border-pink-100 hover:border-pink-300"
                }`}>
                <span className="text-4xl">{mood.emoji}</span>
                <span className="text-sm font-bold text-pink-700">{mood.label}</span>
              </button>
            ))}
          </div>

          {selectedMood && (
            <div className="bg-pink-50 border border-pink-200/50 rounded-2xl p-5">
              {/* ✅ Sync confirmation */}
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-sm font-bold text-pink-700">
                  {partnerUser?.name || 'Partner'} ko pata chal gaya ki tu{" "}
                  <strong>
                    {moodOptions.find(m => m.id === (typeof selectedMood === 'object' ? selectedMood?.id : selectedMood))?.label}
                  </strong>{" "}
                  feel kar rahi hai 💌
                </p>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                {(typeof selectedMood === 'object' ? selectedMood?.id : selectedMood) === "pain" && `💊 Heating pad use kar. ${partnerUser?.name || 'Partner'} ko bolo paas baith ke haath pakde.`}
                {(typeof selectedMood === 'object' ? selectedMood?.id : selectedMood) === "emotional" && `🤗 Feelings valid hain. Ek lambi deep breath le. ${partnerUser?.name || 'Partner'} wahan hai.`}
                {(typeof selectedMood === 'object' ? selectedMood?.id : selectedMood) === "tired" && "😴 Rest kar. Sab kuch baad mein hoga. Aaj ka din sirf tera hai."}
                {(typeof selectedMood === 'object' ? selectedMood?.id : selectedMood) === "hungry" && `${partnerUser?.name || 'Partner'} ko bata! Wo garam khana laayega.`}
                {(typeof selectedMood === 'object' ? selectedMood?.id : selectedMood) === "ok" && "🙂 Achha hai! Apna khayal rakh 💕"}
                {(typeof selectedMood === 'object' ? selectedMood?.id : selectedMood) === "happy" && "😊 Yay! Khushi mein reh. Aaj ka din achha hai 🌸"}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="text-center mt-8 text-xs text-slate-300 font-medium">
        🌸 LunaFlow · {girlfriendUser?.name ?? 'Angel'} & {partnerUser?.name || 'Ashish'} · Synced in real-time 💕
      </div>
    </div>
  );
}