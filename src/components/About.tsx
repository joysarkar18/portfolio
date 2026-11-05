import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import { Layers, Mic, TrendingDown, Terminal, RotateCcw, Check, Copy } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { doctorLines, profile } from '../data';

/** Interactive macOS-style terminal that simulates `flutter doctor -v` */
function DoctorTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [shown, setShown] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (shown >= doctorLines.length + 1) return;
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : 200);
    return () => clearTimeout(id);
  }, [inView, shown]);

  const done = shown > doctorLines.length;

  const handleCopy = () => {
    const output = [
      'flutter doctor -v',
      ...doctorLines.map((l) => `[✓] ${l.text}`),
      '• No issues found!',
    ].join('\n');
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReplay = () => {
    setShown(0);
  };

  return (
    <div ref={ref} className="card overflow-hidden font-mono text-[13px] leading-relaxed shadow-xl">
      {/* Terminal window header */}
      <div className="flex items-center justify-between border-b border-white/8 bg-surface-2/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-2.5 flex items-center gap-1 text-xs text-muted">
            <Terminal className="h-3.5 w-3.5 text-sky" />
            <span>joy@macbook: ~</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-muted hover:bg-white/5 hover:text-fg transition-colors"
            title="Copy terminal output"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-lime" />
                <span className="text-lime">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
          <button
            onClick={handleReplay}
            className="rounded-md p-1 text-muted hover:bg-white/5 hover:text-fg transition-colors"
            title="Replay terminal animation"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Terminal content area */}
      <div className="p-5 bg-surface/90">
        <p className="flex items-center gap-2">
          <span className="text-lime font-bold">➜</span>
          <span className="text-sky font-semibold">~</span>
          <span className="text-fg font-semibold">flutter doctor -v</span>
        </p>
        <p className="mt-2 text-xs text-subtle">Analyzing Joy's mobile & systems toolchains...</p>

        <ul className="mt-3 space-y-1.5">
          {doctorLines.slice(0, shown).map((l) => (
            <li key={l.text} className="flex items-start gap-2">
              <span className="text-lime shrink-0 font-bold">[✓]</span>
              <span className="text-slate-300">{l.text}</span>
            </li>
          ))}
        </ul>

        {done && (
          <div className="mt-4 border-t border-white/6 pt-3 flex items-center gap-2 text-xs">
            <span className="h-2 w-2 rounded-full bg-lime inline-block" />
            <span className="text-lime font-medium">All toolchains healthy & production ready.</span>
            <span className="animate-blink text-sky">▍</span>
          </div>
        )}
        {!done && <span className="animate-blink text-sky mt-2 inline-block">▍</span>}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Joy"
      title="Architecture, AI voice, and production scale."
      intro="Three years of turning complex product challenges into fast, crash-free mobile applications loved by half a million users."
    >
      <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Column: Structured Bio & Value Pillars */}
        <div className="space-y-6">
          <Reveal>
            <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                I'm a Senior Flutter Developer based in <span className="text-fg font-medium">{profile.location}</span>.
                Since May 2024, I have been the lead mobile engineer at{' '}
                <strong className="text-fg font-semibold">CabsWale</strong>, an outstation mobility marketplace, owning
                the full architecture, roadmap, and releases for both Partner and Customer applications across Android
                and iOS.
              </p>
              <p>
                My signature project is <strong className="text-sky font-semibold">Raahi AI</strong> — a voice-first driver
                assistant that lets commercial taxi drivers speak naturally to find trips and dispatch inquiries hands-free.
                I engineered the end-to-end pipeline combining speech-to-text, real-time LiveKit & WebRTC audio streaming,
                LLM intent processing, and a custom-deployed open-source TTS voice model.
              </p>
              <p>
                Beyond features, I care deeply about production hygiene: designing scalable Clean Architecture with BLoC,
                achieving <span className="text-lime font-semibold">99.8% crash-free sessions</span>, and slashing cloud
                expenses by 50% via optimized Firestore queries and caching.
              </p>
            </div>
          </Reveal>

          {/* 3 Value Pillars */}
          <div className="grid gap-4 pt-2 sm:grid-cols-3">
            <Reveal delay={0.08}>
              <div className="card h-full p-4">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-sky/15 text-sky">
                  <Layers className="h-4 w-4" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-fg">Clean Architecture</h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  Modular feature packages with BLoC for clean separation of concerns and high test coverage.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="card h-full p-4">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-violet/15 text-violet">
                  <Mic className="h-4 w-4" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-fg">Real-Time Voice AI</h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  LiveKit, WebRTC, STT/TTS, and conversational LLM integrations with sub-second latency.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="card h-full p-4">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-lime/15 text-lime">
                  <TrendingDown className="h-4 w-4" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-fg">Cloud & Cost Hygiene</h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  Cut Firebase bills by 50% through aggressive caching, batched writes, and Crashlytics tracking.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right Column: macOS Doctor Terminal + Quick Education & Open Source Badges */}
        <div className="space-y-4">
          <Reveal delay={0.12}>
            <DoctorTerminal />
          </Reveal>

          <Reveal delay={0.18}>
            <div className="card p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Education</p>
                <p className="font-display text-sm font-semibold text-fg">B.Tech in Computer Science & Engineering</p>
                <p className="text-xs text-muted">Maulana Abul Kalam Azad University of Technology (2021–2025)</p>
              </div>
              <span className="chip !py-1 !text-xs !bg-surface-2 text-lime font-mono">CGPA 7.78</span>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
