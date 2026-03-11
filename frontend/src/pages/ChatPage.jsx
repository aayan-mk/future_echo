import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import AvatarAI, { speak, stopSpeaking } from '../components/AvatarAI';
import api from '../services/api';

const suggestions = [
  'Should I learn machine learning?',
  'Is it worth starting a startup?',
  'What skills will matter most in 2035?',
  'Should I invest early in my career?',
  'Is moving abroad a good idea?'
];

export default function ChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [avatarMood, setAvatarMood] = useState('idle');
  const [speakingMessage, setSpeakingMessage] = useState('');
  const [autoVoice, setAutoVoice] = useState(true);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const welcome = `Hey ${user?.name || 'there'}! I'm Ada, your future self from 2035. Ask me anything about the path ahead — career advice, life decisions, or what skills to focus on. I've been where you're going.`;
    setMessages([{ role: 'ada', text: welcome, time: new Date() }]);
    setSpeakingMessage(welcome);
  }, [user]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text: text.trim(), time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setAvatarMood('thinking');

    try {
      const { data } = await api.post('/chat/future-self', { message: text });
      const adaMsg = { role: 'ada', text: data.response, time: new Date() };
      setMessages(prev => [...prev, adaMsg]);
      setAvatarMood('speaking');
      setSpeakingMessage(data.response);

      if (autoVoice) {
        speak(
          data.response,
          () => setAvatarMood('speaking'),
          () => setAvatarMood('idle')
        );
      } else {
        setTimeout(() => setAvatarMood('idle'), 2000);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ada', text: 'Sorry, I had trouble connecting. Try again!', time: new Date() }]);
      setAvatarMood('concerned');
      setTimeout(() => setAvatarMood('idle'), 2000);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestion = (s) => sendMessage(s);

  return (
    <div className="min-h-screen pt-20 px-4 pb-4 particle-bg">
      <div className="max-w-4xl mx-auto h-[calc(100vh-6rem)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <AvatarAI
              message={speakingMessage}
              mood={avatarMood}
              size="md"
              name="Ada"
              showWave
              autoSpeak={false}
            />
            <div>
              <h1 className="text-lg font-display font-bold text-aurora-white">Ada — Future Self AI</h1>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-aurora-green">Year 2035</span>
                <span className="text-aurora-muted/30">•</span>
                <span className="text-xs text-aurora-muted">{user?.name}'s Future</span>
              </div>
            </div>
          </div>
          
          {/* Voice toggle */}
          <button onClick={() => { setAutoVoice(!autoVoice); if (!autoVoice) stopSpeaking(); }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-all ${
              autoVoice
                ? 'bg-aurora-green/10 border-aurora-green/30 text-aurora-green'
                : 'bg-aurora-surface border-white/[0.06] text-aurora-muted'
            }`}>
            {autoVoice ? '🔊' : '🔇'} Voice {autoVoice ? 'On' : 'Off'}
          </button>
        </div>

        <div className="glow-line mb-4" />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-1' : ''}`}>
                  <div className="text-[10px] font-mono mb-1 px-1 opacity-50">
                    {msg.role === 'ada' ? 'ADA' : 'YOU'}
                  </div>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-aurora-violet/20 border border-aurora-violet/20 text-aurora-white rounded-tr-sm'
                      : 'bg-aurora-surface/60 border border-aurora-green/10 text-aurora-white/90 rounded-tl-sm'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.role === 'ada' && (
                    <button onClick={() => speak(msg.text, () => setAvatarMood('speaking'), () => setAvatarMood('idle'))}
                      className="text-[10px] text-aurora-muted/30 hover:text-aurora-green/60 px-1 mt-1 transition-colors">
                      🔊 replay
                    </button>
                  )}
                  <div className="text-[10px] text-aurora-muted/30 px-1 mt-0.5">
                    {msg.time?.toLocaleTimeString?.([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-4">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-aurora-green animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
              <span className="text-xs text-aurora-muted">Ada is thinking...</span>
            </motion.div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => handleSuggestion(s)}
                className="px-3 py-1.5 bg-aurora-surface/60 border border-white/[0.06] rounded-xl text-xs text-aurora-muted hover:text-aurora-green hover:border-aurora-green/20 transition-all">
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex gap-3">
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage(input))}
            placeholder="Ask Ada anything about your future..."
            className="cyber-input flex-1 !py-3.5" disabled={loading} />
          <button onClick={() => sendMessage(input)} disabled={loading || !input.trim()}
            className="cyber-button-solid !py-3 !px-6 disabled:opacity-30">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
