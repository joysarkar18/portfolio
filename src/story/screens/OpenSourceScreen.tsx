import { ExternalLink, Package, ThumbsUp, Trophy } from 'lucide-react';
import { achievements, packages } from '../../data';
import { Shell } from './kit';

export default function OpenSourceScreen() {
  return (
    <Shell tone="dark" background="#0f1b2d" statusBg="#0f1b2d">
      <div className="px-[18px] pb-[60px] pt-[62px] text-white">
        <p className="flex items-center gap-[8px] text-[14px] font-semibold text-sky-300">
          <Package className="h-[18px] w-[18px]" /> pub.dev · joysarkar
        </p>
        <h3 className="mt-[4px] font-display text-[28px] font-bold leading-tight">Open source</h3>

        {/* A live glassmorphism demo: what the glossy package renders. */}
        <div className="relative mt-[16px] h-[170px] overflow-hidden rounded-[24px] bg-[#0b1220]">
          <span className="blob absolute -left-[30px] -top-[20px] h-[140px] w-[140px] rounded-full bg-[#38bdf8]" />
          <span className="blob absolute right-[-20px] top-[30px] h-[130px] w-[130px] rounded-full bg-[#a78bfa] [animation-delay:-3s]" />
          <span className="blob absolute bottom-[-50px] left-[110px] h-[120px] w-[120px] rounded-full bg-[#f472b6] [animation-delay:-6s]" />
          <div className="absolute inset-[22px] rounded-[20px] border border-white/30 bg-white/10 p-[16px] backdrop-blur-xl">
            <p className="font-mono text-[12px] text-white/70">GlossyContainer(</p>
            <p className="pl-[14px] font-mono text-[12px] text-white/70">blur: 20, opacity: 0.1,</p>
            <p className="font-mono text-[12px] text-white/70">)</p>
            <p className="mt-[10px] text-[17px] font-semibold">Frosted glass, one widget.</p>
          </div>
        </div>

        <div className="mt-[14px] flex flex-col gap-[10px]">
          {packages.map((p) => (
            <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="block rounded-[18px] border border-white/10 bg-white/[.05] p-[14px]">
              <p className="flex items-center justify-between font-mono text-[18px] font-semibold text-sky-300">
                {p.name}
                <ExternalLink className="h-[16px] w-[16px] text-white/40" />
              </p>
              <p className="mt-[4px] text-[14px] leading-snug text-white/85">{p.description}</p>
              <p className="mt-[8px] flex items-center gap-[6px] text-[12px] text-white/50">
                <ThumbsUp className="h-[13px] w-[13px]" /> {p.meta}
              </p>
            </a>
          ))}
        </div>

        <p className="mt-[22px] flex items-center gap-[6px] text-[12px] font-semibold uppercase tracking-[.14em] text-white/45">
          <Trophy className="h-[14px] w-[14px]" /> Achievements
        </p>
        <div className="mt-[8px] grid grid-cols-2 gap-[10px]">
          {achievements.map((a, i) => (
            <div key={a.label} className={`rounded-[18px] bg-white/[.06] p-[14px] ${i === 0 ? 'col-span-2 bg-[linear-gradient(135deg,rgba(56,189,248,.18),rgba(167,139,250,.18))]' : ''}`}>
              <p className="font-display text-[26px] font-bold leading-none">{a.value}</p>
              <p className="mt-[4px] text-[13px] text-white/60">{a.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}
