import type { SiteContent } from '../content/types';

export const DEFAULT_SITE_URL = 'https://jameson.peltro.studio';

export const PUBLIC_LOCATION = {
  '@type': 'PostalAddress',
  addressLocality: 'Natal',
  addressRegion: 'RN',
  addressCountry: 'BR',
} as const;

export const OG_IMAGE_PATH = '/og-image.svg';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = 'image/svg+xml';

export interface HreflangLink {
  readonly hreflang: string;
  readonly href: string;
}

export interface PersonJsonLd {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'Person';
  readonly name: string;
  readonly jobTitle: string;
  readonly url: string;
  readonly email: string;
  readonly sameAs: readonly string[];
  readonly address: typeof PUBLIC_LOCATION;
}

export interface SeoData {
  readonly title: string;
  readonly description: string;
  readonly canonical: string;
  readonly hreflangs: readonly HreflangLink[];
  readonly og: {
    readonly type: 'website';
    readonly siteName: string;
    readonly title: string;
    readonly description: string;
    readonly url: string;
    readonly locale: string;
    readonly alternateLocale: string;
    readonly image: string;
    readonly imageType: string;
    readonly imageWidth: number;
    readonly imageHeight: number;
    readonly imageAlt: string;
  };
  readonly twitter: {
    readonly card: 'summary_large_image';
    readonly title: string;
    readonly description: string;
    readonly image: string;
    readonly imageAlt: string;
  };
  readonly jsonLd: PersonJsonLd;
}

function getSiteOrigin(site?: URL | string): string {
  const raw = site ? site.toString() : DEFAULT_SITE_URL;
  return new URL(raw).origin;
}

export function buildAbsoluteUrl(path: string, site?: URL | string): string {
  const origin = getSiteOrigin(site);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return new URL(normalizedPath, `${origin}/`).toString();
}

export function buildHreflangLinks(
  content: SiteContent,
  site?: URL | string,
): readonly HreflangLink[] {
  const currentUrl = buildAbsoluteUrl(content.path, site);
  const alternateUrl = buildAbsoluteUrl(content.alternatePath, site);
  const defaultUrl =
    content.locale === 'pt-BR' ? currentUrl : alternateUrl;

  const entries: HreflangLink[] = [
    { hreflang: content.htmlLang, href: currentUrl },
    { hreflang: content.alternateLocale, href: alternateUrl },
    { hreflang: 'x-default', href: defaultUrl },
  ];

  // Keep deterministic order: pt-BR, en, x-default
  const order = new Map<string, number>([
    ['pt-BR', 0],
    ['en', 1],
    ['x-default', 2],
  ]);

  return [...entries].sort(
    (a, b) => (order.get(a.hreflang) ?? 99) - (order.get(b.hreflang) ?? 99),
  );
}

export function buildPersonJsonLd(
  content: SiteContent,
  site?: URL | string,
): PersonJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: content.brand,
    jobTitle: content.role,
    url: buildAbsoluteUrl('/', site),
    email: `mailto:${content.contact.email}`,
    sameAs: [content.contact.github, content.contact.linkedin],
    address: PUBLIC_LOCATION,
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function getOgLocaleForAlternate(alternateLocale: string): string {
  return alternateLocale === 'en' ? 'en_US' : 'pt_BR';
}

export function buildSeoData(
  content: SiteContent,
  site?: URL | string,
): SeoData {
  const canonical = buildAbsoluteUrl(content.path, site);
  const ogImage = buildAbsoluteUrl(OG_IMAGE_PATH, site);

  return {
    title: content.meta.title,
    description: content.meta.description,
    canonical,
    hreflangs: buildHreflangLinks(content, site),
    og: {
      type: 'website',
      siteName: content.brand,
      title: content.meta.title,
      description: content.meta.description,
      url: canonical,
      locale: content.meta.ogLocale,
      alternateLocale: getOgLocaleForAlternate(content.alternateLocale),
      image: ogImage,
      imageType: OG_IMAGE_TYPE,
      imageWidth: OG_IMAGE_WIDTH,
      imageHeight: OG_IMAGE_HEIGHT,
      imageAlt: content.meta.ogImageAlt,
    },
    twitter: {
      card: 'summary_large_image',
      title: content.meta.title,
      description: content.meta.description,
      image: ogImage,
      imageAlt: content.meta.ogImageAlt,
    },
    jsonLd: buildPersonJsonLd(content, site),
  };
}
