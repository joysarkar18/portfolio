import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Palette } from 'lucide-react';
import { currentTheme, setTheme, themes } from '../theme';

/** Palette button in the nav that opens a small "pick a mood" menu. */
export default function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(currentTheme);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change colour theme"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Change colour theme"
        className={`grid h-9 w-9 cursor-pointer place-items-center rounded-xl border transition ${
          open ? 'border-accent/40 bg-accent/10 text-accent' : 'border-ink/10 bg-ink/5 text-muted hover:text-fg'
        }`}
      >
        <Palette className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Colour theme"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[calc(100%+10px)] w-60 origin-top-right rounded-2xl border border-line-bright bg-surface p-1.5 shadow-2xl shadow-black/30"
          >
            <p className="px-2.5 pb-1.5 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">Pick a mood</p>
            {themes.map((t) => (
              <button
                key={t.id}
                type="button"
                role="menuitemradio"
                aria-checked={active === t.id}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setTheme(t.id, { x: r.left + 26, y: r.top + r.height / 2 });
                  setActive(t.id);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-ink/5 ${
                  active === t.id ? 'bg-ink/5' : ''
                }`}
              >
                <span
                  className="relative h-7 w-7 shrink-0 rounded-full ring-1 ring-ink/15"
                  style={{ background: `linear-gradient(135deg, ${t.swatch[0]}, ${t.swatch[1]})` }}
                >
                  <span className="absolute inset-[7px] rounded-full" style={{ background: t.base }} />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted">{t.mood}</span>
                </span>
                {active === t.id && <Check className="h-4 w-4 shrink-0 text-accent" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
