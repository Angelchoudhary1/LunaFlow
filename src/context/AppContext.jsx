import React, { createContext, useState, useEffect, useCallback } from 'react';

export const AppContext = createContext();

// Helper to get date relative to today
const getRelativeDateStr = (offsetDays) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
};

export const AppProvider = ({ children }) => {
  // --- 1. THEME STATE ---
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('lunaflow-theme') || 'theme-pink';
  });

  useEffect(() => {
    const bodyClass = document.body.classList;
    bodyClass.remove('theme-pink', 'theme-lavender', 'theme-night', 'theme-pastel');
    bodyClass.add(theme);
    localStorage.setItem('lunaflow-theme', theme);
  }, [theme]);

  // --- 2. USER PROFILE & CYCLE STATE ---
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('lunaflow-user');
    return saved ? JSON.parse(saved) : {
      name: 'Angel',
      partnerName: 'Ashish',
      partnerConnected: true,
      cycleLength: 28,
      periodLength: 5,
      lastPeriodDate: getRelativeDateStr(-3),
      birthDate: '2000-08-15',
      favoriteComforts: ['Dark Chocolate 🍫', 'Warm Herbal Tea 🍵', 'Cozy Blankets 🛋️', 'Spicy Noodles 🍜'],
      streak: 5,
      points: 240,
      avatar: '🦊 Baby Fox Luna',
      badges: ['Cozy Logger 🌸', 'Water Fairy 💧', 'Self-Care Queen 👑'],
      waterIntake: 5,
      sleepHours: 7.5,
      premiumUnlocked: false,
      inviteCode: '847291',         // Partner (boyfriend) invite code
      girlfriendInviteCode: '926384' // 🆕 Girlfriend (her own portal) invite code
    };
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-user', JSON.stringify(user));
  }, [user]);

  // --- 2b. PARTNER AUTH STATE (boyfriend/husband portal) ---
  const [partnerUser, setPartnerUser] = useState(() => {
    const saved = localStorage.getItem('lunaflow-partner-auth');
    return saved ? JSON.parse(saved) : {
      isAuthenticated: false,
      name: '',
      email: '',
      connectedTo: '',
    };
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-partner-auth', JSON.stringify(partnerUser));
  }, [partnerUser]);

  const getPartnerAccounts = () => {
    const saved = localStorage.getItem('lunaflow-partner-accounts');
    return saved ? JSON.parse(saved) : [];
  };
  const savePartnerAccounts = (accounts) => {
    localStorage.setItem('lunaflow-partner-accounts', JSON.stringify(accounts));
  };

  const partnerSignup = useCallback(({ name, email, password }) => {
    const accounts = getPartnerAccounts();
    const exists = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, error: 'This email is already registered.' };
    const newAccount = { name, email, password, connectedTo: '' };
    savePartnerAccounts([...accounts, newAccount]);
    return { success: true };
  }, []);

  const partnerLogin = useCallback(({ email, password }) => {
    const accounts = getPartnerAccounts();
    const account = accounts.find(
      a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    );
    if (!account) return { success: false, error: 'Incorrect email or password.' };
    setPartnerUser({
      isAuthenticated: true,
      name: account.name,
      email: account.email,
      connectedTo: account.connectedTo || '',
    });
    return { success: true };
  }, []);

  const partnerLogout = useCallback(() => {
    setPartnerUser({ isAuthenticated: false, name: '', email: '', connectedTo: '' });
  }, []);

  const connectPartnerByCode = useCallback((code) => {
    if (code.trim() === user.inviteCode) {
      setPartnerUser(prev => ({ ...prev, connectedTo: user.name }));
      const accounts = getPartnerAccounts();
      const updated = accounts.map(a =>
        a.email.toLowerCase() === partnerUser.email.toLowerCase()
          ? { ...a, connectedTo: user.name }
          : a
      );
      savePartnerAccounts(updated);
      return { success: true };
    }
    return { success: false, error: 'Invalid invite code. Please check and try again.' };
  }, [user.inviteCode, user.name, partnerUser.email]);

  const partnerForgotPassword = useCallback((email) => {
    const accounts = getPartnerAccounts();
    const exists = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (!exists) return { success: false, error: 'No account found with this email.' };
    return { success: true };
  }, []);

  // ─────────────────────────────────────────────────────────────
  // 🆕 2c. GIRLFRIEND AUTH STATE (Angel's own portal — her view)
  // ─────────────────────────────────────────────────────────────
  const [girlfriendUser, setGirlfriendUser] = useState(() => {
    const saved = localStorage.getItem('lunaflow-girlfriend-auth');
    return saved ? JSON.parse(saved) : {
      isAuthenticated: false,
      name: '',
      email: '',
      connectedTo: '', // main user name once connected
    };
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-girlfriend-auth', JSON.stringify(girlfriendUser));
  }, [girlfriendUser]);

  // Girlfriend accounts "database" (localStorage simulation)
  const getGirlfriendAccounts = () => {
    const saved = localStorage.getItem('lunaflow-girlfriend-accounts');
    return saved ? JSON.parse(saved) : [];
  };
  const saveGirlfriendAccounts = (accounts) => {
    localStorage.setItem('lunaflow-girlfriend-accounts', JSON.stringify(accounts));
  };

  // Sign up a new girlfriend account
  const girlfriendSignup = useCallback(({ name, email, password }) => {
    const accounts = getGirlfriendAccounts();
    const exists = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, error: 'Yeh email already registered hai.' };
    const newAccount = { name, email, password, connectedTo: '' };
    saveGirlfriendAccounts([...accounts, newAccount]);
    return { success: true };
  }, []);

  // Login existing girlfriend account
  const girlfriendLogin = useCallback(({ email, password }) => {
    const accounts = getGirlfriendAccounts();
    const account = accounts.find(
      a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    );
    if (!account) return { success: false, error: 'Email ya password galat hai.' };
    setGirlfriendUser({
      isAuthenticated: true,
      name: account.name,
      email: account.email,
      connectedTo: account.connectedTo || '',
    });
    return { success: true };
  }, []);

  // Logout girlfriend
  const girlfriendLogout = useCallback(() => {
    setGirlfriendUser({ isAuthenticated: false, name: '', email: '', connectedTo: '' });
  }, []);

  // Connect girlfriend via her special 6-digit invite code
  const connectGirlfriendByCode = useCallback((code) => {
    if (code.trim() === user.girlfriendInviteCode) {
      setGirlfriendUser(prev => ({ ...prev, connectedTo: user.name }));
      const accounts = getGirlfriendAccounts();
      const updated = accounts.map(a =>
        a.email.toLowerCase() === girlfriendUser.email.toLowerCase()
          ? { ...a, connectedTo: user.name }
          : a
      );
      saveGirlfriendAccounts(updated);
      return { success: true };
    }
    return { success: false, error: 'Code galat hai. Dobara check karo.' };
  }, [user.girlfriendInviteCode, user.name, girlfriendUser.email]);

  // Forgot password — simulated
  const girlfriendForgotPassword = useCallback((email) => {
    const accounts = getGirlfriendAccounts();
    const exists = accounts.find(a => a.email.toLowerCase() === email.toLowerCase());
    if (!exists) return { success: false, error: 'Is email se koi account nahi mila.' };
    return { success: true };
  }, []);

  // 🆕 Girlfriend needs/requests state (synced with PartnerDashboard)
  const [girlfriendNeeds, setGirlfriendNeeds] = useState(() => {
    const saved = localStorage.getItem('lunaflow-gf-needs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-gf-needs', JSON.stringify(girlfriendNeeds));
  }, [girlfriendNeeds]);

  const addGirlfriendNeed = useCallback((need) => {
    const newNeed = {
      id: Date.now(),
      ...need,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      done: false,
    };
    setGirlfriendNeeds(prev => [newNeed, ...prev]);
  }, []);

  const markGirlfriendNeedDone = useCallback((id) => {
    setGirlfriendNeeds(prev => prev.map(n => n.id === id ? { ...n, done: true } : n));
  }, []);

  // 🆕 Girlfriend mood state (synced with PartnerDashboard)
  const [girlfriendMood, setGirlfriendMood] = useState(() => {
    const saved = localStorage.getItem('lunaflow-gf-mood');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-gf-mood', JSON.stringify(girlfriendMood));
  }, [girlfriendMood]);

  const updateGirlfriendMood = useCallback((mood) => {
    setGirlfriendMood({
      ...mood,
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  }, []);

  // 🆕 Girlfriend replies state (girlfriend replies to partner's notes)
  const [girlfriendReplies, setGirlfriendReplies] = useState(() => {
    const saved = localStorage.getItem('lunaflow-gf-replies');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-gf-replies', JSON.stringify(girlfriendReplies));
  }, [girlfriendReplies]);

  const addGirlfriendReply = useCallback((toMessageId, toMessage, reply) => {
    const newReply = {
      id: Date.now(),
      toMessageId,
      toMessage,
      reply,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    setGirlfriendReplies(prev => [newReply, ...prev]);
  }, []);

  const markGirlfriendReplyRead = useCallback((id) => {
    setGirlfriendReplies(prev => prev.map(r => r.id === id ? { ...r, read: true } : r));
  }, []);

  // --- 3. MOOD & SYMPTOMS LOGS ---
  const [symptomLogs, setSymptomLogs] = useState(() => {
    const saved = localStorage.getItem('lunaflow-symptoms');
    if (saved) return JSON.parse(saved);
    return [
      {
        date: getRelativeDateStr(-30),
        mood: 'emotional 🥺', cramps: 4, bloating: 3, headache: 2, anxiety: 3,
        stress: 60, sleep: 6, water: 4, energy: 30, cravings: 'Dark Chocolate 🍫',
        notes: 'Severe cramps today, felt like curling into a ball.'
      },
      {
        date: getRelativeDateStr(-29),
        mood: 'fatigued 🥱', cramps: 5, bloating: 4, headache: 3, anxiety: 2,
        stress: 70, sleep: 5.5, water: 5, energy: 25, cravings: 'Spicy Noodles 🍜',
        notes: 'Very low energy. Ordered spicy noodles.'
      },
      {
        date: getRelativeDateStr(-28),
        mood: 'cozy ☕', cramps: 3, bloating: 2, headache: 1, anxiety: 1,
        stress: 45, sleep: 7, water: 6, energy: 50, cravings: 'Warm Herbal Tea 🍵',
        notes: 'Felt better after cozying up with some herbal tea.'
      },
      {
        date: getRelativeDateStr(-27),
        mood: 'peaceful 🍃', cramps: 1, bloating: 1, headache: 0, anxiety: 1,
        stress: 30, sleep: 8, water: 7, energy: 65, cravings: 'None',
        notes: 'Flow is very light now. Taking a gentle walk.'
      },
      {
        date: getRelativeDateStr(-3),
        mood: 'emotional 🥺', cramps: 5, bloating: 4, headache: 3, anxiety: 4,
        stress: 80, sleep: 5, water: 4, energy: 20, cravings: 'Dark Chocolate 🍫',
        notes: 'Had a super stressful day. Cramps were intense.'
      },
      {
        date: getRelativeDateStr(-2),
        mood: 'fatigued 🥱', cramps: 4, bloating: 3, headache: 2, anxiety: 2,
        stress: 60, sleep: 6.5, water: 5, energy: 35, cravings: 'Spicy Noodles 🍜',
        notes: 'Resting with heating pad. Cravings were strong.'
      },
      {
        date: getRelativeDateStr(-1),
        mood: 'cozy ☕', cramps: 2, bloating: 2, headache: 1, anxiety: 1,
        stress: 40, sleep: 7.5, water: 6, energy: 50, cravings: 'Warm Herbal Tea 🍵',
        notes: 'Feeling much safer and warmer today.'
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-symptoms', JSON.stringify(symptomLogs));
  }, [symptomLogs]);

  const logSymptomsForDate = (dateStr, logData) => {
    setSymptomLogs(prev => {
      const filtered = prev.filter(l => l.date !== dateStr);
      const updated = [...filtered, { date: dateStr, ...logData }];
      if (dateStr === getRelativeDateStr(0) && !prev.find(l => l.date === dateStr)) {
        setUser(u => ({ ...u, streak: u.streak + 1, points: u.points + 20 }));
      }
      return updated;
    });
  };

  const getLogForDate = (dateStr) => {
    return symptomLogs.find(l => l.date === dateStr) || {
      mood: 'peaceful 🍃', cramps: 0, bloating: 0, headache: 0, anxiety: 0,
      stress: 20, sleep: 8, water: 4, energy: 80, cravings: 'None', notes: ''
    };
  };

  // --- 4. CARRY CHECKLIST ---
  const [checklist, setChecklist] = useState(() => {
    const saved = localStorage.getItem('lunaflow-checklist');
    return saved ? JSON.parse(saved) : [
      { id: 'pads',     name: 'Sanitary Pads 🌸',          packed: true },
      { id: 'tampons',  name: 'Tampons 🧴',                 packed: false },
      { id: 'medicine', name: 'Cramp Reliever Pills 💊',    packed: false },
      { id: 'heating',  name: 'Heating Pad 🔥',             packed: true },
      { id: 'water',    name: 'Warm Water Bottle 💧',       packed: true },
      { id: 'snacks',   name: 'Dark Chocolate Snacks 🍫',   packed: false },
      { id: 'clothes',  name: 'Extra Comfort Clothes 👕',   packed: false },
    ];
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-checklist', JSON.stringify(checklist));
  }, [checklist]);

  const toggleChecklistItem = (id) => {
    setChecklist(prev => prev.map(item =>
      item.id === id ? { ...item, packed: !item.packed } : item
    ));
  };

  // --- 5. VIRTUAL COMPANION STATE ---
  const [companion, setCompanion] = useState(() => {
    const saved = localStorage.getItem('lunaflow-companion');
    return saved ? JSON.parse(saved) : {
      name: 'Luna', type: 'fox', level: 2, exp: 140, maxExp: 200, happiness: 90,
      currentEmotion: 'happy',
      dialogue: 'Hi Angel! I am here to cuddle and support you today! 💖'
    };
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-companion', JSON.stringify(companion));
  }, [companion]);

  const interactWithCompanion = (interactionType) => {
    setCompanion(prev => {
      let happinessInc = 5, expInc = 15;
      let dialogue = 'Giggle! That tickles! 🌸';
      if (interactionType === 'pet') { dialogue = 'Aww, I love ear scratches! *wag wag* 🦊'; }
      else if (interactionType === 'treat') { dialogue = 'Munch munch... Is this dark chocolate? Yummy! 🍫'; happinessInc = 10; expInc = 25; }
      else if (interactionType === 'cuddle') { dialogue = 'Zzz... Snuggling in your warm lap is the best. 🛌'; happinessInc = 15; }
      let newExp = prev.exp + expInc;
      let newLevel = prev.level;
      if (newExp >= prev.maxExp) {
        newLevel += 1;
        newExp = newExp - prev.maxExp;
        dialogue = `Yay! I leveled up to Level ${newLevel}! I am stronger to comfort you now! ✨🌸`;
      }
      return { ...prev, level: newLevel, exp: newExp, happiness: Math.min(prev.happiness + happinessInc, 100), dialogue };
    });
  };

  const updateCompanionReaction = (mood, cramps) => {
    setCompanion(prev => {
      let currentEmotion = 'happy';
      let dialogue = 'I am here with you. Take a warm sip of tea! 🍵';
      if (cramps >= 4) { currentEmotion = 'worried'; dialogue = 'Oh no, I see you are hurting... *cuddles close to your tummy* Let me warm you up! 🥺🔥'; }
      else if (mood.includes('fatigued') || mood.includes('🥱')) { currentEmotion = 'sleepy'; dialogue = 'Yawn... let us take a sweet cozy nap together under the blankets. 🛌💤'; }
      else if (mood.includes('emotional') || mood.includes('🥺')) { currentEmotion = 'comfort'; dialogue = 'You are doing amazing, Angel. Be gentle with yourself today. I love you! 💖'; }
      else { currentEmotion = 'cozy'; dialogue = 'Cozy vibes today! Let us track water and stay healthy! 🌸'; }
      return { ...prev, currentEmotion, dialogue };
    });
  };

  // --- 6. AI MEMORY & ASSISTANT STATE ---
  const [aiMemories, setAiMemories] = useState(() => {
    const saved = localStorage.getItem('lunaflow-aimemories');
    return saved ? JSON.parse(saved) : [
      { id: 1, type: 'cramps',  content: 'Cramps are worst on Day 1 & Day 2.' },
      { id: 2, type: 'cravings', content: 'Angel craves dark chocolate 🍫 when cramps spike.' },
      { id: 3, type: 'comfort', content: 'Warm herbal tea and noodle soups are the go-to low energy foods.' },
      { id: 4, type: 'stress',  content: 'High stress level (80+) on Day 1 triggers late night fatigue.' },
      { id: 5, type: 'sleep',   content: 'Sleeping less than 6 hours increases morning anxiety.' },
    ];
  });

  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('lunaflow-chat');
    return saved ? JSON.parse(saved) : [
      { sender: 'ai', text: 'Hello Angel 🌸, I am your LunaFlow AI Companion. I remember your favorite comforts and cycle patterns. How is your body and mind feeling today?', time: '12:00 PM' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('lunaflow-aimemories', JSON.stringify(aiMemories));
    localStorage.setItem('lunaflow-chat', JSON.stringify(chatMessages));
  }, [aiMemories, chatMessages]);

  const sendChatMessage = (text) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user', text, time: timeStr };
    setChatMessages(prev => [...prev, userMsg]);
    setTimeout(() => {
      let aiText = '';
      const lowercase = text.toLowerCase();
      if (lowercase.includes('cramp') || lowercase.includes('pain') || lowercase.includes('hurt')) {
        aiText = `Aww, sweetie. I remember your cramps are usually strongest on Day 1 and Day 2. My memories show that holding a heating pad and having warm herbal tea 🍵 helps you most. Please rest!`;
      } else if (lowercase.includes('crave') || lowercase.includes('eat') || lowercase.includes('chocolate') || lowercase.includes('food')) {
        aiText = `Oh, I notice you are looking for comfort food! 🍫 Based on my memory patterns, you usually crave dark chocolate or warm spicy noodles today. Go ahead and treat yourself gently!`;
      } else if (lowercase.includes('stress') || lowercase.includes('anxious') || lowercase.includes('sad') || lowercase.includes('low')) {
        aiText = `I understand today feels heavy. During this cycle phase, your progesterone levels are shifting, which naturally affects mood. Don't push yourself. Take five deep breaths. I am right here. 🌸`;
      } else if (lowercase.includes('hello') || lowercase.includes('hi') || lowercase.includes('luna')) {
        aiText = `Hello lovely! 🦊 I am resting on your virtual lap. Let's check off your bag packing items, drink a glass of water, and keep you safe and comfortable. How can I help you?`;
      } else {
        aiText = `I hear you, Angel. 💖 Remember, last month around this phase you felt similar, but sleeping 8 hours helped immensely. Try to unwind early tonight. I am always learning how to support you better!`;
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: aiText, time: timeStr }]);
    }, 1000);
  };

  // --- 7. PARTNER DASHBOARD SYNC STATE ---
  const [partnerActions, setPartnerActions] = useState([]);

  const sendPartnerAction = (actionType) => {
    const newAction = {
      id: Date.now(),
      type: actionType,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };
    setPartnerActions(prev => [newAction, ...prev]);
  };

  // --- 8. SECRET PRIVACY STATE ---
  const [privacyDisguise, setPrivacyDisguise] = useState('none');
  const [privacyNotes, setPrivacyNotes] = useState([
    { id: 1, title: 'Exam Topics to Review', content: 'Math derivatives, history essays, biology cell divisions chapter 4.', date: 'May 20' },
    { id: 2, title: 'Grocery list', content: 'Milk, almond flour, olive oil, berries, tomatoes, basil.', date: 'May 25' },
    { id: 3, title: 'Idea for summer', content: 'Rent a beachside cabin, sketch the sunsets, buy a vintage film camera.', date: 'May 26' },
  ]);

  const addPrivacyNote = (title, content) => {
    setPrivacyNotes(prev => [
      { id: Date.now(), title, content, date: new Date().toLocaleDateString() },
      ...prev
    ]);
  };

  // --- 9. CYCLE FORMULA UTILITIES ---
  const getCycleStats = () => {
    const today = new Date();
    const lastPeriod = new Date(user.lastPeriodDate);
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysPassed = Math.floor((today - lastPeriod) / msPerDay);
    const currentDayOfCycle = (daysPassed % user.cycleLength) + 1;
    const isPeriodActive = currentDayOfCycle <= user.periodLength;
    const daysUntilNextPeriod = isPeriodActive ? 0 : user.cycleLength - currentDayOfCycle;
    const ovulationDayOfCycle = user.cycleLength - 14;
    const fertileStart = ovulationDayOfCycle - 4;
    const fertileEnd = ovulationDayOfCycle + 1;

    let cyclePhase = 'Follicular Phase ⚡';
    let phaseDescription = 'Estrogen is starting to rise. Great time for new plans!';
    if (currentDayOfCycle <= user.periodLength) {
      cyclePhase = 'Menstrual Phase 🌸';
      phaseDescription = 'Your flow is active. Focus on rest, warm comfort, and loving self-care.';
    } else if (currentDayOfCycle >= fertileStart && currentDayOfCycle <= fertileEnd) {
      cyclePhase = 'Ovulatory Phase (Fertile Window) 🔥';
      phaseDescription = 'Peak fertility and high energy! You are glowing.';
    } else if (currentDayOfCycle > fertileEnd) {
      cyclePhase = 'Luteal Phase (PMS Zone) 🧘‍♀️';
      phaseDescription = 'Progesterone is peaking. You might crave comfort foods and want to wind down.';
    }

    return {
      currentDayOfCycle, isPeriodActive, daysUntilNextPeriod,
      ovulationDayOfCycle, fertileStart, fertileEnd, cyclePhase, phaseDescription
    };
  };

  return (
    <AppContext.Provider value={{
      // Theme
      theme, setTheme,
      // Main user
      user, setUser,
      // Symptoms & logs
      symptomLogs, logSymptomsForDate, getLogForDate,
      // Checklist
      checklist, toggleChecklistItem,
      // Companion
      companion, interactWithCompanion, updateCompanionReaction,
      // AI
      aiMemories, setAiMemories, chatMessages, sendChatMessage,
      // Partner actions
      partnerActions, sendPartnerAction, setPartnerActions,
      // Privacy
      privacyDisguise, setPrivacyDisguise, privacyNotes, addPrivacyNote,
      // Cycle utils
      getCycleStats, getRelativeDateStr,
      // Partner (boyfriend) auth
      partnerUser, partnerSignup, partnerLogin, partnerLogout,
      connectPartnerByCode, partnerForgotPassword,
      // 🆕 Girlfriend (her own portal) auth
      girlfriendUser, girlfriendSignup, girlfriendLogin, girlfriendLogout,
      connectGirlfriendByCode, girlfriendForgotPassword,
      // 🆕 Girlfriend live data (synced with PartnerDashboard)
      girlfriendNeeds, addGirlfriendNeed, markGirlfriendNeedDone,
      girlfriendMood, updateGirlfriendMood,
      girlfriendReplies, addGirlfriendReply, markGirlfriendReplyRead,
    }}>
      {children}
    </AppContext.Provider>
  );
};