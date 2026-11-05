import { useState } from 'react';
import {
  Mail,
  Phone,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import Reveal from './Reveal';
import { profile } from '../data';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 md:py-32 overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/10 blur-[180px]" />

      <div className="relative mx-auto max-w-5xl px-6">
        <Reveal className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky/20 bg-sky/10 px-3.5 py-1 text-sky">
            <span className="h-1.5 w-1.5 rounded-full bg-sky" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
              Get In Touch
            </span>
          </div>

          <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-fg leading-tight">
            Let's build something <br className="hidden sm:inline" />
            <span className="text-gradient">people use every day.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Open to senior mobile engineering roles, architectural advisory, and high-impact AI voice products.
            Based in <span className="text-fg font-medium">{profile.location}</span>, collaborating with teams globally.
          </p>
        </Reveal>

        {/* Contact Hub Card */}
        <Reveal delay={0.1} className="mt-12">
          <div className="card overflow-hidden p-6 sm:p-8 md:p-10 border-white/12 shadow-2xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Left Column: Direct Action & Availability */}
              <div className="flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-lime/10 px-3 py-1 font-mono text-xs font-semibold text-lime">
                    <span className="h-2 w-2 rounded-full bg-lime animate-pulse" />
                    Available for Senior Roles & Advisory
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-fg">
                    Have a project or leadership role in mind?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Whether you're scaling an existing Flutter codebase to millions of users, building voice-first AI agents,
                    or looking for a mobile engineering leader — let's start a conversation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-base transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-white/10"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send Email Directly</span>
                  </a>

                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface-2 px-4 py-3 text-sm font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-sky/40 hover:text-sky cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-lime" />
                        <span className="text-lime">Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-6 pt-2 text-xs text-muted font-mono border-t border-white/6">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-sky" />
                    <span>Kolkata (IST · UTC+5:30)</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-lime" />
                    <span>Replies within 24h</span>
                  </span>
                </div>
              </div>

              {/* Right Column: Channels Grid */}
              <div className="grid gap-3 sm:grid-cols-2">
                {/* Email card */}
                <div className="card p-4 flex flex-col justify-between hover:border-sky/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between">
                      <Mail className="h-4 w-4 text-sky" />
                      <button
                        onClick={copyEmail}
                        className="text-[11px] text-muted hover:text-sky font-mono transition-colors"
                        title="Copy"
                      >
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">Direct Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block truncate text-xs font-semibold text-fg hover:text-sky"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                {/* Phone card */}
                <div className="card p-4 flex flex-col justify-between hover:border-lime/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between">
                      <Phone className="h-4 w-4 text-lime" />
                      <span className="font-mono text-[11px] text-muted">WhatsApp</span>
                    </div>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">Phone</p>
                    <a
                      href={profile.phoneHref}
                      className="mt-1 block text-xs font-semibold text-fg hover:text-lime"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                {/* LinkedIn card */}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="card p-4 flex flex-col justify-between hover:border-sky/40 transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <LinkedInIcon className="h-4 w-4 text-sky" />
                    <ExternalLink className="h-3 w-3 text-muted group-hover:text-sky transition-colors" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">LinkedIn</p>
                    <p className="mt-1 text-xs font-semibold text-fg group-hover:text-sky">
                      in/joy-sarkar-667b47218
                    </p>
                  </div>
                </a>

                {/* GitHub card */}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="card p-4 flex flex-col justify-between hover:border-violet/40 transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <GitHubIcon className="h-4 w-4 text-violet" />
                    <ExternalLink className="h-3 w-3 text-muted group-hover:text-violet transition-colors" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">GitHub</p>
                    <p className="mt-1 text-xs font-semibold text-fg group-hover:text-violet">
                      github.com/joysarkar18
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
