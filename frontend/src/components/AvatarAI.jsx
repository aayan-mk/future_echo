import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Voice synthesis helper
const speak = (text, onStart, onEnd) => {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.05;
  utterance.volume = 0.9;

  // Try to pick a good voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.name.includes('Samantha') || v.name.includes('Google') || v.name.includes('Female'));
  if (preferred) utterance.voice = preferred;

  utterance.onstart = onStart;
  utterance.onend = onEnd;
  utterance.onerror = onEnd;
  window.speechSynthesis.speak(utterance);
};

const stopSpeaking = () => {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
};

// Avatar expressions
const expressions = {
  idle: { eyes: 'normal', mouth: 'smile' },
  speaking: { eyes: 'wide', mouth: 'open' },
  thinking: { eyes: 'squint', mouth: 'hmm' },
  happy: { eyes: 'wide', mouth: 'grin' },
  concerned: { eyes: 'normal', mouth: 'flat' },
};

export default function AvatarAI({
  message,
  mood = 'idle',
  size = 'md',
  showWave = false,
  name = 'Ada',
  onAvatarClick,
  className = '',
  autoSpeak = false
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentMood, setCurrentMood] = useState(mood);
  const [blink, setBlink] = useState(false);

  // Blinking effect
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  // Auto speak when message changes
  useEffect(() => {
    if (autoSpeak && message) {
      handleSpeak();
    }
    return () => stopSpeaking();
  }, [message, autoSpeak]);

  useEffect(() => {
    setCurrentMood(mood);
  }, [mood]);

  const handleSpeak = useCallback(() => {
    if (!message) return;
    speak(
      message,
      () => { setIsSpeaking(true); setCurrentMood('speaking'); },
      () => { setIsSpeaking(false); setCurrentMood('idle'); }
    );
  }, [message]);

  const handleClick = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      setCurrentMood('idle');
    } else if (message) {
      handleSpeak();
    }
    onAvatarClick?.();
  };

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48',
  };

  const expr = expressions[currentMood] || expressions.idle;

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {/* Avatar */}
      <motion.div
        onClick={handleClick}
        className={`avatar-container cursor-pointer ${sizeClasses[size]} ${isSpeaking ? 'avatar-speaking' : ''}`}
        animate={currentMood === 'idle' ? { y: [0, -4, 0] } : currentMood === 'speaking' ? { scale: [1, 1.03, 1] } : {}}
        transition={{ duration: currentMood === 'speaking' ? 0.5 : 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Outer glow ring */}
        <div className="avatar-ring" style={{ animation: isSpeaking ? 'ring-pulse 1s ease-out infinite, orbit 3s linear infinite' : 'orbit 8s linear infinite' }} />
        
        {/* Background orb */}
        <div className="absolute inset-[3px] rounded-full overflow-hidden" style={{
          background: 'linear-gradient(135deg, #0e1025, #121430, #1a1d42)'
        }}>
          {/* Aurora background effect */}
          <div className="absolute inset-0 opacity-40" style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(0,232,143,0.3), transparent 60%), radial-gradient(circle at 70% 70%, rgba(139,92,246,0.3), transparent 60%)',
            animation: isSpeaking ? 'aurora-shift 2s ease-in-out infinite' : 'aurora-shift 8s ease-in-out infinite',
            backgroundSize: '200% 200%',
          }} />

          {/* Face */}
          <svg viewBox="0 0 100 100" className="relative z-10 w-full h-full">
            {/* Eyes */}
            <g>
              {blink ? (
                <>
                  <line x1="28" y1="40" x2="40" y2="40" stroke="#00e88f" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="60" y1="40" x2="72" y2="40" stroke="#00e88f" strokeWidth="2.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  {/* Left eye */}
                  <ellipse cx="34" cy="39"
                    rx={expr.eyes === 'wide' ? 6 : expr.eyes === 'squint' ? 5 : 5.5}
                    ry={expr.eyes === 'wide' ? 6.5 : expr.eyes === 'squint' ? 3.5 : 5}
                    fill="none" stroke="#00e88f" strokeWidth="2" />
                  <circle cx={isSpeaking ? 35 : 34} cy="39" r="2.5" fill="#00e88f">
                    {isSpeaking && <animate attributeName="cx" values="32;36;32" dur="0.8s" repeatCount="indefinite" />}
                  </circle>
                  <circle cx={isSpeaking ? 35 : 34} cy="38" r="1" fill="#7cffcc" />

                  {/* Right eye */}
                  <ellipse cx="66" cy="39"
                    rx={expr.eyes === 'wide' ? 6 : expr.eyes === 'squint' ? 5 : 5.5}
                    ry={expr.eyes === 'wide' ? 6.5 : expr.eyes === 'squint' ? 3.5 : 5}
                    fill="none" stroke="#00e88f" strokeWidth="2" />
                  <circle cx={isSpeaking ? 67 : 66} cy="39" r="2.5" fill="#00e88f">
                    {isSpeaking && <animate attributeName="cx" values="64;68;64" dur="0.8s" repeatCount="indefinite" />}
                  </circle>
                  <circle cx={isSpeaking ? 67 : 66} cy="38" r="1" fill="#7cffcc" />
                </>
              )}
            </g>

            {/* Mouth */}
            <g>
              {expr.mouth === 'open' ? (
                <ellipse cx="50" cy="60" rx="8" ry={isSpeaking ? 5 : 3} fill="none" stroke="#8b5cf6" strokeWidth="2">
                  {isSpeaking && <animate attributeName="ry" values="3;6;2;5;3" dur="0.6s" repeatCount="indefinite" />}
                </ellipse>
              ) : expr.mouth === 'grin' ? (
                <path d="M 38 56 Q 50 68 62 56" fill="none" stroke="#00e88f" strokeWidth="2" strokeLinecap="round" />
              ) : expr.mouth === 'flat' ? (
                <line x1="42" y1="58" x2="58" y2="58" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" />
              ) : expr.mouth === 'hmm' ? (
                <path d="M 42 58 Q 50 62 58 58" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M 40 56 Q 50 64 60 56" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" />
              )}
            </g>

            {/* Decorative elements */}
            <circle cx="50" cy="50" r="45" fill="none" stroke="url(#aurora-ring)" strokeWidth="0.5" opacity="0.3" />
            <defs>
              <linearGradient id="aurora-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00e88f" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#e040a0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Orbiting particle */}
        <div className="absolute inset-0 animate-orbit" style={{ animationDuration: isSpeaking ? '3s' : '8s' }}>
          <div className="w-2 h-2 rounded-full bg-aurora-green shadow-lg shadow-aurora-green/50" />
        </div>
      </motion.div>

      {/* Name tag */}
      <div className="text-center">
        <div className="text-xs font-display font-bold tracking-wider gradient-text">{name}</div>
        <div className="text-[10px] text-aurora-muted/60 font-mono">
          {isSpeaking ? 'speaking...' : currentMood === 'thinking' ? 'thinking...' : 'AI AVATAR'}
        </div>
      </div>

      {/* Voice waveform */}
      {(showWave || isSpeaking) && (
        <AnimatePresence>
          {isSpeaking && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="voice-wave"
            >
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Click hint */}
      {message && !isSpeaking && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] text-aurora-muted/40 cursor-pointer hover:text-aurora-green/60 transition-colors"
          onClick={handleClick}
        >
          click to {isSpeaking ? 'stop' : 'listen'} 🔊
        </motion.div>
      )}
    </div>
  );
}

export { speak, stopSpeaking };
