// Single source of truth for everything the site says about Joy.
// Keep this in sync with the resume (the Google Drive copy linked below;
// public/joy_resume_v2.pdf is the local source).

export const profile = {
  name: 'Joy Sarkar',
  first: 'Joy',
  role: 'Senior Flutter Developer',
  location: 'Gurugram, India',
  email: 'joysarkar8171@gmail.com',
  phone: '+91 90649 83473',
  phoneHref: 'tel:+919064983473',
  whatsapp: 'https://wa.me/919064983473',
  linkedin: 'https://www.linkedin.com/in/joy-sarkar-667b47218/',
  github: 'https://github.com/joysarkar18',
  resume: 'https://drive.google.com/file/d/1UYAqrIW2o2YYOop7k8ab44Jh4n15csff/view?usp=sharing',
  photo: '/me/joy.webp',
  avatar: '/me/avatar.webp',
  seeking: 'Senior mobile roles building AI products',
  summary:
    'Senior Flutter Developer with 3+ years shipping production Android and iOS apps. Lead mobile engineer at CabsWale; strong in AI voice assistants (LiveKit, WebRTC, STT/TTS), Clean Architecture and Firebase.',
};

export const stats = [
  { value: '500K+', label: 'Downloads' },
  { value: '20K+', label: 'Daily active' },
  { value: '99.8%', label: 'Crash-free' },
  { value: '3+ yrs', label: 'Shipping' },
];

export const education = {
  school: 'Maulana Abul Kalam Azad University of Technology',
  degree: 'B.Tech in Computer Science & Engineering',
  period: '2021 – 2025',
  grade: 'CGPA 7.78 / 10',
};

export type Job = {
  company: string;
  url?: string;
  role: string;
  period: string;
  location: string;
  /** Earlier title at the same company, shown as a promotion step. */
  earlier?: { role: string; period: string };
  highlights: { title: string; body: string }[];
};

export const jobs: Job[] = [
  {
    company: 'CabsWale',
    url: 'https://www.cabswale.ai/',
    role: 'Senior Flutter Developer',
    period: 'Apr 2026 – Present',
    location: 'Gurugram',
    earlier: { role: 'Flutter Developer', period: 'May 2024 – Mar 2026' },
    highlights: [
      {
        title: 'Leadership',
        body: 'Lead the Partner and Customer apps (Android & iOS) end to end: 500K+ downloads, 20K+ DAU. I own architecture, technical decisions and releases.',
      },
      {
        title: 'Architecture',
        body: 'Clean Architecture with modular, feature-based packages and BLoC: better reuse, testability and onboarding.',
      },
      {
        title: 'Raahi AI',
        body: 'Voice-first driver assistant: STT, LLM-backed APIs and spoken replies over LiveKit/WebRTC, plus a self-hosted open-source TTS model.',
      },
      {
        title: 'Real-time',
        body: 'Live driver location tracking and sharing, ride monitoring, and push-notification flows with custom sounds.',
      },
      {
        title: 'Transport services',
        body: 'Challans, insurance, border tax, state tax and All India Tourist Permit, from API design to release.',
      },
      {
        title: 'Stability & cost',
        body: '99.8% crash-free and 50% lower Firebase bill via Crashlytics, profiling, Typesense search and leaner Firestore reads/writes.',
      },
    ],
  },
  {
    company: 'Build with Innovation',
    role: 'Flutter Developer Intern',
    period: 'Nov 2023 – Apr 2024',
    location: 'New Delhi',
    highlights: [
      {
        title: 'Organic Tap & MeWe',
        body: 'Features for Organic Tap (5,000+ users) and MeWe: reusable Flutter UI and REST integrations.',
      },
    ],
  },
  {
    company: 'Shortsqueeze (PodiumPe)',
    role: 'SDE Intern',
    period: 'Sep 2023 – Feb 2024',
    location: 'Bhopal',
    highlights: [
      {
        title: 'PodiumPe',
        body: 'Flutter features and REST integrations for India’s first racing fantasy game.',
      },
    ],
  },
  {
    company: 'Idea Usher',
    url: 'https://ideausher.com/',
    role: 'Flutter Developer Intern',
    period: 'Apr 2023 – Sep 2023',
    location: 'Mohali',
    highlights: [
      {
        title: 'Shipping',
        body: 'Flutter features, Firebase integrations, bug fixes and Play Store releases.',
      },
    ],
  },
];

export type App = {
  id: string;
  name: string;
  publisher: string;
  icon: string;
  /** Icon is a wide logo rather than a square app icon. */
  iconWide?: boolean;
  tagline: string;
  about: string;
  built: string[];
  tags: string[];
  /** Store listing images plus raw screens, in gallery order. */
  gallery: string[];
  metrics: { value: string; label: string }[];
  link: { label: string; href: string };
  accent: string;
};

