import { ArrowUpRight, Building2, ChevronLeft, TrendingUp } from 'lucide-react';
import { jobs } from '../../data';
import { Shell } from './kit';

const dots = ['#2563eb', '#7c3aed', '#0891b2', '#16a34a', '#ea580c', '#db2777'];

export default function CareerScreen() {
  const [lead, ...rest] = jobs;
  return (
    <Shell
      tone="light"
      background="#f4f5f8"
      statusBg="#f4f5f8"
      overlay={
        <div className="absolute inset-x-0 top-[46px] z-20 flex items-center gap-[6px] bg-[#f4f5f8]/95 px-[14px] pb-[8px] backdrop-blur">
          <ChevronLeft className="h-[22px] w-[22px] text-[#2563eb]" />
          <span className="text-[16px] font-semibold text-[#0b1220]">Career</span>
        </div>
      }
    >
      <div className="px-[16px] pb-[70px] pt-[90px] text-[#0b1220]">
        <h3 className="font-display text-[30px] font-bold leading-tight">Experience</h3>
        <p className="text-[14px] text-[#5b6475]">3+ years · 4 teams · promoted at CabsWale</p>

        <div className="mt-[16px] overflow-hidden rounded-[22px] bg-white shadow-[0_8px_24px_rgba(15,23,42,.08)]">
          <div className="bg-[linear-gradient(135deg,#1e3a8a,#2563eb)] p-[16px] text-white">
            <div className="flex items-center gap-[10px]">
              <span className="grid h-[44px] w-[44px] place-items-center rounded-[12px] bg-[#0f1650]">
                <img src="/icons/cabswale.png" alt="" className="w-[38px] object-contain" />
              </span>
              <div>
                <p className="text-[18px] font-bold leading-tight">{lead.company}</p>
                <p className="text-[13px] text-white/75">{lead.location} · May 2024 – Present</p>
              </div>
            </div>
            <div className="mt-[14px] flex flex-col gap-[8px]">
              <div className="flex items-center justify-between rounded-[12px] bg-white/15 px-[12px] py-[8px]">
                <span className="flex items-center gap-[6px] text-[14px] font-semibold">
                  <TrendingUp className="h-[15px] w-[15px]" /> {lead.role}
                </span>
                <span className="text-[12px] text-white/75">{lead.period}</span>
              </div>
              {lead.earlier && (
                <div className="flex items-center justify-between rounded-[12px] bg-white/[.07] px-[12px] py-[8px] text-white/80">
                  <span className="text-[14px]">{lead.earlier.role}</span>
                  <span className="text-[12px]">{lead.earlier.period}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-[14px] p-[16px]">
            {lead.highlights.map((h, i) => (
              <div key={h.title} className="flex gap-[10px]">
                <span className="mt-[6px] h-[9px] w-[9px] shrink-0 rounded-full" style={{ background: dots[i % dots.length] }} />
                <div>
                  <p className="text-[14px] font-semibold">{h.title}</p>
                  <p className="text-[13.5px] leading-[1.45] text-[#4b5565]">{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-[22px] text-[12px] font-semibold uppercase tracking-[.14em] text-[#8a93a5]">Before CabsWale</p>
        <div className="mt-[8px] flex flex-col gap-[10px]">
          {rest.map((j) => (
            <div key={j.company} className="rounded-[18px] bg-white p-[14px] shadow-[0_4px_14px_rgba(15,23,42,.06)]">
              <div className="flex items-start gap-[10px]">
                <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[11px] bg-[#eef2ff] text-[#4f46e5]">
                  <Building2 className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-[4px] text-[15px] font-semibold leading-tight">
                    {j.company} {j.url && <ArrowUpRight className="h-[14px] w-[14px] text-[#8a93a5]" />}
                  </p>
                  <p className="text-[13px] text-[#5b6475]">{j.role}</p>
                  <p className="text-[12px] text-[#8a93a5]">
                    {j.period} · {j.location}
                  </p>
                </div>
              </div>
              <p className="mt-[8px] text-[13.5px] leading-[1.45] text-[#4b5565]">{j.highlights[0].body}</p>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}
