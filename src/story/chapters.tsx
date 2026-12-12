import type { ReactNode } from 'react';
import { apps, jobs, profile } from '../data';
import type { Timing } from './engine';
import LockScreen from './screens/LockScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import CareerScreen from './screens/CareerScreen';
import RaahiScreen from './screens/RaahiScreen';
import StoreScreen from './screens/StoreScreen';
import OpenSourceScreen from './screens/OpenSourceScreen';
import DoctorScreen from './screens/DoctorScreen';
import MessagesScreen from './screens/MessagesScreen';

export type Chapter = Timing & {
  id: string;
  /** Label in the nav and the progress rail. */
  label: string;
  /** Glow colour behind the phone while this chapter is on screen. */
  glow: string;
  screen: ReactNode;
  eyebrow: string;
  title: ReactNode;
  /** Shown under the title everywhere. Keep to two lines on a phone. */
  lead: ReactNode;
  /** Extra detail shown on wide screens only. */
  more?: ReactNode;
  link?: { label: string; href: string };
};

const app = (id: string) => apps.find((a) => a.id === id)!;

const Chips = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((t) => (
      <span key={t} className="chip">
        {t}
      </span>
    ))}
  </div>
);

const Built = ({ id }: { id: string }) => (
  <ul className="space-y-1.5 text-[15px] text-muted">
    {app(id).built.map((b) => (
      <li key={b} className="flex gap-2.5">
        <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent/70" />
        {b}
      </li>
    ))}
  </ul>
);

