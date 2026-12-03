import type { SiteContent } from './types'

// The web version of the résumé (no phone number), served from public/.
const resumeHref = '/misasm-resume.pdf'

export const en: SiteContent = {
  lang: 'en',

  meta: {
    ogImageAlt:
      'Misa Sarabia Molina, Full-Stack Software Developer, beside a red anemone on a dark background.',
  },

  person: {
    name: 'Misa',
    fullName: 'Misa Sarabia Molina',
    email: 'misaelsarabiamolina@gmail.com',
  },

  header: {
    skipLink: 'Skip to content',
    homeLabel: 'Misa, home',
    navLabel: 'Primary',
    nav: [
      { label: 'Stack', target: 'stack' },
      { label: 'Experience', target: 'experience' },
      { label: 'Portfolio', target: 'portfolio' },
      { label: 'Contact', target: 'contact' },
    ],
    resume: { label: 'Résumé', href: resumeHref },
  },

  hero: {
    greeting: 'Hi, I’m',
    role: 'Full-Stack Software Developer',
    summary:
      'Building across React, TypeScript, PostgreSQL, Angular and C#/.NET. Sole developer of a five-app delivery platform, with earlier work in government and aerospace software.',
    facts: [
      { term: 'Currently', detail: 'Full-Stack Developer at PorChat' },
      { term: 'Based in', detail: 'Ciudad Obregón, Sonora. Open to remote.' },
      {
        term: 'Education',
        detail:
          'Bachelor’s in Software Development and Management. 4.0 GPA, graduated with honors.',
      },
      { term: 'Languages', detail: 'Spanish (native), English (C1)' },
    ],
  },

  stack: {
    heading: 'Tech stack',
    coreLabel: 'Core',
    core: ['TypeScript', 'React', 'PostgreSQL', 'Supabase', 'C# / .NET', 'Angular'],
    groups: [
      { title: 'Languages', items: 'TypeScript, C#, SQL, JavaScript, HTML5, CSS3' },
      {
        title: 'Frontend',
        items:
          'TanStack Router, TanStack Query, Tailwind CSS, Radix UI, Ant Design, Vite, React Native (Expo), PWA / Workbox',
      },
      {
        title: 'Backend',
        items: '.NET Core, ASP.NET, REST APIs, JSON, XML, Supabase Edge Functions (Deno)',
      },
      {
        title: 'Data',
        items: 'PostgreSQL with row-level security, PL/pgSQL, triggers and migrations; SQL Server',
      },
      {
        title: 'Services',
        items:
          'Supabase Auth, Realtime and Storage; Firebase Cloud Messaging; Twilio; Sentry; Leaflet',
      },
      {
        title: 'Tooling and practice',
        items:
          'Git, GitHub Actions, Cloudflare Pages, Docker, Linux, pnpm workspaces, Supabase CLI. Agile, Scrum, pull-request review, monorepo architecture.',
      },
    ],
  },

  experience: {
    heading: 'Experience',
    roles: [
      {
        period: 'Nov 2025 – present',
        organization: 'Hiakode / PorChat',
        role: 'Full-Stack Developer',
        details: [
          {
            lead: 'PorChat Go · Apr – Jul 2026',
            text: 'Built a five-app delivery platform as the sole developer: driver, group leader, publisher, admin and public link capture. React, TypeScript and Supabase, with push notifications and automatic deploys.',
          },
          {
            lead: 'PorChat · Nov 2025 – present',
            text: 'One of six developers on a four-app monorepo, with every change reviewed by two people. Led turning the store into an installable app that works offline, and fixed bugs in live updates, data access and offline saves.',
          },
        ],
      },
      {
        period: 'Jan – May 2025',
        organization: 'Pinnacle Aerospace / Sonora Software',
        role: 'Full-Stack Developer Intern',
        details: [
          {
            text: 'Built features for internal HR tools, including scheduling for in-office and remote staff. Angular and C#/.NET.',
          },
          {
            text: 'Wrote XML/JSON parsing utilities and cleaned up REST APIs, in a Scrum team with QA, DevOps and tech leads.',
          },
        ],
      },
      {
        period: 'Mar – Oct 2024',
        organization: 'Government of Sonora',
        role: 'Frontend Developer, Subsecretaría de Gobierno Digital',
        details: [
          {
            text: 'Replaced manual identity checks for parents with a biometric sign-in app, built in C#/.NET.',
          },
          {
            text: 'Turned paper attendance at CENDIS, a special-needs education facility, into an Angular web app.',
          },
          { text: 'Reworked a university website to meet government web standards.' },
        ],
      },
    ],
  },

  portfolio: {
    heading: 'Portfolio',
    builtWithLabel: 'Built with',
    projects: [
      {
        id: 'porchat-go',
        period: 'April – July 2026',
        team: 'Sole developer',
        title: 'PorChat Go',
        description:
          'A delivery platform of five apps: driver, group leader, publisher, admin and public link capture. Each role sees only its own data, enforced in the database with row-level security.',
        problems: [
          {
            title: 'Two drivers, one delivery',
            body: 'When two drivers grab the same delivery at the same moment, exactly one gets it and the other is told it’s taken. The check and the claim happen in a single database update, so there’s no gap to slip through.',
          },
          {
            title: 'Prices the client can’t touch',
            body: 'Shipping cost is calculated in the database instead of the browser, so nobody can edit it before placing an order.',
          },
          {
            title: 'Notifications that open the right screen',
            body: 'Push notifications through Firebase Cloud Messaging, sent from a Supabase edge function. Tapping one takes the driver straight to the delivery it’s about.',
          },
        ],
        builtWith: [
          'React',
          'TypeScript',
          'Supabase (PostgreSQL, Edge Functions)',
          'Firebase Cloud Messaging',
          'GitHub Actions',
          'Cloudflare Pages',
        ],
      },
      {
        id: 'porchat',
        period: 'November 2025 – present',
        team: 'Team of six',
        title: 'PorChat',
        description:
          'Four apps in one repository: store, admin, a mobile client and a landing site. Every change goes through two reviewers and automated checks before it reaches production.',
        problems: [
          {
            title: 'An installable store that works offline',
            body: 'Led turning the store into an app customers can install, that keeps working offline and checks for updates, with a documented way to recover if an update goes wrong.',
          },
          {
            title: 'Live updates that stopped on their own',
            body: 'Order updates were silently cutting out because the same live channel was opened twice. A shared registry now opens each channel once and closes it only when nothing is using it.',
          },
          {
            title: 'Closing a data leak',
            body: 'Found a database access rule that let signed-in users read audit data they shouldn’t see, and fixed how sessions are detected so data can’t leak between accounts.',
          },
        ],
        builtWith: [
          'React',
          'Vite',
          'Expo (React Native)',
          'Supabase Realtime',
          'TanStack Query',
          'Workbox',
        ],
      },
    ],
  },

  contact: {
    heading: 'Contact',
    copyButton: { idle: 'Copy email', success: 'Copied' },
    copyStatus: {
      success: 'Email copied to your clipboard.',
      failure: 'Copying isn’t available here. Select the address to copy it.',
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/MisaSM' },
      { label: 'Résumé (PDF)', href: resumeHref },
    ],
  },
}
