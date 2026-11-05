import { ShieldCheck, TrendingDown, Award, Code2 } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';

const achievementDetails = [
  {
    metric: '99.8%',
    title: 'Crash-Free Sessions',
    category: 'Production Reliability',
    body: 'Across 20,000+ daily active drivers and riders on CabsWale apps, maintained through Crashlytics profiling and defensive error handling.',
    icon: ShieldCheck,
    accent: 'lime',
    tag: '20K+ DAU Verified',
  },
  {
    metric: '50%',
    title: 'Firebase Cost Reduction',
    category: 'Cloud Engineering',
    body: 'Restructured Firestore read/write patterns, implemented local client caching, and eliminated redundant listener recalculations.',
    icon: TrendingDown,
    accent: 'sky',
    tag: 'Cloud Infrastructure',
  },
  {
    metric: '140 / 140',
    title: 'Pub.dev Health Score',
    category: 'Open Source',
    body: 'Created Glossy, a Flutter glassmorphism UI package. Awarded maximum pub points and 115+ likes from the global Flutter developer community.',
    icon: Award,
    accent: 'violet',
    tag: 'pub.dev Package',
  },
  {
    metric: '350+',
    title: 'DSA Problems Solved',
    category: 'Problem Solving',
    body: 'Demonstrated algorithmic depth with 3★ rating on CodeChef, 100+ LeetCode problems, and 250+ GeeksforGeeks solutions.',
    icon: Code2,
    accent: 'amber',
    tag: '3★ CodeChef',
  },
];

const colorStyles = {
  lime: {
    text: 'text-lime',
    bg: 'bg-lime/10',
    border: 'border-lime/30',
  },
  sky: {
    text: 'text-sky',
    bg: 'bg-sky/10',
    border: 'border-sky/30',
  },
  violet: {
    text: 'text-violet',
    bg: 'bg-violet/10',
    border: 'border-violet/30',
  },
  amber: {
    text: 'text-amber',
    bg: 'bg-amber/10',
    border: 'border-amber/30',
  },
};

export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Key Metrics"
      title="Proven numbers that speak for themselves."
      intro="Measurable outcomes from production deployments, algorithmic rigor, and community-trusted open-source contributions."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {achievementDetails.map((a, i) => {
          const style = colorStyles[a.accent as keyof typeof colorStyles];
          const Icon = a.icon;

          return (
            <Reveal key={a.title} delay={i * 0.07}>
              <div className="card h-full p-6 flex flex-col justify-between hover:border-white/25 transition-all duration-300">
                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-4">
                    <div className={`grid h-10 w-10 place-items-center rounded-xl ${style.bg} ${style.text}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-muted">{a.tag}</span>
                  </div>

                  {/* Main Metric */}
                  <div className="mt-4">
                    <div className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${style.text}`}>
                      {a.metric}
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-fg">{a.title}</h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-xs leading-relaxed text-muted">{a.body}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
