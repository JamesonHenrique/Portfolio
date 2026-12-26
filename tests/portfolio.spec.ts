import { expect, test, type Locator, type Page } from '@playwright/test';
import { enContent } from '../src/content/en';
import { ptContent } from '../src/content/pt';
import type { SiteContent } from '../src/content/types';

const VIEWPORT_WIDTHS = [390, 768, 1440, 1920] as const;
const CAPTURE_SCREENSHOTS = process.env.CAPTURE_SCREENSHOTS === '1';

const LOCALES: readonly {
  name: string;
  content: SiteContent;
  expectedCanonicalSuffix: string;
}[] = [
  {
    name: 'pt-BR',
    content: ptContent,
    expectedCanonicalSuffix: '/',
  },
  {
    name: 'en',
    content: enContent,
    expectedCanonicalSuffix: '/en',
  },
];

function trackErrors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  return { consoleErrors, pageErrors };
}

async function getFirstWorkControls(page: Page, content: SiteContent) {
  const firstRoom = page.locator('#obras > *').first();
  const button = firstRoom
    .getByRole('button', {
      name: new RegExp(`^(${escapeRegex(content.works.turnLabel)}|${escapeRegex(content.works.backLabel)})$`),
    })
    .first();

  return { firstRoom, button };
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function expectHiddenFaceInert(
  scope: Locator,
  stateLabel: string,
): Promise<string> {
  const inertElements = scope.locator('[inert]');
  await expect(
    inertElements,
    `Expected exactly one inert face inside first room (${stateLabel})`,
  ).toHaveCount(1);

  return inertElements.first().evaluate((el) => {
    return (
      el.getAttribute('data-face') ??
      el.id ??
      el.className ??
      el.textContent?.slice(0, 40) ??
      ''
    );
  });
}

for (const { name, content, expectedCanonicalSuffix } of LOCALES) {
  test.describe(`Portfolio (${name} — ${content.path})`, () => {
    test('has no horizontal overflow across breakpoints', async ({ page }) => {
      const { consoleErrors, pageErrors } = trackErrors(page);

      for (const width of VIEWPORT_WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(content.path, { waitUntil: 'networkidle' });

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow at ${width}px on ${content.path}`,
        ).toBeLessThanOrEqual(overflow.innerWidth);
      }

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });

    test('loads all images and Instrument Sans font with zero runtime errors', async ({
      page,
    }) => {
      const { consoleErrors, pageErrors } = trackErrors(page);

      await page.goto(content.path, { waitUntil: 'networkidle' });

      // Ensure lazy-loaded images enter the viewport
      await page.evaluate(async () => {
        for (const img of Array.from(document.querySelectorAll('img'))) {
          img.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
          await new Promise((resolve) => requestAnimationFrame(resolve));
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      });

      const imageStatuses = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise<void>((resolve) => {
                  img.addEventListener('load', () => resolve(), { once: true });
                  img.addEventListener('error', () => resolve(), { once: true });
                }),
          ),
        );
        return imgs.map((img) => ({
          src: img.getAttribute('src') ?? '',
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        }));
      });

      expect(imageStatuses.length).toBeGreaterThanOrEqual(
        content.works.items.length,
      );
      for (const img of imageStatuses) {
        expect(
          img.complete && img.naturalWidth > 0,
          `Image failed to load: ${img.src}`,
        ).toBe(true);
      }

      const fontLoaded = await page.evaluate(async () => {
        await document.fonts.ready;
        return Array.from(document.fonts).some(
          (font) =>
            font.family.replace(/['"]/g, '').toLowerCase() ===
              'instrument sans' && font.status === 'loaded',
        );
      });
      expect(fontLoaded, 'Expected Instrument Sans font to be loaded').toBe(
        true,
      );

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });

    test('flips work card via mouse, Enter and Space with aria-pressed and inert', async ({
      page,
    }) => {
      await page.goto(content.path, { waitUntil: 'networkidle' });
      const { firstRoom, button } = await getFirstWorkControls(page, content);

      await button.scrollIntoViewIfNeeded();

      // Initial state
      await expect(button).toHaveAttribute('aria-pressed', 'false');
      await expect(button).toHaveText(content.works.turnLabel);
      const initialInertId = await expectHiddenFaceInert(firstRoom, 'initial');

      // Flip with mouse
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(button).toHaveText(content.works.backLabel);
      const flippedInertId = await expectHiddenFaceInert(firstRoom, 'mouse flip');
      expect(flippedInertId).not.toBe(initialInertId);

      // Flip back with Enter
      await button.focus();
      await page.keyboard.press('Enter');
      await expect(button).toHaveAttribute('aria-pressed', 'false');
      await expect(button).toHaveText(content.works.turnLabel);
      expect(await expectHiddenFaceInert(firstRoom, 'Enter unflip')).toBe(
        initialInertId,
      );

      // Flip again with Space
      await page.keyboard.press('Space');
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(button).toHaveText(content.works.backLabel);
      expect(await expectHiddenFaceInert(firstRoom, 'Space flip')).toBe(
        flippedInertId,
      );
    });

    test('flips work card via touch tap on mobile viewport', async ({
      browser,
    }) => {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      });
      const page = await context.newPage();

      try {
        await page.goto(content.path, { waitUntil: 'networkidle' });
        const { firstRoom, button } = await getFirstWorkControls(page, content);
        await button.scrollIntoViewIfNeeded();

        await expect(button).toHaveAttribute('aria-pressed', 'false');
        const initialInertId = await expectHiddenFaceInert(
          firstRoom,
          'touch initial',
        );

        await button.tap();
        await expect(button).toHaveAttribute('aria-pressed', 'true');
        await expect(button).toHaveText(content.works.backLabel);
        const flippedInertId = await expectHiddenFaceInert(
          firstRoom,
          'touch flip',
        );
        expect(flippedInertId).not.toBe(initialInertId);
      } finally {
        await context.close();
      }
    });

    test('respects prefers-reduced-motion: reduce', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(content.path, { waitUntil: 'networkidle' });

      const matchesReducedMotion = await page.evaluate(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      );
      expect(matchesReducedMotion).toBe(true);

      const { firstRoom, button } = await getFirstWorkControls(page, content);
      await button.scrollIntoViewIfNeeded();

      const maxTransitionMs = await firstRoom.evaluate((root) => {
        const toMs = (raw: string) =>
          raw
            .split(',')
            .map((part) => part.trim())
            .map((part) => {
              if (part.endsWith('ms')) return Number.parseFloat(part);
              if (part.endsWith('s')) return Number.parseFloat(part) * 1000;
              return 0;
            });

        const elements = [root, ...Array.from(root.querySelectorAll('*'))];
        let max = 0;
        for (const el of elements) {
          const style = getComputedStyle(el);
          for (const d of [
            ...toMs(style.transitionDuration),
            ...toMs(style.animationDuration),
          ]) {
            if (Number.isFinite(d) && d > max) {
              max = d;
            }
          }
        }
        return max;
      });
      expect(maxTransitionMs).toBeLessThanOrEqual(50);

      // Flip still toggles cleanly with reduced motion
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(button).toHaveText(content.works.backLabel);
    });

    test('renders readable content and work back without JavaScript', async ({
      browser,
    }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();

      try {
        await page.goto(content.path, { waitUntil: 'load' });

        await expect(page.locator('html')).toHaveClass(/\bno-js\b/);
        await expect(page.getByText(content.entrance.headline)).toBeVisible();
        await expect(page.getByText(content.contact.email)).toBeVisible();

        const noJsDetails = page.locator('details.work-nojs');
        await expect(noJsDetails).toHaveCount(content.works.items.length);

        const firstDetails = noJsDetails.first();
        await firstDetails.locator('summary').click();
        await expect(firstDetails).toHaveAttribute('open', '');
        await expect(
          firstDetails.getByText(content.works.items[0].backLead),
        ).toBeVisible();
      } finally {
        await context.close();
      }
    });

    test('exposes valid SEO, i18n and privacy-safe JSON-LD metadata', async ({
      page,
    }) => {
      await page.goto(content.path, { waitUntil: 'networkidle' });

      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        content.htmlLang,
      );

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute('href');
      expect(canonical).toBeTruthy();
      expect(canonical!.endsWith(expectedCanonicalSuffix)).toBe(true);

      for (const hreflang of ['pt-BR', 'en', 'x-default']) {
        const href = await page
          .locator(`link[rel="alternate"][hreflang="${hreflang}"]`)
          .getAttribute('href');
        expect(href, `Missing hreflang link for ${hreflang}`).toBeTruthy();
      }

      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        'content',
        content.meta.title,
      );
      await expect(
        page.locator('meta[property="og:description"]'),
      ).toHaveAttribute('content', content.meta.description);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        /\/og-image\.svg$/,
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        'content',
        'summary_large_image',
      );

      const rawJsonLd = await page
        .locator('script[type="application/ld+json"]')
        .textContent();
      expect(rawJsonLd).toBeTruthy();
      expect(rawJsonLd!).not.toContain('40%');
      expect(rawJsonLd!).not.toMatch(/\+55\s?\d/);
      expect(rawJsonLd!).not.toMatch(/\b\d{4,5}-\d{4}\b/);

      const jsonLd = JSON.parse(rawJsonLd!) as Record<string, unknown>;
      expect(jsonLd['@context']).toBe('https://schema.org');
      expect(jsonLd['@type']).toBe('Person');
      expect(jsonLd.name).toBe(content.brand);
      expect(jsonLd.jobTitle).toBe(content.role);
      expect(jsonLd.email).toBe(`mailto:${content.contact.email}`);
      expect(jsonLd).not.toHaveProperty('telephone');
    });

    test('copies email and switches language between PT and EN', async ({
      page,
    }) => {
      await page.addInitScript(() => {
        const store = { lastCopied: '' };
        Object.defineProperty(window, '__copiedEmailStore', {
          value: store,
          configurable: true,
        });
        Object.defineProperty(navigator, 'clipboard', {
          value: {
            writeText: async (text: string) => {
              store.lastCopied = text;
            },
            readText: async () => store.lastCopied,
          },
          configurable: true,
        });
      });

      await page.goto(content.path, { waitUntil: 'networkidle' });

      const copyButton = page.locator('[data-copy-email]').first();
      await copyButton.scrollIntoViewIfNeeded();
      await copyButton.click();

      const copiedValue = await page.evaluate(
        () =>
          (window as unknown as { __copiedEmailStore?: { lastCopied: string } })
            .__copiedEmailStore?.lastCopied ?? '',
      );
      expect(copiedValue).toBe(content.contact.email);
      await expect(page.getByText(content.closing.emailCopied)).toBeVisible();

      // Switch language
      const langLink = page
        .locator(`a[href="${content.alternatePath}"], a[href="${content.alternatePath}/"]`)
        .first();
      await langLink.click();

      const targetContent = content.locale === 'pt-BR' ? enContent : ptContent;
      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        targetContent.htmlLang,
      );
      const pathname = new URL(page.url()).pathname.replace(/\/+$/, '') || '/';
      expect(pathname).toBe(content.alternatePath);
    });
  });
}

test.describe('Screenshots', () => {
  test.skip(
    !CAPTURE_SCREENSHOTS,
    'Set CAPTURE_SCREENSHOTS=1 to capture responsive screenshots',
  );

  test('captures PT responsive screenshots and flipped first work', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'Capture screenshots on chromium only');

    for (const width of VIEWPORT_WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await page.screenshot({
        path: `screenshots/pt-${width}.png`,
        fullPage: true,
      });
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const { firstRoom, button } = await getFirstWorkControls(page, ptContent);
    await firstRoom.scrollIntoViewIfNeeded();
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    // Allow flip animation to settle before capture
    await page.waitForTimeout(1000);
    await firstRoom.screenshot({
      path: 'screenshots/pt-1440-first-back.png',
    });
  });
});
