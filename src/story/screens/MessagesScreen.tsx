import type { ReactNode } from 'react';
import { ChevronLeft, FileText, Mail, Phone, Send, Video } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../../components/BrandIcons';
import { profile } from '../../data';
import { Img, Shell } from './kit';

const actions = [
  { label: 'Email', sub: profile.email, href: `mailto:${profile.email}`, icon: Mail, bg: '#2563eb' },
  { label: 'Call or WhatsApp', sub: profile.phone, href: profile.phoneHref, icon: Phone, bg: '#16a34a' },
  { label: 'LinkedIn', sub: 'in/joy-sarkar', href: profile.linkedin, icon: LinkedInIcon, bg: '#0a66c2' },
  { label: 'GitHub', sub: '@joysarkar18', href: profile.github, icon: GitHubIcon, bg: '#111827' },
  { label: 'Resume (PDF)', sub: 'Updated 2026', href: profile.resume, icon: FileText, bg: '#dc2626' },
];

const Bubble = ({ children }: { children: ReactNode }) => (
  <div className="max-w-[285px] self-start rounded-[20px] rounded-bl-[6px] bg-[#e9e9eb] px-[14px] py-[9px] text-[15px] leading-[1.4] text-[#0b1220]">{children}</div>
);

export default function MessagesScreen() {
  return (
    <Shell
      tone="light"
      background="#ffffff"
      statusBg="#f7f7f8"
      overlay={
        <>
          <div className="absolute inset-x-0 top-[46px] z-20 flex items-center gap-[8px] border-b border-black/5 bg-[#f7f7f8]/95 px-[12px] pb-[10px] backdrop-blur">
            <ChevronLeft className="h-[24px] w-[24px] text-[#2563eb]" />
            <Img src={profile.avatar} className="h-[38px] w-[38px] rounded-full object-cover" />
            <div>
              <p className="text-[15px] font-semibold leading-tight text-[#0b1220]">{profile.name}</p>
              <p className="text-[12px] text-[#16a34a]">Active now</p>
            </div>
            <span className="ml-auto flex gap-[16px] text-[#2563eb]">
              <Video className="h-[22px] w-[22px]" />
              <Phone className="h-[20px] w-[20px]" />
            </span>
          </div>
          <a
            href={`mailto:${profile.email}?subject=Hi%20Joy`}
            className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-[8px] border-t border-black/5 bg-[#f7f7f8] px-[12px] pb-[30px] pt-[10px]"
          >
            <span className="flex-1 rounded-full border border-black/10 bg-white px-[14px] py-[9px] text-[15px] text-[#9ca3af]">Write to Joy…</span>
            <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#2563eb] text-white">
              <Send className="h-[17px] w-[17px]" />
            </span>
          </a>
        </>
      }
    >
      <div className="flex flex-col gap-[8px] px-[14px] pb-[110px] pt-[118px]">
        <p className="self-center text-[12px] text-[#9ca3af]">Today</p>
        <Bubble>Hey 👋 thanks for scrolling all the way here!</Bubble>
        <Bubble>I’m looking for a senior mobile role building AI products. Android, iOS, Flutter, voice: happy to go deep on any of it.</Bubble>
        <Bubble>Fastest ways to reach me 👇</Bubble>
        <div className="mt-[4px] flex flex-col overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-[0_6px_20px_rgba(15,23,42,.08)]">
          {actions.map((a, i) => (
            <a
              key={a.label}
              href={a.href}
              target={a.href.startsWith('http') || a.href.endsWith('.pdf') ? '_blank' : undefined}
              rel="noreferrer"
              className={`flex items-center gap-[12px] px-[14px] py-[11px] ${i ? 'border-t border-black/5' : ''}`}
            >
              <span className="grid h-[36px] w-[36px] place-items-center rounded-[11px] text-white" style={{ background: a.bg }}>
                <a.icon className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-[#0b1220]">{a.label}</span>
                <span className="block truncate text-[12.5px] text-[#6b7280]">{a.sub}</span>
              </span>
            </a>
          ))}
        </div>
        <div className="mt-[6px] max-w-[260px] self-end rounded-[20px] rounded-br-[6px] bg-[#2563eb] px-[14px] py-[9px] text-[15px] text-white">
          Let’s talk! 🚀
        </div>
      </div>
    </Shell>
  );
}
