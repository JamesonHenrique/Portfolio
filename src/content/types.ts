export type Locale = 'pt-BR' | 'en';

export type RoomVariant = 'agent' | 'factory' | 'social';

export interface WorkLayer {
  readonly label: string;
  readonly detail: string;
}

export interface WorkItem {
  readonly id: string;
  readonly name: string;
  readonly variant: RoomVariant;
  readonly title: string;
  readonly summary: string;
  readonly image: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly imageAlt: string;
  readonly backLead: string;
  readonly layers: readonly WorkLayer[];
}

export interface TimelineItem {
  readonly organization: string;
  readonly period: string;
  readonly summary: string;
}

export interface ContactLinks {
  readonly email: string;
  readonly github: string;
  readonly linkedin: string;
}

export interface SiteContent {
  readonly locale: Locale;
  readonly htmlLang: string;
  readonly path: string;
  readonly alternatePath: string;
  readonly alternateLabel: string;
  readonly alternateLocale: string;
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly ogLocale: string;
    readonly ogImageAlt: string;
  };
  readonly skipLink: string;
  readonly brand: string;
  readonly role: string;
  readonly nav: {
    readonly label: string;
    readonly works: string;
    readonly about: string;
    readonly timeline: string;
    readonly contact: string;
  };
  readonly entrance: {
    readonly headline: string;
    readonly lead: string;
    readonly cta: string;
  };
  readonly works: {
    readonly sectionLabel: string;
    readonly turnLabel: string;
    readonly backLabel: string;
    readonly noJsSummary: string;
    readonly items: readonly WorkItem[];
  };
  readonly about: {
    readonly heading: string;
    readonly body: string;
  };
  readonly timeline: {
    readonly heading: string;
    readonly items: readonly TimelineItem[];
  };
  readonly closing: {
    readonly heading: string;
    readonly body: string;
    readonly copyEmail: string;
    readonly emailCopied: string;
    readonly emailCopyError: string;
    readonly githubLabel: string;
    readonly linkedinLabel: string;
  };
  readonly contact: ContactLinks;
}
