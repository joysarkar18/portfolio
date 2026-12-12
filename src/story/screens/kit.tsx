import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

/** Logical width every screen is designed at; the phone scales it to fit. */
export const SCREEN_W = 390;

export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function timeText(d: Date) {
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function StatusBar({ tone }: { tone: 'light' | 'dark' }) {
  const now = useClock();
  const c = tone === 'dark' ? '#fff' : '#0b1220';
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[46px] items-center justify-between px-[30px] pt-[4px] text-[15px] font-semibold"
      style={{ color: c, fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      <span className="tabular-nums">{timeText(now)}</span>
      <span className="flex items-center gap-[6px]">
        <svg width="18" height="12" viewBox="0 0 18 12" fill={c} aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={c} aria-hidden="true">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .3 10.6 10.6 0 0 0 .7 3.2L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.7c1.3 0 2.5.5 3.4 1.3l1.3-1.4A6.8 6.8 0 0 0 8 4a6.8 6.8 0 0 0-4.7 1.8l1.3 1.4A4.9 4.9 0 0 1 8 5.9Zm0 3.6c.5 0 1 .2 1.3.5L8 11.6 6.7 10c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <span className="relative ml-[2px] inline-block h-[12px] w-[25px] rounded-[4px] border" style={{ borderColor: c, opacity: 0.95 }}>
          <span className="absolute inset-[1.5px] right-[5px] rounded-[2px]" style={{ background: c }} />
          <span className="absolute -right-[3px] top-[3.5px] h-[4px] w-[1.5px] rounded-r" style={{ background: c }} />
        </span>
      </span>
    </div>
  );
}

export function GestureBar({ tone }: { tone: 'light' | 'dark' }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[8px] z-30 flex justify-center">
      <span
        className="h-[5px] w-[134px] rounded-full"
        style={{ background: tone === 'dark' ? 'rgba(255,255,255,.85)' : 'rgba(10,15,30,.85)' }}
      />
    </div>
  );
}

type ShellProps = {
  tone: 'light' | 'dark';
  background: string;
  children: ReactNode;
  /** Pinned UI above the scrolling content (app bars, bottom navs, input bars). */
  overlay?: ReactNode;
  className?: string;
  style?: CSSProperties;
  statusBg?: string;
};

/**
 * One app screen. The element marked data-scroll is translated by the
 * story engine to fake the content being scrolled by the thumb.
 */
export function Shell({ tone, background, children, overlay, className = '', style, statusBg }: ShellProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ background, ...style }}>
      <div data-viewport className="absolute inset-0 overflow-hidden">
        <div data-scroll className="will-change-transform">
          {children}
        </div>
      </div>
      {statusBg && <div className="absolute inset-x-0 top-0 z-20 h-[46px]" style={{ background: statusBg }} />}
      {overlay}
      <StatusBar tone={tone} />
      <GestureBar tone={tone} />
    </div>
  );
}

export function Img({ src, alt = '', className = '', style }: { src: string; alt?: string; className?: string; style?: CSSProperties }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className={className} style={style} />;
}

/** Simple Icons logo from the public CDN, tinted. */
export function BrandLogo({ slug, color = 'ffffff', size = 16 }: { slug: string; color?: string; size?: number }) {
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/${color}`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      draggable={false}
      onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')}
    />
  );
}
