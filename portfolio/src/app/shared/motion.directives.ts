import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function onceVisible(el: Element, run: () => void, destroy: DestroyRef) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      run();
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  observer.observe(el);
  destroy.onDestroy(() => observer.disconnect());
}

/** Reveals an element once, only if it starts below the fold. Content stays visible without JS. */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (reducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal-pending');
      onceVisible(el, () => el.classList.replace('reveal-pending', 'reveal-in'), destroy);
    });
  }
}

/** Counts up to a figure such as "136", "~5" or "40%". */
@Directive({ selector: '[appCount]' })
export class CountDirective {
  readonly appCount = input.required<string>();

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const match = /^(\D*)(\d+)(\D*)$/.exec(this.appCount());
      if (!match || reducedMotion()) return;
      const [, prefix, digits, suffix] = match;
      onceVisible(
        el,
        () => {
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / 900);
            el.textContent = `${prefix}${Math.round(Number(digits) * (1 - (1 - t) ** 3))}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        },
        destroy
      );
    });
  }
}
