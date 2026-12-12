import { doctor } from '../../data';
import { BrandLogo, Shell } from './kit';

export default function DoctorScreen() {
  return (
    <Shell tone="dark" background="#0d1117" statusBg="#0d1117">
      <div className="px-[16px] pb-[90px] pt-[58px] font-mono text-[13px] leading-[1.55] text-[#c9d1d9]">
        <div className="mb-[12px] flex items-center gap-[6px]">
          <span className="h-[10px] w-[10px] rounded-full bg-[#ff5f57]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#febc2e]" />
          <span className="h-[10px] w-[10px] rounded-full bg-[#28c840]" />
          <span className="ml-[8px] text-[12px] text-[#8b949e]">joy@cabswale — zsh</span>
        </div>
        <p>
          <span className="text-[#7ee787]">➜</span> <span className="text-[#79c0ff]">~</span> flutter doctor --joy
        </p>
        <p className="text-[#8b949e]">Doctor summary (to see all details, keep scrolling):</p>

        <div className="mt-[10px] flex flex-col gap-[14px]">
          {doctor.map((g) => (
            <div key={g.title}>
              <p>
                <span className="text-[#7ee787]">[✓]</span> <span className="font-semibold text-white">{g.title}</span>
              </p>
              <p className="pl-[28px] text-[12px] text-[#8b949e]">• {g.detail}</p>
              <div className="mt-[8px] flex flex-wrap gap-[6px] pl-[28px]">
                {g.items.map((s) => (
                  <span
                    key={s.name}
                    className="flex items-center gap-[6px] rounded-[8px] border border-[#30363d] bg-[#161b22] px-[8px] py-[4px] font-sans text-[12.5px] text-[#e6edf3]"
                  >
                    {s.si && <BrandLogo slug={s.si} color="e6edf3" size={13} />}
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-[16px] text-[#7ee787]">• No issues found!</p>
        <p className="mt-[8px]">
          <span className="text-[#7ee787]">➜</span> <span className="text-[#79c0ff]">~</span>{' '}
          <span className="caret inline-block h-[15px] w-[8px] translate-y-[3px] bg-[#c9d1d9]" />
        </p>
      </div>
    </Shell>
  );
}
