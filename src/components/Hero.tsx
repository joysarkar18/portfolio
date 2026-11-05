import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  FileText,
  Users,
  Activity,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profile } from '../data';
import { scrollToId } from '../hooks/useLenis';

// 3D Canvas loaded lazily so initial page load is blazing fast
const PhoneScene = lazy(() => import('../three/PhoneScene'));

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
});

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Ambient background glows */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -left-40 top-20 h-[32rem] w-[32rem] rounded-full bg-sky/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 top-32 h-[30rem] w-[30rem] rounded-full bg-violet/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Column: Hero Copy & Actions */}
        <div>
          {/* Status Badge */}
          <motion.div {...fade(0)} className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-surface/80 px-3.5 py-1.5 backdrop-blur-md shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-lime" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" />
            </span>
            <span className="font-mono text-xs font-medium tracking-wide text-fg/90">
              Senior Flutter Developer · Lead Mobile Engineer @ CabsWale
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4rem]"
          >
            I build mobile apps <br className="hidden sm:inline" />
            <span className="text-gradient">people actually use.</span>
          </motion.h1>

          {/* Subtitle / Bio */}
          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Hi, I'm <strong className="font-semibold text-fg">{profile.name}</strong> — lead mobile engineer at{' '}
            <span className="font-medium text-sky">CabsWale</span>, where the apps I architect serve{' '}
            <span className="font-medium text-fg">500,000+ drivers and riders</span> across India. I build production
            cross-platform apps on Flutter (Android & iOS) and specialize in real-time voice-first AI assistants.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => scrollToId('work')}
              className="inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-base transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-white/10 cursor-pointer"
            >
              <span>Explore Selected Work</span>
              <ArrowDown className="h-4 w-4" />
            </button>

            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface-2/80 px-4 py-3 text-sm font-medium text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-sky/40 hover:text-sky hover:bg-surface-2"
            >
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </a>

            <div className="flex items-center gap-1.5 pl-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-surface/60 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-fg hover:bg-surface"
                aria-label="GitHub Profile"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-surface/60 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-sky hover:bg-surface"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Key Metrics Grid */}
          <motion.div {...fade(0.32)} className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            <div className="card p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-sky">
                <Users className="h-4 w-4" />
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-fg">500K+</span>
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">Downloads</p>
            </div>

            <div className="card p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-lime">
                <Activity className="h-4 w-4" />
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-fg">20K+</span>
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">Daily Active</p>
            </div>

            <div className="card p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-violet">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-fg">99.8%</span>
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">Crash-Free</p>
            </div>

            <div className="card p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-amber">
                <Sparkles className="h-4 w-4" />
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-fg">3+ Yrs</span>
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">Production</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: 3D Phone + Crisp Floating Context Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto h-[460px] w-full max-w-[420px] sm:h-[540px] lg:h-[620px]"
        >
          {/* 3D Canvas */}
          <Suspense fallback={null}>
            <PhoneScene />
          </Suspense>

          {/* Floating Feature Card: Top Right */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-3 -right-2 sm:right-2 z-10 hidden sm:flex items-center gap-2.5 rounded-2xl border border-white/12 bg-surface/90 px-3.5 py-2.5 backdrop-blur-md shadow-xl"
          >
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-sky/15 text-sky">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-fg">Clean Architecture & BLoC</p>
              <p className="font-mono text-[10px] text-muted">Modular · Testable · Scalable</p>
            </div>
          </motion.div>

          {/* Floating Feature Card: Bottom Left */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-6 -left-3 sm:left-2 z-10 hidden sm:flex items-center gap-2.5 rounded-2xl border border-white/12 bg-surface/90 px-3.5 py-2.5 backdrop-blur-md shadow-xl"
          >
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-violet/15 text-violet">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-fg">Raahi AI Voice Assistant</p>
              <p className="font-mono text-[10px] text-muted">LiveKit · WebRTC · Self-hosted TTS</p>
            </div>
          </motion.div>

          <p className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.25em] text-subtle hidden sm:block">
            Interactive 3D · Rotate with cursor
          </p>
        </motion.div>
      </div>
    </section>
  );
}
