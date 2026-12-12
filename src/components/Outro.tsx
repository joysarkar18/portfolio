import { ArrowUp, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profile } from '../data';
import { jumpTo } from '../story/Story';

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone / WhatsApp', value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: 'LinkedIn', value: 'in/joy-sarkar', href: profile.linkedin, icon: LinkedInIcon },
  { label: 'GitHub', value: '@joysarkar18', href: profile.github, icon: GitHubIcon },
];

export default function Outro() {
  return (
    <footer id="contact" className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent">Put the phone down</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              Hiring a mobile engineer <br className="hidden sm:block" />
              <span className="text-gradient">for an AI product?</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-muted">
              I’d love to hear about it. Flutter, native Android and iOS, real-time voice: I’ve shipped all of it to
              hundreds of thousands of people.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-base transition hover:-translate-y-0.5 hover:bg-fg/85"
              >
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-ink/10 bg-surface-2/80 px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
              >
                <FileText className="h-4 w-4" /> View resume
              </a>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="card flex items-center gap-4 px-4 py-3.5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink/5 text-accent">
                    <l.icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-subtle">{l.label}</span>
                    <span className="block truncate font-medium">{l.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> {profile.location} · © {new Date().getFullYear()} {profile.name}
          </p>
          <button onClick={() => jumpTo('hello')} className="inline-flex cursor-pointer items-center gap-1.5 hover:text-fg">
            Back to the lock screen <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
