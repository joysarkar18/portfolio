import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUpRight, FileText, Mail, Mouse } from 'lucide-react';
import { profile } from '../data';
import { lenisRef } from '../hooks/useLenis';
import { chapters } from './chapters';
import { buildTimeline, chapterAnchor, frameAt, REST, type Pt } from './engine';
import type { HandScene } from './hand3d/HandScene';
import { SCREEN_W } from './screens/kit';

const timeline = buildTimeline(chapters);

/** Scroll the page so chapter `id` is on the phone. */
export function jumpTo(id: string) {
  const i = chapters.findIndex((c) => c.id === id);
  const el = document.getElementById('story');
  if (i < 0 || !el) return;
  const y = el.offsetTop + chapterAnchor(timeline, i) * (el.offsetHeight - window.innerHeight);
  if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.4 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}

function measure() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const desktop = vw >= 1024;
  let w: number;
  if (desktop) {
    w = Math.min(vh * 0.8, 800) * 0.485;
  } else {
    w = Math.min(vw * 0.6, vh * 0.58 * 0.485, 330);
  }
  const h = w / 0.485;
  const bezel = w * 0.034;
  const sw = w - bezel * 2;
  const sh = h - bezel * 2;
  const k = sw / SCREEN_W;
  return { desktop, w, h, bezel, sw, sh, k, logicalH: sh / k };
}

type Size = ReturnType<typeof measure>;

