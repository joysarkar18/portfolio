import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profile } from '../data';
import { scrollToId } from '../hooks/useLenis';

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-surface/30 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Summary */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-sky to-violet font-bold text-xs text-slate-950">
                JS
              </span>
              <span className="font-display font-bold text-base text-fg">{profile.name}</span>
            </div>
            <p className="mt-2 text-xs text-muted max-w-sm">
              Senior Flutter Developer & Mobile Architect. Crafting high-performance cross-platform apps and real-time
              AI voice assistants.
            </p>
          </div>

          {/* Links & Back to top */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-muted">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-fg transition-colors"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-sky transition-colors"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-1.5 hover:text-lime transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
            <button
              onClick={() => scrollToId('top')}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-surface-2 px-3 py-1.5 text-xs font-semibold text-fg hover:border-sky/40 hover:text-sky transition-all cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtle font-mono">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Shipped with precision & craft</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
