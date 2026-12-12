import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { profile } from '../data';
import { jumpTo } from '../story/Story';
import ThemePicker from './ThemePicker';

const links = [
  { id: 'about', label: 'Profile' },
  { id: 'career', label: 'Career' },
  { id: 'raahi', label: 'Raahi AI' },
  { id: 'partner', label: 'Apps' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled ? 'glass shadow-2xl shadow-black/25' : 'border border-transparent'
        }`}
      >
        <button onClick={() => jumpTo('hello')} className="flex cursor-pointer items-center">
          <span className="text-left leading-tight">
            <span className="block font-display text-sm font-bold">{profile.name}</span>
            <span className="block font-mono text-[10px] text-muted">Flutter · Android · iOS</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => jumpTo(l.id)}
              className="cursor-pointer rounded-lg px-3 py-1.5 text-sm text-muted transition hover:bg-ink/5 hover:text-fg"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemePicker />
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-fg px-3 text-xs font-semibold text-base transition hover:bg-fg/85 sm:text-sm"
          >
            <FileText className="h-4 w-4" /> Resume
          </a>
        </div>
      </div>
    </header>
  );
}
