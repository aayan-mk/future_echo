import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AvatarAI from '../components/AvatarAI';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true }
};

const features = [
  { icon: '🧠', title: 'AI-Powered Prediction', desc: 'Advanced algorithms analyze your skills, interests, and goals to generate realistic future career paths.' },
  { icon: '🔮', title: 'Life Simulation Timeline', desc: 'See your journey from 2025 to 2035 with career milestones, income growth, and life events.' },
  { icon: '⚡', title: 'Decision Impact Engine', desc: 'Modify your choices and watch how each decision dynamically alters your predicted future.' },
  { icon: '🤖', title: 'Ada — Your Future Self', desc: 'Talk to Ada, an AI avatar of your future self. She speaks, reacts, and gives active career advice.' },
  { icon: '📊', title: 'Skills Gap Analysis', desc: 'Identify the skills you need to develop with detailed radar charts and priority recommendations.' },
  { icon: '⚠️', title: 'Reality Check Mode', desc: 'See what happens if you take no action — a powerful motivator to start building your future today.' }
];

const steps = [
  { num: '01', title: 'Create Your Profile', desc: 'Answer questions about your skills, interests, and goals.' },
  { num: '02', title: 'Generate Future Paths', desc: 'Our AI generates 3-5 possible career trajectories.' },
  { num: '03', title: 'Talk to Ada', desc: 'Your AI future self gives voice advice in real-time.' },
  { num: '04', title: 'Shape Your Future', desc: 'Toggle decisions and see how they change your destiny.' }
];

const testimonials = [
  { name: 'Sarah K.', role: 'Software Engineer', text: 'Ada told me to start learning ML now. Her voice advice felt like getting coached by my future self. Incredible.' },
  { name: 'James L.', role: 'Business Student', text: 'The decision simulator showed me that starting a startup now would pay off exponentially by 2032.' },
  { name: 'Priya M.', role: 'Designer', text: 'Seeing my skills gap analysis motivated me to upskill. Ada kept encouraging me throughout the process.' }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-aurora-void overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16 particle-bg">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />

        {/* Aurora orbs */}
        <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }} transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/5 w-72 h-72 rounded-full bg-aurora-green/10 blur-[100px]" />
        <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.25, 0.1] }} transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-aurora-violet/10 blur-[120px]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.2, 0.08] }} transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full bg-aurora-magenta/8 blur-[80px]" />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 rounded-full border border-aurora-green/20 text-aurora-green text-xs font-mono tracking-wider mb-8 bg-aurora-green/5">
              ✦ AI-POWERED LIFE SIMULATION
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black mb-6 leading-tight">
            <span className="text-aurora-white">FUTURE</span>{' '}
            <span className="gradient-text text-glow-strong">ECHO</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-aurora-muted font-light mb-4 max-w-3xl mx-auto">
            The Life Simulator 2035
          </motion.p>

          {/* Ada Avatar Preview */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
            className="my-8">
            <AvatarAI
              message="Welcome to Future Echo. I'm Ada, your future self. Click me to hear my voice!"
              mood="happy"
              size="lg"
              name="Ada"
            />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
            className="text-base text-aurora-muted/60 mb-10 max-w-2xl mx-auto">
            Meet Ada — your AI future self. She talks, advises, and helps you make decisions that shape 2035.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="cyber-button-solid text-center">Begin Your Simulation</Link>
            <a href="#features" className="cyber-button text-center">Explore Features</a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }}
            className="mt-16 flex justify-center gap-8 text-aurora-muted/50">
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-aurora-green">10+</div>
              <div className="text-xs">Career Paths</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-aurora-violet">2035</div>
              <div className="text-xs">Year Horizon</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-aurora-magenta">Ada</div>
              <div className="text-xs">AI Avatar</div>
            </div>
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-5 h-8 rounded-full border border-aurora-green/20 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-aurora-green rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title">How It Works</h2>
            <p className="text-aurora-muted/60 max-w-xl mx-auto">Four steps to unlock your future potential</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div key={i} {...stagger} transition={{ duration: 0.5, delay: i * 0.15 }} className="glass-card-hover p-6 text-center relative">
                <div className="text-4xl font-display font-black gradient-text mb-3">{step.num}</div>
                <h3 className="text-lg font-semibold text-aurora-white mb-2">{step.title}</h3>
                <p className="text-aurora-muted/60 text-sm">{step.desc}</p>
                {i < steps.length - 1 && <div className="hidden lg:block absolute top-1/2 -right-3 text-aurora-green/20">→</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line max-w-4xl mx-auto" />

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title">Powerful Features</h2>
            <p className="text-aurora-muted/60 max-w-xl mx-auto">Everything you need to understand and shape your future</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div key={i} {...stagger} transition={{ duration: 0.5, delay: i * 0.1 }} className="glass-card-hover p-8">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-aurora-white mb-3">{feature.title}</h3>
                <p className="text-aurora-muted/60 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line max-w-4xl mx-auto" />

      {/* Timeline */}
      <section className="py-24 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title">Your Future Timeline</h2>
            <p className="text-aurora-muted/60">A glimpse of what awaits you from 2025 to 2035</p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, rgba(0,232,143,0.4), rgba(139,92,246,0.3), transparent)' }} />
            {[
              { year: '2026', event: 'Begin specialized training and build foundational skills', side: 'left' },
              { year: '2028', event: 'First major career milestone and industry recognition', side: 'right' },
              { year: '2030', event: 'Leadership role or significant career pivot', side: 'left' },
              { year: '2033', event: 'Expert status with strong industry influence', side: 'right' },
              { year: '2035', event: 'Peak career achievement and life goal fulfillment', side: 'left' }
            ].map((item, i) => (
              <motion.div key={i} {...stagger} transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`flex items-center mb-12 ${item.side === 'right' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-5/12 ${item.side === 'right' ? 'text-left pl-8' : 'text-right pr-8'}`}>
                  <div className="glass-card p-5">
                    <div className="text-aurora-green font-display font-bold text-lg mb-1">{item.year}</div>
                    <p className="text-aurora-muted text-sm">{item.event}</p>
                  </div>
                </div>
                <div className="w-2/12 flex justify-center">
                  <div className="w-3 h-3 rounded-full bg-aurora-green box-glow" />
                </div>
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line max-w-4xl mx-auto" />

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="section-title">What Users Say</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...stagger} transition={{ duration: 0.5, delay: i * 0.15 }} className="glass-card p-8">
                <p className="text-aurora-muted text-sm mb-6 leading-relaxed italic">"{t.text}"</p>
                <div>
                  <div className="text-aurora-white font-semibold text-sm">{t.name}</div>
                  <div className="text-aurora-green/60 text-xs">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center glass-card p-12 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(0,232,143,0.04), rgba(139,92,246,0.04), rgba(224,64,160,0.03))' }} />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-aurora-white mb-4">Ready to Meet Your Future Self?</h2>
            <p className="text-aurora-muted/60 mb-8 max-w-lg mx-auto">Start your simulation today. Ada is waiting to guide you through 2035.</p>
            <Link to="/register" className="cyber-button-solid inline-block">Start Free Simulation</Link>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-white/[0.04] py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-display text-sm gradient-text">FUTURE ECHO © 2025</div>
          <div className="text-aurora-muted/40 text-xs">AI-Powered Life Simulation Platform • Ada Avatar Engine</div>
        </div>
      </footer>
    </div>
  );
}
