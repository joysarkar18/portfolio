import { BadgeCheck, Bot, FileText, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react';
import { education, profile, stats } from '../../data';
import { Img, Shell } from './kit';

export default function ProfileScreen() {
  return (
    <Shell tone="dark" background="#0b0f1a">
      <div className="relative h-[330px]">
        <Img src={profile.photo} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '50% 32%' }} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,15,26,.2)_0%,rgba(11,15,26,0)_45%,#0b0f1a_100%)]" />
      </div>

      <div className="relative -mt-[64px] px-[20px] pb-[60px] text-white">
        <div className="flex items-end gap-[14px]">
          <Img src={profile.avatar} alt="" className="h-[84px] w-[84px] rounded-full border-[3px] border-[#0b0f1a] object-cover" />
          <span className="mb-[6px] inline-flex items-center gap-[6px] rounded-full bg-emerald-400/15 px-[10px] py-[5px] text-[12px] font-semibold text-emerald-300">
            <span className="h-[7px] w-[7px] rounded-full bg-emerald-400" /> Open to work
          </span>
        </div>
        <h3 className="mt-[12px] flex items-center gap-[6px] font-display text-[27px] font-bold leading-tight">
          {profile.name} <BadgeCheck className="h-[22px] w-[22px] text-sky-400" />
        </h3>
        <p className="text-[15px] text-white/80">{profile.role} · Lead mobile engineer at CabsWale</p>
        <p className="mt-[4px] flex items-center gap-[4px] text-[13px] text-white/55">
          <MapPin className="h-[14px] w-[14px]" /> {profile.location}
        </p>

        <div className="mt-[16px] grid grid-cols-2 gap-[10px]">
          <a href={`mailto:${profile.email}`} className="flex items-center justify-center gap-[6px] rounded-[14px] bg-white py-[11px] text-[14px] font-semibold text-[#0b0f1a]">
            <Mail className="h-[16px] w-[16px]" /> Message
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-[6px] rounded-[14px] bg-white/10 py-[11px] text-[14px] font-semibold">
            <FileText className="h-[16px] w-[16px]" /> Resume
          </a>
        </div>

        <div className="mt-[18px] grid grid-cols-4 rounded-[18px] bg-white/[.06] py-[12px] text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-[18px] font-bold">{s.value}</p>
              <p className="text-[10px] uppercase tracking-wide text-white/55">{s.label}</p>
            </div>
          ))}
        </div>

        <p className="mt-[22px] text-[12px] font-semibold uppercase tracking-[.14em] text-white/45">About</p>
        <p className="mt-[6px] text-[15px] leading-[1.55] text-white/85">{profile.summary}</p>

        <div className="mt-[16px] rounded-[18px] border border-violet-400/25 bg-violet-500/10 p-[14px]">
          <p className="flex items-center gap-[6px] text-[13px] font-semibold text-violet-300">
            <Sparkles className="h-[15px] w-[15px]" /> Looking for
          </p>
          <p className="mt-[4px] text-[15px] font-medium">{profile.seeking}</p>
        </div>

        <div className="mt-[12px] rounded-[18px] bg-white/[.06] p-[14px]">
          <p className="flex items-center gap-[6px] text-[13px] font-semibold text-sky-300">
            <GraduationCap className="h-[16px] w-[16px]" /> Education
          </p>
          <p className="mt-[4px] text-[15px] font-medium leading-snug">{education.degree}</p>
          <p className="text-[13px] text-white/60">{education.school}</p>
          <p className="mt-[4px] text-[13px] text-white/60">
            {education.period} · {education.grade}
          </p>
        </div>

        <div className="mt-[12px] rounded-[18px] bg-white/[.06] p-[14px]">
          <p className="flex items-center gap-[6px] text-[13px] font-semibold text-amber-300">
            <Bot className="h-[16px] w-[16px]" /> How I work
          </p>
          <p className="mt-[4px] text-[14px] leading-snug text-white/80">
            Claude and other coding agents are part of my daily loop for building, debugging and code review.
          </p>
        </div>
      </div>
    </Shell>
  );
}
