import type { ReactNode } from 'react';
import { Briefcase, FileText, Mail, MessageCircle, Package, Phone, Terminal } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../../components/BrandIcons';
import { profile, stats } from '../../data';
import { GestureBar, Img, StatusBar, useClock } from './kit';

type Tile = { label: string; node: ReactNode; bg: string; tap?: boolean };

const iconCls = 'h-[30px] w-[30px] text-white';

const grid: Tile[] = [
  { label: 'Career', node: <Briefcase className={iconCls} />, bg: 'linear-gradient(135deg,#fb923c,#ea580c)' },
  { label: 'Raahi AI', node: <Img src="/icons/raahi.png" className="h-full w-full object-cover" />, bg: '#fff' },
  { label: 'Partner', node: <Img src="/icons/cabswale-partner.png" className="h-full w-full object-cover" />, bg: '#0b1b4d' },
  {
    label: 'CabsWale',
    node: <Img src="/icons/cabswale.png" className="w-[86%] object-contain" />,
    bg: 'linear-gradient(135deg,#1e2a78,#0f1650)',
  },
  { label: 'InstaTax', node: <Img src="/icons/border-tax.png" className="h-full w-full object-cover" />, bg: '#fff' },
  { label: 'Bornomala', node: <Img src="/icons/bornomala.png" className="h-full w-full object-cover" />, bg: '#fff' },
  { label: 'Forms24', node: <Img src="/icons/forms24.png" className="h-full w-full object-cover" />, bg: '#fff' },
  { label: 'pub.dev', node: <Package className={iconCls} />, bg: 'linear-gradient(135deg,#0175c2,#13b9fd)' },
  { label: 'Doctor', node: <Terminal className={iconCls} />, bg: 'linear-gradient(135deg,#1f2937,#0b1220)' },
  // Third row, second column: comfortably inside a right thumb's reach.
  { label: 'Profile', node: <Img src={profile.avatar} className="h-full w-full object-cover" />, bg: '#222', tap: true },
  { label: 'GitHub', node: <GitHubIcon className={iconCls} />, bg: '#0d1117' },
  { label: 'Resume', node: <FileText className={iconCls} />, bg: 'linear-gradient(135deg,#f87171,#dc2626)' },
];

const dock: Tile[] = [
  { label: 'Phone', node: <Phone className={iconCls} />, bg: 'linear-gradient(135deg,#4ade80,#16a34a)' },
  { label: 'Mail', node: <Mail className={iconCls} />, bg: 'linear-gradient(135deg,#60a5fa,#2563eb)' },
  { label: 'Messages', node: <MessageCircle className={iconCls} />, bg: 'linear-gradient(135deg,#4ade80,#16a34a)' },
  { label: 'LinkedIn', node: <LinkedInIcon className={iconCls} />, bg: '#0a66c2' },
];

function AppIcon({ t, showLabel = true }: { t: Tile; showLabel?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-[6px]">
      <span
        data-tap={t.tap ? '' : undefined}
        className={`grid h-[62px] w-[62px] place-items-center overflow-hidden rounded-[17px] shadow-[0_6px_16px_rgba(0,0,0,.35)] ${t.tap ? "ring-2 ring-white/70" : ""}`}
        style={{ background: t.bg }}
      >
        {t.node}
      </span>
      {showLabel && <span className="text-[12px] font-medium text-white/95 [text-shadow:0_1px_3px_rgba(0,0,0,.5)]">{t.label}</span>}
    </div>
  );
}

export default function HomeScreen() {
  const now = useClock();
  return (
    <div
      className="absolute inset-0 overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(120% 70% at 15% 10%, #2a4bd7 0%, transparent 55%), radial-gradient(90% 60% at 100% 60%, #7c3aed 0%, transparent 60%), radial-gradient(80% 50% at 0% 100%, #0ea5e9 0%, transparent 60%), #0b1023',
      }}
    >
      <StatusBar tone="dark" />
      <div className="px-[22px] pt-[62px]">
        <div className="grid grid-cols-2 gap-[14px]">
          <div className="rounded-[22px] bg-white/12 p-[14px] backdrop-blur-xl">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-white/70">
              {now.toLocaleDateString([], { weekday: 'long' })}
            </p>
            <p className="font-display text-[40px] font-bold leading-none">{now.getDate()}</p>
            <p className="mt-[10px] text-[12px] leading-snug text-white/80">
              Shipping Flutter apps from <b>{profile.location}</b>
            </p>
          </div>
          <div className="rounded-[22px] bg-white/12 p-[12px] backdrop-blur-xl">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">Live stats</p>
            <div className="mt-[6px] grid grid-cols-2 gap-x-[8px] gap-y-[6px]">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-[17px] font-bold leading-none">{s.value}</p>
                  <p className="text-[10px] text-white/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[26px] grid grid-cols-4 gap-y-[20px]">
          {grid.map((t) => (
            <AppIcon key={t.label} t={t} />
          ))}
        </div>

        <div className="mt-[24px] flex justify-center gap-[6px]">
          <span className="h-[7px] w-[7px] rounded-full bg-white" />
          <span className="h-[7px] w-[7px] rounded-full bg-white/40" />
        </div>
      </div>

      <div className="absolute inset-x-[14px] bottom-[26px] grid grid-cols-4 rounded-[30px] bg-white/15 px-[10px] py-[12px] backdrop-blur-xl">
        {dock.map((t) => (
          <AppIcon key={t.label} t={t} showLabel={false} />
        ))}
      </div>
      <GestureBar tone="dark" />
    </div>
  );
}
