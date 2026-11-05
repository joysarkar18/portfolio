import {
  Briefcase,
  ExternalLink,
  Calendar,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Radio,
  Layers,
  Award,
} from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { experience } from '../data';

export default function Experience() {
  const currentJob = experience[0];
  const priorJobs = experience.slice(1);

  return (
    <Section
      id="experience"
      eyebrow="Career History"
      title="Where I've built & shipped."
      intro="Three years of progressive responsibility — from early-stage mobile engineering internships to leading architecture and releases for a 500,000+ user mobility platform."
    >
      <div className="space-y-8">
        {/* Featured Current Role: CabsWale */}
        <Reveal>
          <div className="card relative overflow-hidden p-6 sm:p-8 lg:p-10 border-sky/30 shadow-xl">
            {/* Top Bar with Role & Status */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-3 py-1 font-mono text-xs font-semibold text-lime">
                    <span className="h-2 w-2 rounded-full bg-lime animate-pulse" />
                    Current Role
                  </span>
                  {currentJob.note && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky/15 px-3 py-1 font-mono text-xs font-semibold text-sky">
                      <Award className="h-3.5 w-3.5" />
                      {currentJob.note}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-fg">
                    {currentJob.company}
                  </h3>
                  <span className="text-lg font-medium text-sky">— {currentJob.role}</span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 text-xs text-muted font-mono">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-sky" />
                  <span>{currentJob.period}</span>
                </div>
                {currentJob.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-muted" />
                    <span>{currentJob.location}</span>
                  </div>
                )}
                {currentJob.url && (
                  <a
                    href={currentJob.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky hover:underline mt-1"
                  >
                    <span>cabswale.ai</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Impact Highlights Grid */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/6 bg-surface-2/40 p-4">
                <div className="flex items-center gap-2 text-sky font-semibold text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>Scale & Leadership</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Led end-to-end development of the CabsWale Partner and Customer apps (Android & iOS). Platform serves
                  over <strong className="text-fg">500,000+ drivers</strong> and 20,000+ daily active users with full ownership
                  over architecture, code quality, and store releases.
                </p>
              </div>

              <div className="rounded-2xl border border-white/6 bg-surface-2/40 p-4">
                <div className="flex items-center gap-2 text-violet font-semibold text-sm">
                  <Radio className="h-4 w-4" />
                  <span>Raahi AI Voice Assistant</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Engineered Raahi AI, a voice-first driver assistant combining speech-to-text, LLM APIs, and real-time audio
                  replies over LiveKit & WebRTC. Deployed an open-source text-to-speech model on custom infrastructure for instant
                  voice replies.
                </p>
              </div>

              <div className="rounded-2xl border border-white/6 bg-surface-2/40 p-4">
                <div className="flex items-center gap-2 text-lime font-semibold text-sm">
                  <Layers className="h-4 w-4" />
                  <span>Modular Clean Architecture</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Architected both applications on Clean Architecture principles with modular feature packages and BLoC
                  pattern, dramatically improving code reusability, testability, and developer onboarding velocity.
                </p>
              </div>

              <div className="rounded-2xl border border-white/6 bg-surface-2/40 p-4">
                <div className="flex items-center gap-2 text-amber font-semibold text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Cost & Performance Optimization</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Sustained <strong className="text-fg">99.8% crash-free sessions</strong> via rigorous Crashlytics tracking.
                  Cut Firebase infrastructure costs by 50% through optimized Firestore read/write caching and query design.
                </p>
              </div>
            </div>

            {/* Core Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2 pt-6 border-t border-white/8">
              {['Flutter', 'Dart', 'Kotlin', 'Swift', 'Clean Architecture', 'BLoC', 'LiveKit', 'WebRTC', 'Firebase', 'Razorpay', 'Typesense'].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Prior Internships & Experience */}
        <div>
          <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-muted mb-4">
            Early Career & Internships
          </h4>
          <div className="grid gap-4 md:grid-cols-3">
            {priorJobs.map((job, idx) => (
              <Reveal key={job.company} delay={0.06 * idx}>
                <div className="card h-full p-5 flex flex-col justify-between hover:border-white/20 transition-all">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted mb-2">
                      <span>{job.period}</span>
                      <Briefcase className="h-3.5 w-3.5 text-sky" />
                    </div>
                    <h5 className="font-display text-base font-bold text-fg">
                      {job.url ? (
                        <a href={job.url} target="_blank" rel="noreferrer" className="hover:text-sky inline-flex items-center gap-1">
                          {job.company}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        job.company
                      )}
                    </h5>
                    <p className="text-xs font-medium text-sky mt-0.5">{job.role}</p>

                    <ul className="mt-3 space-y-1.5 text-xs text-muted leading-relaxed">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="h-1 w-1 rounded-full bg-sky shrink-0 mt-1.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
