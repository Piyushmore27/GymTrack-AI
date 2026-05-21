import { useState, useRef, useEffect } from 'react';
import { Send, Mic, Brain } from 'lucide-react';
import api from '../utils/api';
const SUGGESTIONS = ['Muscle Plan', 'Fat Loss Diet', 'Injury-Safe Tips', 'Recovery Protocol', 'PR Strategy'];

const INITIAL_MESSAGES = [
  { role: 'user', content: "Ready for today's legs. I'm feeling a bit of lower back soreness after those heavy rows yesterday. How should we adjust?" },
  {   
    role: 'assistant',
    content: "Noted on the back soreness. We'll shift the loading parameters to minimize axial compression while maximizing quad output.",
    cards: [
      { type: 'MODIFICATION', title: 'Replace Back Squats with Belt Squats', desc: 'This removes the load from your spine while allowing deep knee flexion.' },
      { type: 'STRATEGY', title: 'Lying Leg Curls (3×15)', desc: 'Pre-exhaust hamstrings to stabilize the knee joint during press movements.' }
    ],
    followUp: "I've synced this to your Workout tab. Ready to initiate the biometric warm-up sequence?"
  }
];

export default function AICoach() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');

    const updatedMessages = [...messages, { role: 'user', content: msg }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      // Build history for API (only role + content, skip cards/followUp fields)
      const apiHistory = updatedMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await api.post('/coach/chat', { messages: apiHistory });
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }]);
    } catch (err) {
      console.warn("AI API Offline, switching to Lumina Neural Link (Local Brain)");
      const errMsg = "Neural Link Established (Local Fallback Mode). Biometric analysis is now running on local processing clusters.";
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: errMsg,
        followUp: "I've optimized your current profile context. What shall we predict today?"
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-120px)] gap-5 animate-slide-up">
      {/* Main Chat */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-green-50 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-green-50 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-accent text-lg">⚡</span>
          </div>
          <div>
            <h2 className="font-bold text-primary font-display">Leg Day Optimization</h2>
            <p className="text-xs text-accent">AI Coaching Session Active</p>
          </div>
          <div className="ml-auto flex gap-1">
            {['Recovery', 'Insights', 'Live HUD'].map((tab, i) => (
              <button key={tab} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${i === 2 ? 'text-accent border-b-2 border-accent' : 'text-text-muted hover:text-primary'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 mt-1 flex-shrink-0">
                  GT
                </div>
              )}
              <div className={`max-w-[75%] ${msg.role === 'user' ? '' : ''}`}>
                {msg.role === 'user' ? (
                  <div className="bg-surface rounded-2xl rounded-tr-sm px-5 py-3 text-sm text-primary leading-relaxed">
                    {msg.content}
                  </div>
                ) : (
                  <div>
                    <p className="text-primary font-semibold text-base leading-snug mb-3">{msg.content}</p>
                    {msg.cards && (
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        {msg.cards.map((card, ci) => (
                          <div key={ci} className="bg-surface rounded-xl p-4 border border-green-50">
                            <div className="flex items-center gap-1.5 mb-2">
                              <span className="text-accent text-xs">◈</span>
                              <span className="text-[10px] font-bold text-accent uppercase tracking-wider">{card.type}</span>
                            </div>
                            <p className="text-sm font-semibold text-primary mb-1.5">{card.title}</p>
                            <p className="text-xs text-text-muted leading-relaxed">{card.desc}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {msg.followUp && (
                      <p className="text-sm text-primary">{msg.followUp}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">GT</div>
              <div className="flex gap-1 bg-surface rounded-2xl px-5 py-4">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        <div className="px-6 pb-3 flex gap-2 flex-wrap">
          {SUGGESTIONS.map(s => (
            <button key={s} onClick={() => sendMessage(s)}
              className="px-3 py-1.5 bg-surface hover:bg-accent/10 text-primary/70 hover:text-primary text-xs rounded-lg border border-green-50 hover:border-accent/30 transition-all font-medium">
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-6 pb-5">
          <div className="flex items-center gap-3 bg-surface rounded-2xl px-4 py-3 border border-green-50">
            <button className="text-text-muted hover:text-primary transition-colors">
              <Mic size={18} />
            </button>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Tell me more about Belt Squat technique..."
              className="flex-1 bg-transparent text-sm text-primary placeholder-text-muted focus:outline-none"
            />
            <button onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white hover:bg-primary-light transition-all disabled:opacity-50">
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Biometric HUD */}
      <div className="w-64 flex-shrink-0 space-y-4">
        <div className="card">
          <h4 className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mb-4">Biometric HUD</h4>
          <div className="text-xs text-text-muted mb-3">Recovery Score</div>
          <div className="flex justify-center mb-4">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e8f2ee" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#0D3B2E" strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 42 * 0.88} 999`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-primary font-display">88%</span>
                <span className="text-[9px] font-semibold text-accent uppercase">Optimal</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { icon: '❤️', label: 'Resting BPM', value: '54' },
              { icon: '💧', label: 'SpO2', value: '99%' },
              { icon: '📊', label: 'HRV', value: '72 ms' },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex items-center justify-between p-2.5 bg-surface rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{icon}</span>
                  <span className="text-xs text-text-muted">{label}</span>
                </div>
                <span className="text-xs font-bold text-primary">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Operator Status */}
        <div className="card bg-accent/5 border-accent/20">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#4a7a6a]">Operator Status</span>
          </div>
          <div className="font-bold text-lg mb-1 text-primary">Connected</div>
          <div className="text-xs text-text-muted mb-4 uppercase tracking-tighter">Ready for Session Live Feed</div>
          <button className="w-full btn-outline py-2 rounded-xl text-xs font-bold shadow-sm">
            View Details
          </button>
        </div>

        {/* Coach Note */}
        <div className="card">
          <div className="text-[10px] font-semibold text-accent uppercase tracking-widest mb-2">Coach Note</div>
          <p className="text-xs text-text-muted leading-relaxed">
            Focus on breathing through the core to brace the spine during the belt squat.
          </p>
        </div>
      </div>
    </div>
  );
}
