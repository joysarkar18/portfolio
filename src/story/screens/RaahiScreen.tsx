import type { ReactNode } from 'react';
import { AudioLines, Brain, ChevronLeft, MapPin, Mic, Radio, ShieldCheck, Volume2 } from 'lucide-react';
import { Img, Shell } from './kit';

function Wave({ bars = 22, color = '#fff' }: { bars?: number; color?: string }) {
  return (
    <span className="flex h-[22px] items-center gap-[2.5px]">
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="wave-bar w-[3px] rounded-full"
          style={{ background: color, animationDelay: `${(i * 97) % 900}ms`, height: `${30 + ((i * 37) % 70)}%` }}
        />
      ))}
    </span>
  );
}

const Raahi = ({ children }: { children: ReactNode }) => (
  <div className="flex items-end gap-[8px]">
    <Img src="/icons/raahi.png" className="h-[30px] w-[30px] shrink-0 rounded-full bg-white object-cover" />
    <div className="max-w-[270px] rounded-[18px] rounded-bl-[6px] bg-white/10 px-[13px] py-[10px] text-[14.5px] leading-[1.4]">{children}</div>
  </div>
);

const Driver = ({ children, voice }: { children: ReactNode; voice?: boolean }) => (
  <div className="flex flex-col items-end gap-[4px]">
    <div className="max-w-[270px] rounded-[18px] rounded-br-[6px] bg-[linear-gradient(135deg,#7c3aed,#4f46e5)] px-[13px] py-[10px] text-[14.5px] leading-[1.4]">
      {voice && (
        <span className="mb-[6px] flex items-center gap-[8px]">
          <Mic className="h-[15px] w-[15px]" /> <Wave bars={16} />
        </span>
      )}
      {children}
    </div>
    {voice && <span className="text-[11px] text-white/45">Speech-to-text · Hindi</span>}
  </div>
);

const pipeline = [
  { icon: Mic, label: 'Driver speaks' },
  { icon: AudioLines, label: 'Speech-to-text' },
  { icon: Brain, label: 'LLM-backed APIs' },
  { icon: Volume2, label: 'Open-source TTS' },
  { icon: Radio, label: 'LiveKit / WebRTC' },
];

export default function RaahiScreen() {
  return (
    <Shell
      tone="dark"
      background="radial-gradient(120% 50% at 50% 0%, #3b1d8f 0%, #140b33 55%, #0a0618 100%)"
      overlay={
        <>
          <div className="absolute inset-x-0 top-0 z-20 h-[124px] bg-[linear-gradient(180deg,#2a1468_0%,#2a1468_78%,rgba(42,20,104,0))]" />
          <div className="absolute inset-x-0 top-[48px] z-20 flex items-center gap-[10px] px-[14px] text-white">
            <ChevronLeft className="h-[22px] w-[22px]" />
            <Img src="/icons/raahi.png" className="h-[38px] w-[38px] rounded-full bg-white object-cover" />
            <div>
              <p className="text-[16px] font-semibold leading-tight">Raahi</p>
              <p className="flex items-center gap-[5px] text-[12px] text-emerald-300">
                <span className="h-[6px] w-[6px] rounded-full bg-emerald-400" /> Listening · LiveKit room
              </p>
            </div>
            <span className="ml-auto rounded-full bg-white/10 px-[8px] py-[3px] text-[11px] text-white/70">Demo</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-[linear-gradient(0deg,#0a0618_60%,transparent)] pb-[34px] pt-[30px]">
            <span className="relative grid h-[66px] w-[66px] place-items-center rounded-full bg-[linear-gradient(135deg,#a78bfa,#6366f1)] shadow-[0_0_40px_rgba(139,92,246,.6)]">
              <span className="mic-ring absolute inset-0 rounded-full border-2 border-violet-300/60" />
              <span className="mic-ring absolute inset-0 rounded-full border-2 border-violet-300/60 [animation-delay:1s]" />
              <Mic className="h-[28px] w-[28px] text-white" />
            </span>
            <span className="mt-[10px] text-[12px] text-white/60">Tap and speak in any language</span>
          </div>
        </>
      }
    >
      <div className="flex flex-col gap-[14px] px-[14px] pb-[150px] pt-[132px] text-white">
        <Raahi>Hello! I’m Raahi. How can I help you today?</Raahi>
        <Driver voice>“Kal Delhi se Jaipur ki duty chahiye”</Driver>
        <Raahi>
          Found <b>3 duties</b> from Delhi → Jaipur for tomorrow.
          <span className="mt-[8px] flex flex-col gap-[6px]">
            {['Sedan · 7:00 AM', 'SUV · 9:30 AM', 'Sedan · 1:15 PM'].map((d) => (
              <span key={d} className="flex items-center justify-between rounded-[12px] bg-white/10 px-[10px] py-[7px] text-[13px]">
                <span className="flex items-center gap-[6px]">
                  <MapPin className="h-[13px] w-[13px] text-violet-300" /> {d}
                </span>
                <span className="rounded-full bg-violet-400/25 px-[8px] py-[2px] text-[11px] font-semibold text-violet-200">View</span>
              </span>
            ))}
          </span>
        </Raahi>
        <Driver voice>“Ye customer verified hai?”</Driver>
        <Raahi>
          <span className="flex items-center gap-[6px] font-semibold text-emerald-300">
            <ShieldCheck className="h-[16px] w-[16px]" /> Fraud check passed
          </span>
          Verified profile, no flags on this booking.
        </Raahi>

        <div className="mt-[6px] rounded-[20px] border border-white/10 bg-white/[.05] p-[14px]">
          <p className="text-[12px] font-semibold uppercase tracking-[.14em] text-white/50">Under the hood</p>
          <div className="mt-[10px] flex flex-col gap-[8px]">
            {pipeline.map((s, i) => (
              <div key={s.label} className="flex items-center gap-[10px]">
                <span className="grid h-[32px] w-[32px] place-items-center rounded-[10px] bg-violet-500/20 text-violet-200">
                  <s.icon className="h-[16px] w-[16px]" />
                </span>
                <span className="text-[14px]">{s.label}</span>
                <span className="ml-auto font-mono text-[11px] text-white/35">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
