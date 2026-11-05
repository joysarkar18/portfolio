import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Menu, X, ArrowUpRight } from 'lucide-react';
import { profile } from '../data';
import { scrollToId } from '../hooks/useLenis';

const links = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Metrics' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      // Section spy
      const sectionIds = ['contact', 'achievements', 'skills', 'experience', 'about', 'work', 'top'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 transition-all">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'glass shadow-2xl shadow-black/40 border border-white/10'
            : 'bg-surface/40 backdrop-blur-md border border-white/6'
        }`}
      >
        {/* Monogram Brand */}
        <button
          onClick={() => go('top')}
          className="flex items-center gap-3 font-display text-sm font-semibold text-fg hover:opacity-90 transition-opacity cursor-pointer"
          aria-label="Back to top"
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-sky to-violet font-bold text-sm text-slate-950 shadow-md">
            JS
          </span>
          <div className="flex flex-col text-left">
            <span className="font-bold tracking-tight text-fg leading-none">{profile.name}</span>
            <span className="font-mono text-[10px] text-muted">Senior Mobile Engineer</span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = activeSection === l.id;
            return (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-sky bg-sky/10'
                    : 'text-muted hover:bg-white/5 hover:text-fg'
                }`}
              >
                {l.label}
              </button>
            );
          })}

          <div className="h-4 w-[1px] bg-white/10 mx-1.5" />

          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky/30 bg-sky/10 px-3.5 py-1.5 text-xs font-semibold text-sky transition-all duration-200 hover:bg-sky hover:text-slate-950 shadow-sm"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-surface-2 text-fg md:hidden cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 flex max-w-6xl flex-col rounded-2xl p-3 md:hidden shadow-2xl border border-white/10"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                    activeSection === l.id
                      ? 'bg-sky/15 text-sky'
                      : 'text-fg hover:bg-white/5'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="mt-2 pt-2 border-t border-white/8 flex items-center justify-between px-2">
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-sky py-1.5"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View Full Resume ↗</span>
              </a>
              <span className="text-[11px] font-mono text-muted">Kolkata, India</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
