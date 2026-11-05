import { marquee } from '../data';

export default function Marquee() {
  const items = [...marquee, ...marquee];

  return (
    <div className="relative border-y border-white/8 bg-surface/50 py-3.5 backdrop-blur-sm overflow-hidden">
      {/* Edge gradient fades for seamless appearance */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-base to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-base to-transparent" />

      {/* Marquee track with hover pause */}
      <div className="flex w-max animate-marquee items-center gap-4 whitespace-nowrap hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/6 bg-surface-2/60 px-3.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-sky/40 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky" />
            <span className="font-mono text-[12px]">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