export const apps: App[] = [
  {
    id: 'partner',
    name: 'CabsWale Partner',
    publisher: 'CabsWale',
    icon: '/icons/cabswale-partner.png',
    tagline: 'The driver app for India’s outstation cab marketplace',
    about:
      'Drivers find guaranteed trips, talk to Raahi AI, pay challans, buy border and state tax, and get verified, all in one app.',
    built: [
      'Lead architecture, features and releases on Android and iOS',
      'Raahi AI voice assistant built into the home screen',
      'Real-time location tracking, ride monitoring and custom-sound push flows',
      'Suvidha: challan, insurance, border tax, state tax and AITP',
      '99.8% crash-free · Firebase costs cut by 50%',
    ],
    tags: ['Flutter', 'BLoC', 'Firebase', 'LiveKit', 'Typesense', 'Razorpay', 'OTPless'],
    gallery: [
      '/screens/cabswale-partner.jpg',
      '/store/partner_0.webp',
      '/store/partner_1.webp',
      '/store/partner_2.webp',
      '/store/partner_3.webp',
      '/store/partner_4.webp',
    ],
    metrics: [
      { value: '500K+', label: 'Downloads' },
      { value: '20K+', label: 'Daily active' },
      { value: '99.8%', label: 'Crash-free' },
    ],
    link: { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=com.app.cabswalle' },
    accent: '#1e3a8a',
  },
  {
    id: 'customer',
    name: 'CabsWale',
    publisher: 'CabsWale',
    icon: '/icons/cabswale.png',
    iconWide: true,
    tagline: 'Book outstation cabs straight from verified drivers',
    about:
      'Riders search drivers by route, vehicle and traits, plan trips in seconds, or book by chatting with CabsWale AI.',
    built: [
      'Shares the Clean Architecture core with the Partner app',
      'Driver discovery by city, language and vehicle',
      'Conversational booking with CabsWale AI',
      'Trip management and live quotes',
    ],
    tags: ['Flutter', 'BLoC', 'Firebase', 'Maps', 'LLM APIs'],
    gallery: [
      '/screens/cabswale-customer.jpg',
      '/store/customer_0.webp',
      '/store/customer_1.webp',
      '/store/customer_2.webp',
      '/store/customer_3.webp',
      '/store/customer_4.webp',
    ],
    metrics: [
      { value: 'Android', label: '& iOS' },
      { value: 'AI', label: 'Chat booking' },
      { value: 'Shared', label: 'Core' },
    ],
    link: { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=com.cabswale.cabswale' },
    accent: '#1d4ed8',
  },
  {
    id: 'instatax',
    name: 'InstaTax – Border Tax Online',
    publisher: 'InstaTax',
    icon: '/icons/border-tax.png',
    tagline: 'Border tax, state tax & AITP for commercial vehicles',
    about:
      'Taxi, bus and truck operators pay border tax, get state tax and AITP quotes and download PUC certificates, in 11 Indian languages.',
    built: [
      'Vehicle registration, pricing and payments',
      'Status tracking and digital receipts',
      '11 languages, wallet and referrals',
      'Admin console behind the app',
    ],
    tags: ['Flutter', 'Firebase', 'Razorpay', 'i18n'],
    gallery: [
      '/screens/border-tax-online.jpg',
      '/store/instatax_1.webp',
      '/store/instatax_2.webp',
      '/store/instatax_3.webp',
      '/store/instatax_4.webp',
      '/store/instatax_6.webp',
      '/store/instatax_7.webp',
    ],
    metrics: [
      { value: '1K+', label: 'Downloads' },
      { value: '11', label: 'Languages' },
      { value: '4', label: 'Tax services' },
    ],
    link: { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=com.byteberg.vahan_tax' },
    accent: '#ea580c',
  },
  {
    id: 'bornomala',
    name: 'Bornomala AI',
    publisher: 'Bengali for kids',
    icon: '/icons/bornomala.png',
    tagline: 'Bengali learning app for children',
    about:
      '13 interactive modules (speech recognition, drawing, math games, quizzes, stories, daily challenges) with streaks and star rewards.',
    built: [
      'Kids learn by saying, not just reading: on-device speech recognition',
      'Text-to-speech narration for every letter and rhyme',
      'Daily missions, streaks and a progress calendar',
      '5,000+ downloads with zero marketing spend',
    ],
    tags: ['Flutter', 'BLoC', 'Speech', 'TTS', 'Firebase'],
    gallery: [
      '/screens/bornomala-ai.jpg',
      '/store/bornomala_1.webp',
      '/store/bornomala_2.webp',
      '/store/bornomala_3.webp',
      '/store/bornomala_4.webp',
      '/store/bornomala_6.webp',
      '/store/bornomala_7.webp',
    ],
    metrics: [
      { value: '5K+', label: 'Downloads' },
      { value: '13', label: 'Modules' },
      { value: '₹0', label: 'Marketing' },
    ],
    link: { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=com.byteberg.kids_learning' },
    accent: '#65a30d',
  },
  {
    id: 'forms24',
    name: 'Forms24',
    publisher: 'Forms24',
    icon: '/icons/forms24.png',
    tagline: 'Government paperwork, done for you',
    about:
      '100+ services across transport, identity documents, welfare schemes, education and tax for West Bengal residents. No queues, no office visits.',
    built: [
      'Pick a service, upload documents, track progress in-app',
      'Smart AI Help for new requests',
      'Order tracking and a personal document locker',
    ],
    tags: ['Flutter', 'Firebase'],
    gallery: ['/screens/forms24.jpg', '/store/forms24_web.webp'],
    metrics: [
      { value: '100+', label: 'Services' },
      { value: 'WB', label: 'Statewide' },
      { value: 'AI', label: 'Help' },
    ],
    link: { label: 'forms24.in', href: 'https://forms24.in/' },
    accent: '#0f766e',
  },
];

export const packages = [
  {
    name: 'glossy',
    description: 'Sleek glassmorphism widgets for Flutter: GlossyContainer and friends.',
    meta: '115 likes · Android, iOS, web, desktop',
    href: 'https://pub.dev/packages/glossy',
  },
  {
    name: 'blocy',
    description: 'CLI that scaffolds production Flutter apps with BLoC and Clean Architecture.',
    meta: 'Dart CLI · Dio, Freezed, Material 3',
    href: 'https://pub.dev/packages/blocy',
  },
];

export const achievements = [
  { value: '120+', label: 'pub.dev likes' },
  { value: '2K+', label: 'package downloads' },
  { value: '3★', label: 'CodeChef' },
  { value: '100+', label: 'LeetCode' },
  { value: '250+', label: 'GeeksforGeeks' },
];

export type Skill = { name: string; si?: string };

export const doctor: { title: string; detail: string; items: Skill[] }[] = [
  {
    title: 'Flutter',
    detail: 'Dart, BLoC, GetX, Provider, Clean Architecture, SOLID',
    items: [
      { name: 'Flutter', si: 'flutter' },
      { name: 'Dart', si: 'dart' },
      { name: 'BLoC' },
      { name: 'GetX' },
      { name: 'Provider' },
      { name: 'Clean Arch' },
    ],
  },
  {
    title: 'Android & iOS',
    detail: 'Kotlin, Java, Xcode, push notifications, background services',
    items: [
      { name: 'Android', si: 'android' },
      { name: 'Kotlin', si: 'kotlin' },
      { name: 'Java', si: 'openjdk' },
      { name: 'iOS', si: 'apple' },
      { name: 'Xcode', si: 'xcode' },
    ],
  },
  {
    title: 'AI & Voice',
    detail: 'LiveKit voice agents, WebRTC, STT, TTS, LLM APIs, ML Kit',
    items: [
      { name: 'LiveKit', si: 'livekit' },
      { name: 'WebRTC', si: 'webrtc' },
      { name: 'STT / TTS' },
      { name: 'LLM APIs' },
      { name: 'ML Kit', si: 'google' },
      { name: 'Claude', si: 'claude' },
    ],
  },
  {
    title: 'Backend & data',
    detail: 'Firebase (Auth, Firestore, Functions, Crashlytics, Remote Config)',
    items: [
      { name: 'Firebase', si: 'firebase' },
      { name: 'Node.js', si: 'nodedotjs' },
      { name: 'Go', si: 'go' },
      { name: 'Python', si: 'python' },
      { name: 'PostgreSQL', si: 'postgresql' },
      { name: 'MongoDB', si: 'mongodb' },
      { name: 'Typesense' },
    ],
  },
  {
    title: 'Web & tools',
    detail: 'React, Next.js, TypeScript, Tailwind, Docker, Git, Figma',
    items: [
      { name: 'React', si: 'react' },
      { name: 'Next.js', si: 'nextdotjs' },
      { name: 'TypeScript', si: 'typescript' },
      { name: 'Tailwind', si: 'tailwindcss' },
      { name: 'Docker', si: 'docker' },
      { name: 'Git', si: 'git' },
      { name: 'Figma', si: 'figma' },
      { name: 'Razorpay', si: 'razorpay' },
    ],
  },
];
