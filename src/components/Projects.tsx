import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Radio,
  Sparkles,
  Volume2,
  Play,
  RotateCcw,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { GooglePlayIcon } from './BrandIcons';
import Section from './Section';
import Reveal from './Reveal';
import { projects } from '../data';

type FilterType = 'all' | 'flagship' | 'apps' | 'ai' | 'packages';

/** Interactive Voice Assistant Visualizer for the Raahi AI spotlight card */
function RaahiVoiceSimulator() {
  const [stage, setStage] = useState<'idle' | 'listening' | 'speaking'>('idle');

  const startDemo = () => {
    setStage('listening');
    setTimeout(() => {
      setStage('speaking');
      setTimeout(() => {
        setStage('idle');
      }, 5000);
    }, 2200);
  };

  return (
    <div className="relative flex flex-col justify-between rounded-3xl border border-violet/30 bg-gradient-to-b from-surface-2 to-surface p-6 shadow-2xl h-full min-h-[380px]">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/8 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span
              className={`absolute inline-flex h-full w-full rounded-full ${
                stage !== 'idle' ? 'animate-ping bg-violet' : 'bg-violet/50'
              }`}
            />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-violet" />
          </span>
          <span className="font-display text-sm font-semibold text-fg">Raahi AI LiveKit Engine</span>
        </div>
        <span className="rounded-full bg-violet/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet">
          {stage === 'idle' ? 'Ready' : stage === 'listening' ? 'Listening...' : 'Responding...'}
        </span>
      </div>

      {/* Center Waveform & Orb Animation */}
      <div className="my-auto py-6 flex flex-col items-center justify-center text-center">
        <div className="relative mb-6">
          <div
            className={`h-24 w-24 rounded-full bg-gradient-to-tr from-violet to-sky transition-all duration-500 ${
              stage !== 'idle' ? 'scale-110 shadow-[0_0_50px_rgba(167,139,250,0.6)]' : 'shadow-[0_0_20px_rgba(167,139,250,0.2)]'
            }`}
          />
          <div className="absolute inset-0 grid place-items-center text-fg">
            {stage === 'speaking' ? (
              <Volume2 className="h-8 w-8 animate-pulse text-white" />
            ) : (
              <Radio className={`h-8 w-8 ${stage === 'listening' ? 'animate-bounce text-white' : 'text-white/80'}`} />
            )}
          </div>
        </div>

        {/* Live Audio Waveform Bars */}
        <div className="flex items-center justify-center gap-1.5 h-12 w-full max-w-[280px]">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              animate={
                stage === 'idle'
                  ? { height: 6 }
                  : stage === 'listening'
                  ? { height: [8, 16 + (i % 5) * 6, 8] }
                  : { height: [10, 24 + (i % 6) * 7, 10] }
              }
              transition={{
                duration: 0.5,
                repeat: Infinity,
                delay: i * 0.04,
                ease: 'easeInOut',
              }}
              className={`w-1 rounded-full ${
                stage === 'speaking' ? 'bg-lime' : stage === 'listening' ? 'bg-violet' : 'bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* Dynamic Speech & Response Bubble */}
        <div className="mt-5 w-full min-h-[72px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {stage === 'idle' && (
              <motion.p
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-muted"
              >
                Press the button below to test driver speech-to-intent simulation.
              </motion.p>
            )}

            {stage === 'listening' && (
              <motion.div
                key="listening"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-xl border border-sky/30 bg-sky/10 px-4 py-2.5 text-xs text-fg"
              >
                <span className="font-semibold text-sky">Driver: </span>
                "Raahi, find the nearest passenger heading to Jaipur."
              </motion.div>
            )}

            {stage === 'speaking' && (
              <motion.div
                key="speaking"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-xl border border-lime/30 bg-lime/10 px-4 py-2.5 text-xs text-fg"
              >
                <span className="font-semibold text-lime">Raahi (TTS): </span>
                "Found Rajesh 2.3 km away with an SUV departing at 6:00 AM. Fare ₹4,800. Connecting call..."
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Simulator Control Button */}
      <div className="pt-2 border-t border-white/8">
        <button
          onClick={startDemo}
          disabled={stage !== 'idle'}
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-semibold transition-all duration-200 cursor-pointer ${
            stage !== 'idle'
              ? 'bg-surface-3 text-muted cursor-not-allowed'
              : 'bg-gradient-to-r from-violet to-sky text-white shadow-lg hover:brightness-110 active:scale-[0.99]'
          }`}
        >
          {stage === 'idle' ? (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Simulate Driver Voice Query</span>
            </>
          ) : (
            <>
              <RotateCcw className="h-3.5 w-3.5 animate-spin" />
              <span>Streaming LiveKit Audio...</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

/** High-fidelity phone preview for app screenshots */
function PhonePreview({
  src,
  alt,
  hue,
}: {
  src?: string;
  alt: string;
  hue: [string, string];
}) {
  const [broken, setBroken] = useState(false);
  const showImg = !!src && !broken;

  return (
    <div className="relative mx-auto h-[380px] w-[184px] sm:h-[440px] sm:w-[214px] rounded-[2.6rem] border-[6px] border-[#182338] bg-[#080d1a] p-1.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-2">
      <div
        className="relative h-full w-full overflow-hidden rounded-[2.1rem]"
        style={showImg ? undefined : { background: `linear-gradient(145deg, ${hue[0]}, ${hue[1]})` }}
      >
        {showImg ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            onError={() => setBroken(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4 text-center">
            <span className="font-display text-sm font-semibold text-white/90">{alt}</span>
          </div>
        )}
      </div>

      {/* Dynamic Island */}
      <span className="absolute left-1/2 top-3 h-3 w-14 -translate-x-1/2 rounded-full bg-[#05070f]" />
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'flagship') return p.featured || p.name.includes('CabsWale');
    if (filter === 'apps') return p.kind === 'app';
    if (filter === 'ai') return p.kind === 'ai' || p.tags.includes('Speech') || p.tags.includes('LiveKit');
    if (filter === 'packages') return p.kind === 'package';
    return true;
  });

  // Separate flagship apps for spotlight treatment
  const cabswalePartner = projects.find((p) => p.name === 'CabsWale Partner');
  const raahiAi = projects.find((p) => p.name === 'Raahi AI');
  const gridProjects = filteredProjects.filter(
    (p) => filter !== 'all' || (p.name !== 'CabsWale Partner' && p.name !== 'Raahi AI')
  );

  return (
    <Section
      id="work"
      eyebrow="Selected Work"
      title="Apps on real phones, with real scale."
      intro="Production applications and systems built for hundreds of thousands of users across India — live on Google Play, the App Store, and pub.dev."
      headerRight={
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/8 bg-surface-2/60 p-1.5 backdrop-blur-sm">
          {(
            [
              { id: 'all', label: 'All Work' },
              { id: 'flagship', label: 'Flagship' },
              { id: 'apps', label: 'Mobile Apps' },
              { id: 'ai', label: 'Voice & AI' },
              { id: 'packages', label: 'Open Source' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                filter === tab.id
                  ? 'bg-sky text-slate-950 shadow-md'
                  : 'text-muted hover:text-fg hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-12">
        {/* =========================================================================
            SPOTLIGHT 1: CabsWale Partner (Shown when filter is 'all' or 'flagship')
           ========================================================================= */}
        {(filter === 'all' || filter === 'flagship' || filter === 'apps') && cabswalePartner && (
          <Reveal>
            <div className="card group relative overflow-hidden p-6 sm:p-8 lg:p-10 border-sky/25 hover:border-sky/50 transition-all duration-300">
              <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                {/* Left: Info & Narrative */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky/15 px-3 py-1 font-mono text-xs font-semibold text-sky">
                      <Sparkles className="h-3.5 w-3.5" />
                      Featured Flagship App
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime/15 px-3 py-1 font-mono text-xs font-semibold text-lime">
                      <Users className="h-3.5 w-3.5" />
                      500K+ Downloads · 20K+ DAU
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl text-fg">
                    CabsWale Partner
                  </h3>
                  <p className="mt-2 text-base font-medium text-sky">
                    Driver application for India's fastest-growing outstation cab marketplace.
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    As Lead Mobile Engineer, I own the architecture, roadmap, and production releases on Android & iOS.
                    The app empowers 500,000+ commercial taxi operators to receive outstation trip leads, complete KYC
                    verification, pay border & state taxes, and handle trip dispatch in real time.
                  </p>

                  {/* Highlights Bullet Points */}
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2 text-xs text-slate-300">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-sky shrink-0 mt-0.5" />
                      <span>Modular Clean Architecture with BLoC state management</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-sky shrink-0 mt-0.5" />
                      <span>Integrated Raahi AI hands-free voice assistant</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-sky shrink-0 mt-0.5" />
                      <span>End-to-end transport vertical (border tax, challans, AITP)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-sky shrink-0 mt-0.5" />
                      <span>99.8% crash-free sessions & 50% cut in Firebase costs</span>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {cabswalePartner.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                    <span className="chip text-sky">Clean Architecture</span>
                    <span className="chip text-lime">BLoC</span>
                  </div>

                  {/* CTA link */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    {cabswalePartner.link && (
                      <a
                        href={cabswalePartner.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-sky px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky/90 shadow-md shadow-sky/20"
                      >
                        <GooglePlayIcon className="h-4 w-4" />
                        <span>View on Google Play</span>
                        <ExternalLink className="h-3.5 w-3.5 ml-1" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right: Phone Mockup */}
                <div className="flex justify-center">
                  <PhonePreview
                    src={cabswalePartner.screen}
                    alt="CabsWale Partner home screen"
                    hue={cabswalePartner.hue}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* =========================================================================
            SPOTLIGHT 2: Raahi AI (Shown when filter is 'all' or 'ai')
           ========================================================================= */}
        {(filter === 'all' || filter === 'ai' || filter === 'flagship') && raahiAi && (
          <Reveal delay={0.08}>
            <div className="card group relative overflow-hidden p-6 sm:p-8 lg:p-10 border-violet/30 hover:border-violet/60 transition-all duration-300">
              <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                {/* Left: Info */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet/15 px-3 py-1 font-mono text-xs font-semibold text-violet">
                      <Radio className="h-3.5 w-3.5" />
                      AI & Real-Time Audio Innovation
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime/15 px-3 py-1 font-mono text-xs font-semibold text-lime">
                      Live in Production
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl text-fg">
                    Raahi AI
                  </h3>
                  <p className="mt-2 text-base font-medium text-violet">
                    Voice-first conversational assistant built for commercial drivers.
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    Commercial drivers cannot tap screens while driving on highways. I engineered Raahi AI to allow
                    drivers to speak naturally and receive instantaneous voice responses. The assistant converts speech
                    to text, routes intents to nearby trip dispatches, computes routes and fraud checks, and responds
                    with low-latency audio via a self-deployed neural TTS model.
                  </p>

                  {/* Technical Highlights */}
                  <div className="mt-5 space-y-2 text-xs text-slate-300">
                    <div className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet shrink-0 mt-1.5" />
                      <span>
                        <strong className="text-white">LiveKit & WebRTC:</strong> Bidirectional sub-second streaming
                        audio between client and server.
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet shrink-0 mt-1.5" />
                      <span>
                        <strong className="text-white">Self-Deployed TTS Model:</strong> Custom-hosted open-source
                        voice synthesis engine delivering expressive Hindi & Indian English voice replies.
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet shrink-0 mt-1.5" />
                      <span>
                        <strong className="text-white">Production Integration:</strong> Deployed inside CabsWale
                        Partner, handling thousands of live voice interactions weekly.
                      </span>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {raahiAi.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                    <span className="chip text-violet">Python & GPU Deploy</span>
                  </div>
                </div>

                {/* Right: Interactive Voice Assistant Simulator */}
                <div>
                  <RaahiVoiceSimulator />
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* =========================================================================
            GRID: Other Selected Apps & Packages
           ========================================================================= */}
        {gridProjects.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridProjects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05}>
                <div className="card group flex h-full flex-col overflow-hidden p-6 hover:border-sky/40 transition-all duration-300">
                  {/* Top Header: App Icon & Name */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {p.icon ? (
                        <img
                          src={p.icon}
                          alt={p.name}
                          className="h-11 w-11 rounded-xl shadow-md border border-white/10 object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 border border-white/10 font-mono font-bold text-sky text-sm">
                          {p.kind === 'package' ? '{ }' : p.name[0]}
                        </span>
                      )}
                      <div>
                        <h4 className="font-display text-lg font-bold text-fg group-hover:text-sky transition-colors">
                          {p.name}
                        </h4>
                        <p className="text-xs text-sky font-medium">{p.tagline}</p>
                      </div>
                    </div>

                    {p.metric && (
                      <span className="shrink-0 rounded-full bg-lime/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-lime">
                        {p.metric}
                      </span>
                    )}
                  </div>

                  {/* Middle Preview: Phone frame or package card */}
                  <div className="my-5 flex items-center justify-center rounded-2xl bg-surface-2/40 border border-white/6 p-4 h-[240px] overflow-hidden">
                    {p.kind === 'package' ? (
                      <div className="w-full space-y-3 p-2 font-mono text-xs">
                        <div className="flex items-center justify-between border-b border-white/8 pb-2 text-muted">
                          <span>pub.dev/packages/glossy</span>
                          <span className="text-lime font-bold">140/140 points</span>
                        </div>
                        <div className="rounded-xl border border-sky/30 bg-sky/5 p-4 backdrop-blur-md">
                          <p className="text-sky font-semibold">GlossyContainer(</p>
                          <p className="pl-4 text-slate-300">blur: 16.0,</p>
                          <p className="pl-4 text-slate-300">borderRadius: 24.0,</p>
                          <p className="pl-4 text-slate-300">border: Border.all(color: Colors.white24),</p>
                          <p className="text-sky font-semibold">)</p>
                        </div>
                        <p className="text-[11px] text-muted text-center">115+ likes on pub.dev</p>
                      </div>
                    ) : (
                      <div className="scale-75 origin-center -my-16">
                        <PhonePreview src={p.screen} alt={p.name} hue={p.hue} />
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="flex-1 text-sm leading-relaxed text-muted">{p.description}</p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-white/6">
                    {p.tags.map((t) => (
                      <span key={t} className="chip !py-0.5 !text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Link CTA */}
                  {p.link && (
                    <div className="mt-5 pt-3 flex items-center justify-end">
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg hover:text-sky transition-colors"
                      >
                        <span>{p.link.label}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
