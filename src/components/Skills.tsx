import {
  Smartphone,
  Radio,
  Server,
  Code2,
  Terminal,
  Zap,
  Layers,
  Database,
  Cloud,
  Shield,
  CreditCard,
  Cpu,
  Mic,
  Volume2,
  Brain,
  Boxes,
  Bell,
  Cog,
  Sparkles,
} from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';

interface SkillCategory {
  title: string;
  badge: string;
  accent: 'sky' | 'violet' | 'lime' | 'amber';
  icon: typeof Smartphone;
  skills: { name: string; icon: typeof Smartphone; highlight?: boolean }[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Mobile Engineering',
    badge: 'Core Specialization',
    accent: 'sky',
    icon: Smartphone,
    skills: [
      { name: 'Flutter', icon: Smartphone, highlight: true },
      { name: 'Dart', icon: Code2, highlight: true },
      { name: 'Android (Kotlin)', icon: Cpu },
      { name: 'iOS (Swift & Xcode)', icon: Cpu },
      { name: 'Clean Architecture', icon: Layers, highlight: true },
      { name: 'BLoC Pattern', icon: Boxes, highlight: true },
      { name: 'Provider & GetX', icon: Zap },
      { name: 'REST APIs & WebSockets', icon: Server },
      { name: 'Push Notifications (FCM)', icon: Bell },
      { name: 'Background Tasks & Geo', icon: Cog },
    ],
  },
  {
    title: 'AI & Real-Time Audio',
    badge: 'Voice Assistants',
    accent: 'violet',
    icon: Radio,
    skills: [
      { name: 'LiveKit', icon: Radio, highlight: true },
      { name: 'WebRTC Audio Stream', icon: Radio, highlight: true },
      { name: 'Speech-to-Text (STT)', icon: Mic, highlight: true },
      { name: 'Text-to-Speech (TTS)', icon: Volume2, highlight: true },
      { name: 'Open-Source TTS Deployment', icon: Cpu },
      { name: 'Conversational LLM APIs', icon: Brain, highlight: true },
      { name: 'Google ML Kit', icon: Sparkles },
      { name: 'Audio Pipeline Latency Opt.', icon: Zap },
    ],
  },
  {
    title: 'Backend, Cloud & Data',
    badge: 'Scalable Systems',
    accent: 'lime',
    icon: Server,
    skills: [
      { name: 'Firebase Auth & Firestore', icon: Database, highlight: true },
      { name: 'Cloud Functions', icon: Cloud },
      { name: 'Firebase Crashlytics', icon: Shield, highlight: true },
      { name: 'Firestore Read/Write Opt.', icon: Zap },
      { name: 'Node.js', icon: Server },
      { name: 'PostgreSQL & SQL', icon: Database },
      { name: 'Typesense Search', icon: Database },
      { name: 'Remote Config', icon: Cog },
    ],
  },
  {
    title: 'Languages, Payments & Tools',
    badge: 'Toolchain & Ops',
    accent: 'amber',
    icon: Code2,
    skills: [
      { name: 'Razorpay Payment Gateway', icon: CreditCard, highlight: true },
      { name: 'OTPless Verification', icon: Shield },
      { name: 'Python', icon: Code2 },
      { name: 'TypeScript & JavaScript', icon: Code2 },
      { name: 'Go & Java', icon: Code2 },
      { name: 'Git & GitHub Actions', icon: Terminal },
      { name: 'Figma to Flutter UI', icon: Layers },
      { name: 'React & Next.js', icon: Code2 },
    ],
  },
];

const accentColors = {
  sky: {
    border: 'border-sky/30',
    bg: 'bg-sky/10',
    text: 'text-sky',
    chipActive: 'border-sky/40 bg-sky/10 text-sky',
  },
  violet: {
    border: 'border-violet/30',
    bg: 'bg-violet/10',
    text: 'text-violet',
    chipActive: 'border-violet/40 bg-violet/10 text-violet',
  },
  lime: {
    border: 'border-lime/30',
    bg: 'bg-lime/10',
    text: 'text-lime',
    chipActive: 'border-lime/40 bg-lime/10 text-lime',
  },
  amber: {
    border: 'border-amber/30',
    bg: 'bg-amber/10',
    text: 'text-amber',
    chipActive: 'border-amber/40 bg-amber/10 text-amber',
  },
};

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Arsenal"
      title="The tools & architecture I trust."
      intro="Mobile-first engineering backed by deep expertise in real-time voice transport, scalable Clean Architecture, and cloud data hygiene."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((cat, idx) => {
          const style = accentColors[cat.accent];
          const CategoryIcon = cat.icon;

          return (
            <Reveal key={cat.title} delay={idx * 0.08}>
              <div className="card h-full p-6 sm:p-7 flex flex-col justify-between hover:border-white/20 transition-all duration-300">
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`grid h-10 w-10 place-items-center rounded-xl ${style.bg} ${style.text}`}>
                        <CategoryIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-fg">{cat.title}</h3>
                        <p className="font-mono text-[11px] text-muted">{cat.badge}</p>
                      </div>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((s) => {
                      const Icon = s.icon;
                      return (
                        <span
                          key={s.name}
                          className={`chip ${
                            s.highlight ? style.chipActive : 'hover:border-white/30 text-slate-300'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 opacity-80 shrink-0" />
                          <span>{s.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
