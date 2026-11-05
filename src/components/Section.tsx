import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  headerRight?: ReactNode;
};

export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = '',
  headerRight,
}: Props) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky/20 bg-sky/10 px-3 py-1 text-sky">
                <span className="h-1.5 w-1.5 rounded-full bg-sky" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em]">
                  {eyebrow}
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-[2.6rem] leading-[1.15]">
                {title}
              </h2>
              {intro && (
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                  {intro}
                </p>
              )}
            </div>
            {headerRight && <div className="shrink-0">{headerRight}</div>}
          </div>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
