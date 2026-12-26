import type { SiteContent } from './types';

export const enContent: SiteContent = {
  locale: 'en',
  htmlLang: 'en',
  path: '/en',
  alternatePath: '/',
  alternateLabel: 'PT',
  alternateLocale: 'pt-BR',
  meta: {
    title: "Jameson Henrique — There's code behind every click",
    description:
      "I'm a full stack developer in Natal, Brazil. Each project here has a front and a back: what you use and what makes it work.",
    ogLocale: 'en_US',
    ogImageAlt: "Jameson Henrique — There's code behind every click, full stack developer portfolio.",
  },
  skipLink: 'Skip to content',
  brand: 'Jameson Henrique',
  role: 'full stack developer',
  nav: {
    label: 'Primary',
    works: 'Work',
    about: 'About',
    timeline: 'Experience',
    contact: 'Contact',
  },
  entrance: {
    headline: "There's code behind every click.",
    lead: "I'm a full stack developer in Natal, Brazil. Each project here has a front and a back: what you use and what makes it work.",
    cta: 'See the work',
  },
  works: {
    sectionLabel: 'Work',
    turnLabel: 'Turn it over',
    backLabel: 'Back to front',
    noJsSummary: 'See the back',
    items: [
      {
        id: 'oportunizavaga',
        name: 'OportunizaVaga',
        variant: 'agent',
        title: "The assistant that doesn't forget.",
        summary:
          'It searches, filters and tracks job applications. If something crashes, it picks up where it left off.',
        image: '/img/oportunizavaga_print.webp',
        imageWidth: 960,
        imageHeight: 600,
        imageAlt: 'OportunizaVaga dashboard with fictional demo data',
        backLead:
          'History lives outside the AI, so nothing is lost between runs.',
        layers: [
          {
            label: 'Watchdog',
            detail: 'A supervisor checks that everything is up every 5 minutes',
          },
          {
            label: 'Browser',
            detail: 'Real Chrome, driven through the debugging protocol',
          },
          {
            label: 'Memory',
            detail: 'JSON files written with file locking',
          },
        ],
      },
      {
        id: 'painel-de-maquinas',
        name: 'Painel de Máquinas',
        variant: 'factory',
        title: 'The whole factory on one screen.',
        summary:
          "See what's running, stopped, under maintenance or without an operator.",
        image: '/img/painel-de-maquinas_print.webp',
        imageWidth: 1200,
        imageHeight: 579,
        imageAlt: 'Dashboard showing the status of each machine',
        backLead:
          'Four states, readable from across the floor. That decision guided everything else.',
        layers: [
          {
            label: 'Screen',
            detail: 'Angular, updated without reloading',
          },
          {
            label: 'Server',
            detail: 'Java with Spring Boot',
          },
          {
            label: 'Data',
            detail: 'MongoDB',
          },
        ],
      },
      {
        id: 'newgram',
        name: 'Newgram',
        variant: 'social',
        title: 'A social network, from button to database.',
        summary:
          'Feed, stories, collections and followers. I built the interface and everything under it.',
        image: '/img/newgram-safe.webp',
        imageWidth: 1200,
        imageHeight: 546,
        imageAlt: 'Newgram feed with demo users',
        backLead:
          'The interface and API follow the same contract, so neither drifts from the other.',
        layers: [
          {
            label: 'Screen',
            detail: 'Angular with an OpenAPI-generated client',
          },
          {
            label: 'Access',
            detail: 'JWT with rotating refresh tokens',
          },
          {
            label: 'Files',
            detail: 'AWS S3 with temporary links',
          },
          {
            label: 'Data',
            detail: 'PostgreSQL versioned with Flyway',
          },
        ],
      },
    ],
  },
  about: {
    heading: 'About',
    body: 'I started programming in 2023 at IFRN. Today I study Information Technology at UFRN and build software for companies. I like games, Linux and finding out why things work.',
  },
  timeline: {
    heading: 'Experience',
    items: [
      {
        organization: 'Entre Mundos Global',
        period: 'Dec 2026 – present',
        summary: 'Planning an international career platform, from requirements to architecture.',
      },
      {
        organization: 'Wolfacilitates C&M',
        period: 'Nov 2026 – present',
        summary: 'Overseeing technology, from the internal finance system to the website.',
      },
      {
        organization: 'Duarte e Almeida Advogados',
        period: 'Aug – Oct 2026',
        summary: 'Migrated automations from Make to n8n.',
      },
      {
        organization: 'Freelance',
        period: 'Jun – Jul 2025',
        summary: 'Built Painel de Máquinas for shop-floor use.',
      },
    ],
  },
  closing: {
    heading: 'What should we build next?',
    body: "If your team needs someone who looks after the screen and what's behind it, let's talk.",
    copyEmail: 'Copy email',
    emailCopied: 'Email copied.',
    emailCopyError: 'Could not copy email.',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
  },
  contact: {
    email: 'jameson.henrique.dev@gmail.com',
    github: 'https://github.com/JamesonHenrique',
    linkedin: 'https://www.linkedin.com/in/jamesonhenrique/',
  },
};
