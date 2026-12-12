import { ArrowLeft, Check, MoreVertical, Search } from 'lucide-react';
import type { App } from '../../data';
import { Img, Shell } from './kit';

export default function StoreScreen({ app }: { app: App }) {
  return (
    <Shell
      tone="light"
      background="#ffffff"
      statusBg="#ffffff"
      overlay={
        <div className="absolute inset-x-0 top-[46px] z-20 flex items-center justify-between bg-white px-[16px] pb-[10px] text-[#1f2937]">
          <ArrowLeft className="h-[22px] w-[22px]" />
          <span className="flex gap-[18px]">
            <Search className="h-[21px] w-[21px]" />
            <MoreVertical className="h-[21px] w-[21px]" />
          </span>
        </div>
      }
    >
      <div className="pb-[60px] pt-[90px] text-[#1f2937]">
        <div className="flex gap-[16px] px-[20px]">
          <span className="grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-[18px] border border-black/5 shadow-[0_2px_8px_rgba(0,0,0,.12)]" style={{ background: app.iconWide ? '#0f1650' : '#fff' }}>
            <Img src={app.icon} alt="" className={app.iconWide ? 'w-[88%] object-contain' : 'h-full w-full object-cover'} />
          </span>
          <div className="min-w-0 pt-[2px]">
            <p className="text-[21px] font-semibold leading-[1.2]">{app.name}</p>
            <p className="mt-[2px] text-[14px] font-medium" style={{ color: app.accent }}>
              {app.publisher}
            </p>
            <p className="text-[12px] text-[#6b7280]">Built by Joy Sarkar</p>
          </div>
        </div>

        <div className="mt-[18px] flex px-[8px]">
          {app.metrics.map((m, i) => (
            <div key={m.label} className={`flex-1 text-center ${i ? 'border-l border-[#e5e7eb]' : ''}`}>
              <p className="text-[15px] font-semibold">{m.value}</p>
              <p className="text-[12px] text-[#6b7280]">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-[18px] px-[20px]">
          <a
            href={app.link.href}
            target="_blank"
            rel="noreferrer"
            className="block rounded-[22px] py-[11px] text-center text-[15px] font-semibold text-white"
            style={{ background: app.accent }}
          >
            Open on {app.link.label}
          </a>
        </div>

        <div className="no-scrollbar mt-[20px] flex gap-[10px] overflow-x-auto px-[20px]">
          {app.gallery.map((src) => (
            <Img
              key={src}
              src={src}
              alt={`${app.name} screenshot`}
              className="h-[300px] w-auto shrink-0 rounded-[14px] border border-black/5 object-cover shadow-[0_2px_8px_rgba(0,0,0,.08)]"
            />
          ))}
        </div>

        <div className="mt-[22px] px-[20px]">
          <p className="text-[18px] font-semibold">About this app</p>
          <p className="mt-[6px] text-[14.5px] leading-[1.5] text-[#4b5563]">{app.tagline}. {app.about}</p>

          <p className="mt-[20px] text-[18px] font-semibold">What I built</p>
          <div className="mt-[8px] flex flex-col gap-[8px]">
            {app.built.map((b) => (
              <p key={b} className="flex gap-[8px] text-[14px] leading-[1.45] text-[#374151]">
                <Check className="mt-[2px] h-[16px] w-[16px] shrink-0" style={{ color: app.accent }} />
                {b}
              </p>
            ))}
          </div>

          <div className="mt-[18px] flex flex-wrap gap-[6px]">
            {app.tags.map((t) => (
              <span key={t} className="rounded-[8px] border border-[#d1d5db] px-[10px] py-[5px] text-[12.5px] font-medium text-[#374151]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}