export const chapters: Chapter[] = [
  {
    id: 'hello',
    label: 'Hello',
    vh: 100,
    swipes: 0,
    exit: 'unlock',
    glow: '#38bdf8',
    screen: <LockScreen />,
    eyebrow: `${profile.role} · ${profile.location}`,
    title: (
      <>
        I build mobile apps <span className="text-gradient">people actually use.</span>
      </>
    ),
    lead: (
      <>
        Hi, I’m Joy, lead mobile engineer at CabsWale. My apps have <b className="text-fg">500K+ downloads</b>,{' '}
        <b className="text-fg">20K+ daily users</b> and run <b className="text-fg">99.8% crash-free</b>.
      </>
    ),
  },
  {
    id: 'home',
    label: 'Home',
    vh: 100,
    swipes: 0,
    exit: 'open',
    glow: '#818cf8',
    screen: <HomeScreen />,
    eyebrow: 'Home screen',
    title: 'Everything I’ve shipped, on one phone.',
    lead: 'Production apps, an AI voice assistant, open-source packages. Let’s open my profile first.',
    more: (
      <p className="text-[15px] text-muted">
        Keep scrolling: the thumb taps, swipes and switches apps for you. Every screen is real, and the links work if
        you tap them.
      </p>
    ),
  },
  {
    id: 'about',
    label: 'Profile',
    vh: 180,
    swipes: 2,
    exit: 'switch',
    glow: '#38bdf8',
    screen: <ProfileScreen />,
    eyebrow: '01 · Profile',
    title: '3+ years shipping Android & iOS apps.',
    lead: 'Flutter first, native when it matters. Strong in AI voice, Clean Architecture and Firebase.',
    more: (
      <div className="space-y-3 text-[15px] text-muted">
        <p>
          B.Tech in CSE from MAKAUT (2021–2025). Now in Gurugram, looking for{' '}
          <b className="text-fg">senior mobile roles building AI products</b>.
        </p>
      </div>
    ),
  },
  {
    id: 'career',
    label: 'Career',
    vh: 220,
    swipes: 3,
    exit: 'switch',
    glow: '#fb923c',
    screen: <CareerScreen />,
    eyebrow: '02 · Career',
    title: 'From intern to leading mobile at CabsWale.',
    lead: 'Promoted to Senior Flutter Developer in April 2026. I own architecture, technical decisions and releases.',
    more: (
      <ol className="space-y-2 text-[15px]">
        {jobs.map((j) => (
          <li key={j.company} className="flex items-baseline justify-between gap-4 border-b border-line pb-2">
            <span>
              <b className="font-semibold text-fg">{j.company}</b> <span className="text-muted">· {j.role}</span>
            </span>
            <span className="shrink-0 font-mono text-xs text-subtle">{j.period}</span>
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: 'raahi',
    label: 'Raahi AI',
    vh: 170,
    swipes: 2,
    exit: 'switch',
    glow: '#a78bfa',
    screen: <RaahiScreen />,
    eyebrow: '03 · Raahi AI',
    title: 'A voice assistant drivers simply talk to.',
    lead: 'Speech in, spoken answer out, in real time over LiveKit and WebRTC.',
    more: (
      <div className="space-y-4">
        <p className="text-[15px] text-muted">
          Raahi transcribes the driver, calls LLM-backed assistant APIs and routes the intent to nearby drivers, routes,
          fraud checks or services. Replies are spoken by an open-source TTS model I deployed to production.
        </p>
        <Chips items={['LiveKit', 'WebRTC', 'Speech-to-text', 'LLM APIs', 'Self-hosted TTS']} />
      </div>
    ),
  },
  {
    id: 'partner',
    label: 'Apps',
    vh: 160,
    swipes: 2,
    exit: 'switch',
    glow: '#3b82f6',
    screen: <StoreScreen app={app('partner')} />,
    eyebrow: '04 · CabsWale Partner',
    title: '500K+ drivers run their business on it.',
    lead: 'The driver app of an outstation cab marketplace: trips, Raahi AI, tax and challan services, verification.',
    more: <Built id="partner" />,
    link: app('partner').link,
  },
  {
    id: 'customer',
    label: 'CabsWale',
    vh: 140,
    swipes: 2,
    exit: 'switch',
    glow: '#2563eb',
    screen: <StoreScreen app={app('customer')} />,
    eyebrow: '05 · CabsWale',
    title: 'Book a cab by chatting with AI.',
    lead: 'The rider app: find verified drivers by route, vehicle and language, or just tell CabsWale AI where you’re going.',
    more: <Built id="customer" />,
    link: app('customer').link,
  },
  {
    id: 'instatax',
    label: 'InstaTax',
    vh: 140,
    swipes: 2,
    exit: 'switch',
    glow: '#f97316',
    screen: <StoreScreen app={app('instatax')} />,
    eyebrow: '06 · InstaTax',
    title: 'Border tax without the border queue.',
    lead: 'Taxi, bus and truck operators pay border and state tax, get AITP quotes and PUC certificates in 11 languages.',
    more: <Built id="instatax" />,
    link: app('instatax').link,
  },
  {
    id: 'bornomala',
    label: 'Bornomala',
    vh: 140,
    swipes: 2,
    exit: 'switch',
    glow: '#84cc16',
    screen: <StoreScreen app={app('bornomala')} />,
    eyebrow: '07 · Bornomala AI',
    title: 'Kids learn Bengali by saying it out loud.',
    lead: '13 playful modules with speech recognition and TTS. 5,000+ downloads with zero marketing spend.',
    more: <Built id="bornomala" />,
    link: app('bornomala').link,
  },
  {
    id: 'forms24',
    label: 'Forms24',
    vh: 120,
    swipes: 1,
    exit: 'switch',
    glow: '#14b8a6',
    screen: <StoreScreen app={app('forms24')} />,
    eyebrow: '08 · Forms24',
    title: '100+ government services, zero queues.',
    lead: 'Transport, identity, welfare, education and tax paperwork for West Bengal, filed and tracked in the app.',
    more: <Built id="forms24" />,
    link: app('forms24').link,
  },
  {
    id: 'opensource',
    label: 'Open source',
    vh: 160,
    swipes: 2,
    exit: 'switch',
    glow: '#22d3ee',
    screen: <OpenSourceScreen />,
    eyebrow: '09 · Open source',
    title: 'Glossy and Blocy, on pub.dev.',
    lead: 'A glassmorphism UI kit and a CLI that scaffolds BLoC + Clean Architecture apps: 120+ likes, 2K+ downloads.',
    more: (
      <p className="text-[15px] text-muted">
        Problem solving on the side: <b className="text-fg">3★ on CodeChef</b>, 100+ LeetCode and 250+
        GeeksforGeeks problems.
      </p>
    ),
  },
  {
    id: 'skills',
    label: 'Skills',
    vh: 170,
    swipes: 2,
    exit: 'switch',
    glow: '#34d399',
    screen: <DoctorScreen />,
    eyebrow: '10 · Skills',
    title: (
      <>
        <span className="font-mono text-[0.8em]">flutter doctor</span>: no issues found.
      </>
    ),
    lead: 'Flutter and Dart every day, Kotlin and Swift when the platform calls, Firebase and Node behind it.',
    more: (
      <Chips
        items={['Flutter', 'Dart', 'Kotlin', 'BLoC', 'Clean Architecture', 'Firebase', 'LiveKit', 'WebRTC', 'Node.js', 'Go', 'PostgreSQL', 'Typesense', 'Docker', 'Figma']}
      />
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    vh: 110,
    swipes: 1,
    exit: 'end',
    glow: '#38bdf8',
    screen: <MessagesScreen />,
    eyebrow: '11 · Contact',
    title: (
      <>
        Let’s build something <span className="text-gradient">people use.</span>
      </>
    ),
    lead: 'Open to senior mobile roles building AI products. I usually reply within a day.',
  },
];
