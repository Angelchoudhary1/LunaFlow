import React, { useContext, useState, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { Send, Sparkles, Heart, Brain, Trash2 } from 'lucide-react';

export default function AIAssistant() {
  const { chatMessages, sendChatMessage, aiMemories, setChatMessages } = useContext(AppContext);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendChatMessage(inputText);
    setInputText('');
    setIsTyping(true);
    
    // Simulate typing indicator
    setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickQuestion = (questionText) => {
    sendChatMessage(questionText);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleClearChat = () => {
    if (window.confirm("Would you like to clear our conversation history? 🌸")) {
      setChatMessages([
        {
          sender: 'ai',
          text: 'Hello Angel 🌸, I am refreshed and ready to listen. How are your body and mind feeling today?',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-4xl mx-auto pb-24 md:pb-10">
      
      {/* LEFT PANEL: AI Memory Core (4 columns) */}
      <div className="md:col-span-4 space-y-6">
        
        {/* Core Stats / Brain */}
        <div className="glass-panel p-5 bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-200/40">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-pink-100 flex items-center justify-center">
              <Brain className="w-4 h-4 text-pink-500" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base">Luna's Learning Core</h3>
              <p className="text-[10px] uppercase font-bold opacity-60">AI Memory logs</p>
            </div>
          </div>
          <p className="text-[11px] text-color-secondary font-medium leading-relaxed mb-4">
            Luna watches your logs daily to analyze pain cycles, craving triggers, and stress indicators. Here is what she has remembered:
          </p>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {aiMemories.map((mem) => (
              <div key={mem.id} className="p-2.5 rounded-xl bg-white/60 dark:bg-white/5 border border-white/50 text-[10px] font-semibold leading-relaxed">
                {mem.content}
              </div>
            ))}
          </div>
        </div>

        {/* Self-Care quick guide */}
        <div className="glass-panel p-4 bg-white/30 text-xs space-y-2">
          <h4 className="font-bold text-pink-600 dark:text-pink-400 flex items-center gap-1">
            <Heart className="w-3.5 h-3.5" />
            <span>Support Checklist</span>
          </h4>
          <ul className="space-y-1.5 list-disc list-inside opacity-90 leading-relaxed font-semibold">
            <li>Take 5 deep belly breaths.</li>
            <li>Drink warm water or chamomile.</li>
            <li>Rest with a heating pad on your tummy.</li>
            <li>Be gentle; moods are shifts in biology!</li>
          </ul>
        </div>

      </div>

      {/* RIGHT PANEL: Chat Workspace (8 columns) */}
      <div className="md:col-span-8 glass-panel p-5 flex flex-col h-[520px] bg-white/40 border border-white/50">
        
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-3.5 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500 flex items-center justify-center text-lg animate-pulse-slow">
              🦊
            </div>
            <div>
              <h3 className="font-serif font-bold text-sm">Luna's Gentle Support</h3>
              <p className="text-[10px] text-emerald-500 font-extrabold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Active Listening...
              </p>
            </div>
          </div>

          <button 
            onClick={handleClearChat}
            className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 mb-4 scroll-smooth">
          {chatMessages.map((msg, index) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={index}
                className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-full bg-pink-100 flex items-center justify-center text-xs flex-shrink-0">
                    🦊
                  </div>
                )}
                
                <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed font-semibold shadow-sm ${
                  isUser 
                    ? 'bg-gradient-to-tr from-pink-500 to-purple-600 text-white rounded-tr-none' 
                    : 'bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-white/5 rounded-tl-none text-color-primary'
                }`}>
                  <p>{msg.text}</p>
                  <span className={`block text-[9px] text-right mt-1.5 opacity-60 ${isUser ? 'text-white' : ''}`}>{msg.time}</span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-pink-100 flex items-center justify-center text-xs">🦊</div>
              <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-white/5 p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none whitespace-nowrap">
          <button 
            type="button"
            onClick={() => handleQuickQuestion('My cramps are really severe today 🥺')}
            className="px-3 py-1.5 rounded-xl border border-pink-200/50 bg-white/60 hover:bg-white text-[10px] font-bold transition-all text-pink-700 dark:text-pink-300 flex-shrink-0"
          >
            Abdominal Cramps 🌸
          </button>
          
          <button 
            type="button"
            onClick={() => handleQuickQuestion('What comfort food fits my cravings today? 🍫')}
            className="px-3 py-1.5 rounded-xl border border-purple-200/50 bg-white/60 hover:bg-white text-[10px] font-bold transition-all text-purple-700 dark:text-purple-300 flex-shrink-0"
          >
            Cravings AI Advice 🍜
          </button>
          
          <button 
            type="button"
            onClick={() => handleQuickQuestion('Help me deal with stress & anxiety 🧘‍♀️')}
            className="px-3 py-1.5 rounded-xl border border-blue-200/50 bg-white/60 hover:bg-white text-[10px] font-bold transition-all text-blue-700 dark:text-blue-300 flex-shrink-0"
          >
            Anxiety & Stress Help 🍃
          </button>
        </div>

        {/* Chat input form */}
        <form onSubmit={handleSend} className="flex gap-2">
          <input 
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="Talk with Luna or express your feelings..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-pink-200/50 bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 text-xs font-semibold"
          />
          <button 
            type="submit"
            className="p-2.5 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 text-white font-bold hover:scale-102 transition-all flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
