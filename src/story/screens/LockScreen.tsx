import { ChevronUp, Flashlight, Camera, Lock } from 'lucide-react';
import { profile } from '../../data';
import { Img, StatusBar, useClock, timeText } from './kit';

const notes = [
  {
    icon: '/icons/cabswale-partner.png',
    app: 'CabsWale Partner',
    when: 'now',
    title: 'Milestone unlocked 🎉',
    body: '500,000+ downloads · 20,000+ drivers on the app every day',
  },
  {
    icon: null,
    app: 'Crashlytics',
    when: '2m ago',
    title: '99.8% crash-free users',
    body: 'Stability goal met across Android and iOS this week.',
  },
  {
    icon: '/icons/raahi.png',
    app: 'Raahi AI',
    when: '5m ago',
    title: 'Hello! I’m Raahi 👋',
    body: 'How can I help you today?',
  },
];

export default function LockScreen() {
  const now = useClock();
  const date = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
  return (
    <div className="absolute inset-0 overflow-hidden bg-black text-white">
      <Img src={profile.photo} alt="Joy Sarkar" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '46% 40%' }} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.55)_0%,rgba(0,0,0,.05)_32%,rgba(0,0,0,.1)_52%,rgba(0,0,0,.78)_100%)]" />
      <StatusBar tone="dark" />

      <div className="relative flex flex-col items-center pt-[64px]">
        <Lock className="h-[18px] w-[18px] opacity-90" strokeWidth={2.4} />
        <p className="mt-[8px] text-[17px] font-medium opacity-90">{date}</p>
        <p className="font-display text-[96px] font-semibold leading-[1] tracking-[-0.03em] tabular-nums">{timeText(now)}</p>
        <p className="mt-[10px] rounded-full bg-white/15 px-[12px] py-[4px] text-[13px] font-medium backdrop-blur-md">
          {profile.name} · {profile.role}
        </p>
      </div>

      <div className="absolute inset-x-[12px] bottom-[128px] flex flex-col gap-[8px]">
        {notes.map((n) => (
          <div key={n.app} className="rounded-[22px] bg-[rgba(30,30,40,.55)] px-[14px] py-[12px] backdrop-blur-xl">
            <div className="flex items-center gap-[8px] text-[12px] text-white/70">
              {n.icon ? (
                <Img src={n.icon} className="h-[20px] w-[20px] rounded-[6px] object-cover" />
              ) : (
                <span className="grid h-[20px] w-[20px] place-items-center rounded-[6px] bg-[#ffca28] text-[11px]">🔥</span>
              )}
              <span className="font-semibold uppercase tracking-wide">{n.app}</span>
              <span className="ml-auto">{n.when}</span>
            </div>
            <p className="mt-[6px] text-[15px] font-semibold leading-tight">{n.title}</p>
            <p className="mt-[2px] text-[14px] leading-snug text-white/80">{n.body}</p>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-[44px] bottom-[50px] flex items-center justify-between">
        <span className="grid h-[50px] w-[50px] place-items-center rounded-full bg-white/15 backdrop-blur-md">
          <Flashlight className="h-[22px] w-[22px]" />
        </span>
        <span className="flex flex-col items-center text-[13px] font-medium text-white/85">
          <ChevronUp className="lock-bob h-[20px] w-[20px]" />
          Swipe up to open
        </span>
        <span className="grid h-[50px] w-[50px] place-items-center rounded-full bg-white/15 backdrop-blur-md">
          <Camera className="h-[22px] w-[22px]" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-[8px] flex justify-center">
        <span className="h-[5px] w-[134px] rounded-full bg-white/90" />
      </div>
    </div>
  );
}