function useSize() {
  const [size, setSize] = useState<Size>(measure);
  useEffect(() => {
    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      // Ignore the small height changes from mobile browser chrome.
      if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
      lastW = window.innerWidth;
      lastH = window.innerHeight;
      setSize(measure());
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

/** Position of el's centre inside root, in layout pixels (ignores transforms). */
function centreWithin(el: HTMLElement, root: HTMLElement) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const ripple = useRef<HTMLDivElement>(null);
  const handCanvas = useRef<HTMLCanvasElement>(null);
  const hand = useRef<HandScene | null>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const size = useSize();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

  // Canvas for the 3D hand, relative to the phone box. Generous on the right
  // and bottom where the palm, wrist and cuff go.
  const handBox = {
    left: -0.62 * size.w,
    top: -0.08 * size.h,
    cw: Math.round(3.1 * size.w),
    ch: Math.round(1.42 * size.h),
  };

  // Lazy-load three.js and the hand model so the first paint stays light.
  useEffect(() => {
    let disposed = false;
    const canvas = handCanvas.current;
    if (!canvas) return;
    import('./hand3d/HandScene')
      .then(async ({ HandScene }) => {
        const scene = new HandScene(canvas);
        await scene.load('/models/hand-right.glb');
        if (disposed) return scene.dispose();
        hand.current = scene;
        canvas.style.opacity = '1';
      })
      .catch(() => {
        // No WebGL: the phone still works, just without a hand.
      });
    return () => {
      disposed = true;
      hand.current?.dispose();
      hand.current = null;
    };
  }, []);

  useEffect(() => {
    const tap: Pt = { x: 0.14, y: 0.36 };
    const home = slots.current[chapters.findIndex((c) => c.exit === 'open')];
    const target = home?.querySelector<HTMLElement>('[data-tap]');
    if (home && target) {
      const c = centreWithin(target, home);
      tap.x = c.x / SCREEN_W;
      tap.y = c.y / size.logicalH;
    }

    let current = -1;
    let raf = 0;
    let laidOut: HandScene | null = null;
    // Only render the 3D hand while the phone is on screen.
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    if (sectionRef.current) io.observe(sectionRef.current);
    const loop = (time: number) => {
      const p = scrollYProgress.get();
      const f = frameAt(p, timeline, chapters, tap);
      const T = f.trans;

      if (f.index !== current) {
        current = f.index;
        setIndex(f.index);
      }
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${p})`;

      slots.current.forEach((el, j) => {
        if (!el) return;
        let visible = false;
        let transform = 'none';
        let opacity = 1;
        let z = 1;
        let origin = '50% 50%';
        let radius = 0;
        let scroll = 0;
        const sin = Math.sin(Math.PI * T);
        if (j === f.index) {
          visible = true;
          scroll = f.scroll;
          if (T > 0) {
            if (f.exit === 'unlock') {
              transform = `translate3d(0, ${-T * 100}%, 0)`;
              z = 2;
            } else if (f.exit === 'open') {
              transform = `scale(${1 + 0.08 * T})`;
              opacity = 1 - T;
            } else if (f.exit === 'switch') {
              transform = `translate3d(${-T * 106}%, 0, 0) scale(${1 - 0.12 * sin})`;
              radius = 46 * sin;
            }
          }
        } else if (j === f.index + 1 && T > 0) {
          visible = true;
          if (f.exit === 'unlock') {
            transform = `scale(${1.08 - 0.08 * T})`;
            opacity = 0.3 + 0.7 * T;
          } else if (f.exit === 'open') {
            origin = `${tap.x * 100}% ${tap.y * 100}%`;
            transform = `scale(${0.16 + 0.84 * T})`;
            opacity = Math.min(1, T * 3);
            radius = 60 * (1 - T);
            z = 2;
          } else if (f.exit === 'switch') {
            transform = `translate3d(${(1 - T) * 106}%, 0, 0) scale(${1 - 0.12 * sin})`;
            radius = 46 * sin;
          }
        }
        el.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) return;
        el.style.transform = transform;
        el.style.opacity = String(opacity);
        el.style.zIndex = String(z);
        el.style.transformOrigin = origin;
        el.style.borderRadius = `${radius}px`;
        const content = el.querySelector<HTMLElement>('[data-scroll]');
        const view = el.querySelector<HTMLElement>('[data-viewport]');
        if (content && view) {
          const max = Math.max(0, content.offsetHeight - view.offsetHeight);
          content.style.transform = `translate3d(0, ${-scroll * max}px, 0)`;
        }
      });

      // Thumb, with a slow idle sway while hovering.
      const h3 = hand.current;
      if (h3 && onScreen) {
        if (laidOut !== h3) {
          h3.layout({ w: size.w, h: size.h, bezel: size.bezel, sw: size.sw, sh: size.sh, ...handBox });
          laidOut = h3;
        }
        const lift = 1 - f.press;
        const t = time / 1000;
        h3.update(
          f.thumb.x + Math.sin(t * 1.3) * 0.008 * lift,
          f.thumb.y + Math.cos(t * 1.1) * 0.006 * lift,
          f.press,
          REST,
        );
      }

      const r = ripple.current;
      if (r) {
        r.style.opacity = f.press > 0.05 ? String(f.press * 0.85) : '0';
        r.style.transform = `translate(${f.thumb.x * SCREEN_W - 24}px, ${f.thumb.y * size.logicalH - 24}px) scale(${0.7 + 0.3 * f.press})`;
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollYProgress, size]);

  const ch = chapters[index];

  return (
    <section id="story" ref={sectionRef} className="relative" style={{ height: `${timeline.total + 100}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ambient glow that follows the open app */}
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div
          className="pointer-events-none absolute right-[-10%] top-[10%] h-[70vh] w-[70vh] rounded-full opacity-25 blur-[120px] transition-colors duration-700 lg:right-[5%]"
          style={{ background: `color-mix(in oklab, ${ch.glow} 55%, var(--color-accent))` }}
        />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[50vh] w-[50vh] rounded-full bg-accent-2/10 blur-[140px]" />

        <div className="relative mx-auto flex h-full max-w-6xl flex-col px-5 pt-[76px] lg:flex-row lg:items-center lg:gap-24 lg:px-8 lg:pt-10">
          {/* captions */}
          <div className="relative z-10 min-h-0 flex-1 lg:max-w-[500px]">
            {/* Keyed remount: fast nav jumps skip through chapters without queueing exits. */}
            <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent lg:text-xs">{ch.eyebrow}</p>
                <h2
                  className={`mt-2 font-display font-extrabold leading-[1.08] tracking-tight lg:mt-4 ${
                    index === 0 ? 'text-[1.85rem] sm:text-5xl lg:text-[3.6rem]' : 'text-[1.6rem] sm:text-4xl lg:text-[2.9rem]'
                  }`}
                >
                  {ch.title}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-muted sm:text-[16px] lg:mt-5 lg:text-lg">{ch.lead}</p>
                {ch.more && <div className="mt-6 hidden lg:block">{ch.more}</div>}
                {ch.link && (
                  <a
                    href={ch.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 hidden items-center gap-1.5 text-sm font-semibold text-accent hover:text-fg lg:inline-flex"
                  >
                    Open on {ch.link.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {(index === 0 || ch.exit === 'end') && (
                  <div className="mt-4 flex flex-wrap gap-2.5 lg:mt-8 lg:gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-base transition hover:-translate-y-0.5 hover:bg-fg/85 lg:px-5 lg:py-3"
                    >
                      <Mail className="h-4 w-4" /> Email me
                    </a>
                    <a
                      href={profile.resume}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-ink/10 bg-surface-2/80 px-4 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent lg:py-3"
                    >
                      <FileText className="h-4 w-4" /> Resume
                    </a>
                  </div>
                )}
                {index === 0 && (
                  <p className="mt-10 hidden items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-subtle lg:flex">
                    <Mouse className="h-4 w-4 animate-bounce" /> This site is a phone. Scroll, and my thumb drives.
                  </p>
                )}
              </motion.div>
          </div>

          {/* phone + hand */}
          <div className="relative flex shrink-0 justify-center pb-[2vh] lg:mr-[9%] lg:pb-0">
            <div className="relative -translate-x-[6%] lg:translate-x-0" style={{ width: size.w, height: size.h }}>
              <div
                className="phone-frame absolute inset-0"
                style={{ borderRadius: size.w * 0.15, padding: size.bezel }}
              >
                <span className="phone-btn" style={{ right: -3, top: size.h * 0.2, height: size.h * 0.07 }} />
                <span className="phone-btn" style={{ right: -3, top: size.h * 0.3, height: size.h * 0.12 }} />
                <div
                  className="relative h-full w-full overflow-hidden bg-black"
                  style={{ borderRadius: size.w * 0.12 }}
                >
                  <div
                    className="absolute left-0 top-0 origin-top-left"
                    style={{ width: SCREEN_W, height: size.logicalH, transform: `scale(${size.k})` }}
                  >
                    {chapters.map((c, i) => (
                      <div
                        key={c.id}
                        ref={(el) => {
                          slots.current[i] = el;
                        }}
                        className="absolute inset-0 overflow-hidden will-change-transform"
                        style={{ visibility: i === 0 ? 'visible' : 'hidden' }}
                        aria-hidden={i !== index}
                      >
                        {c.screen}
                      </div>
                    ))}
                    <div
                      ref={ripple}
                      className="pointer-events-none absolute left-0 top-0 z-40 h-[48px] w-[48px] rounded-full border-2 border-white/80 bg-white/35 opacity-0 shadow-[0_0_12px_rgba(255,255,255,.5)]"
                    />
                    {/* punch-hole camera */}
                    <span className="absolute left-1/2 top-[14px] z-50 h-[13px] w-[13px] -translate-x-1/2 rounded-full bg-black ring-2 ring-[#1a1d24]" />
                  </div>
                  <div className="phone-glare pointer-events-none absolute inset-0 z-50" />
                </div>
              </div>
              <canvas
                ref={handCanvas}
                aria-hidden="true"
                className="pointer-events-none absolute z-10 opacity-0 transition-opacity duration-700"
                style={{ left: handBox.left, top: handBox.top, width: handBox.cw, height: handBox.ch }}
              />
            </div>
          </div>
        </div>

        {/* progress rail */}
        <nav className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 xl:flex" aria-label="Chapters">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              onClick={() => jumpTo(c.id)}
              className="group flex cursor-pointer items-center justify-end gap-3"
              aria-label={c.label}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-subtle opacity-0 transition group-hover:opacity-100">
                {c.label}
              </span>
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-accent' : i < index ? 'w-1.5 bg-ink/40' : 'w-1.5 bg-ink/15'
                }`}
              />
            </button>
          ))}
        </nav>
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-ink/5 lg:hidden">
          <div ref={progressBar} className="h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  );
}
