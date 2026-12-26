/**
 * Progressive motion for the portfolio. Every feature is optional: without this
 * module the page stays readable and the back of each work is in a <details>.
 */

const WIDE_LAYOUT = '(min-width: 861px)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** The centre screen lands this far (in viewport heights) before the room reaches the top. */
const LANDING_LEAD = 0.12;

let started = false;

export function initPortfolioMotion(): void {
  if (started) return;
  started = true;

  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  initTurning();
  initEmailCopy();
  initWalls();
  initEntranceFlight();
}

function initTurning(): void {
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest<HTMLButtonElement>('[data-turn]');
    if (button) {
      const id = button.getAttribute('aria-controls');
      const canvas = id ? document.getElementById(id) : null;
      if (canvas) turn(canvas);
      return;
    }

    const canvas = event.target.closest<HTMLElement>('[data-work-canvas]');
    if (!canvas) return;
    if (event.target.closest('a, button, summary, input, select, textarea')) return;
    // Selecting text on the back must not flip the work.
    if (window.getSelection()?.toString()) return;
    turn(canvas);
  });
}

function turn(canvas: HTMLElement): void {
  const work = canvas.closest<HTMLElement>('[data-work]');
  if (!work) return;

  const turned = !work.classList.contains('is-turned');
  work.classList.add('has-turned');
  work.classList.toggle('is-turned', turned);

  setFaceHidden(canvas.querySelector<HTMLElement>('[data-face="front"]'), turned);
  setFaceHidden(canvas.querySelector<HTMLElement>('[data-face="back"]'), !turned);

  document.querySelectorAll<HTMLElement>(`[data-turn][aria-controls="${canvas.id}"]`).forEach((button) => {
    button.setAttribute('aria-pressed', String(turned));
    const label = turned ? button.dataset.backLabel : button.dataset.turnLabel;
    if (label) button.textContent = label;
  });

  work.dispatchEvent(new CustomEvent('work:turn', { bubbles: true }));
}

function setFaceHidden(face: HTMLElement | null, hidden: boolean): void {
  if (!face) return;
  face.toggleAttribute('inert', hidden);
  if (hidden) face.setAttribute('aria-hidden', 'true');
  else face.removeAttribute('aria-hidden');
}

function initEmailCopy(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((button) => {
    const status = button.parentElement?.querySelector<HTMLElement>('[data-copy-status]');

    button.addEventListener('click', async () => {
      // Empty first, so a repeated message is announced again.
      if (status) status.textContent = '';
      const copied = await copyText(button.dataset.copyEmail ?? '');
      button.focus({ preventScroll: true });
      if (status) status.textContent = (copied ? button.dataset.copied : button.dataset.failed) ?? '';
    });
  });
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Insecure context, denied permission or no Clipboard API.
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      field.remove();
    }
  }
}

/** Marks the room at the middle of the viewport and lets the walls on screen take its colour. */
function initWalls(): void {
  const rooms = document.querySelectorAll<HTMLElement>('[data-room]');
  if (!rooms.length || !('IntersectionObserver' in window)) return;

  const root = document.documentElement;

  const active = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
        rooms.forEach((room) => room.classList.toggle('is-active', room === entry.target));
        root.style.setProperty('--active-wall', `var(--color-room-${entry.target.dataset.room})`);
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );

  const near = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.classList.toggle('is-near', entry.isIntersecting);
    },
    { rootMargin: '25% 0px 25% 0px' },
  );

  rooms.forEach((room) => {
    active.observe(room);
    near.observe(room);
  });
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Layout position in the document. Offsets ignore transforms, so 3D states do not skew it. */
function layoutBox(element: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = element;
  while (node) {
    x += node.offsetLeft;
    y += node.offsetTop;
    const parent: Element | null = node.offsetParent;
    node = parent instanceof HTMLElement ? parent : null;
    if (node) {
      x += node.clientLeft;
      y += node.clientTop;
    }
  }
  return { x, y, width: element.offsetWidth, height: element.offsetHeight };
}

/** Scroll-driven hand-over: the centre screen of the entrance becomes the first hanging work. */
function initEntranceFlight(): void {
  const stage = document.querySelector<HTMLElement>('[data-entrance] .stage');
  const card = stage?.querySelector<HTMLElement>('.stage__card--center');
  const screen = card?.querySelector<HTMLElement>('.stage__screen');
  const room = document.getElementById('obras');
  const work = room?.querySelector<HTMLElement>('[data-work]');
  const canvas = work?.querySelector<HTMLElement>('[data-work-canvas]');
  if (!stage || !card || !screen || !room || !work || !canvas) return;

  const reduced = window.matchMedia(REDUCED_MOTION);
  const wide = window.matchMedia(WIDE_LAYOUT);

  let from: Box;
  let to: Box;
  let distance = 1;
  let pending = 0;

  const reset = () => {
    screen.removeAttribute('style');
    card.classList.remove('is-landed');
    work.classList.remove('is-awaiting');
    stage.style.removeProperty('--flight');
  };

  const render = () => {
    pending = 0;
    if (reduced.matches) return reset();

    if (!wide.matches) {
      // Stacked layout: proportions differ, so the screen only steps forward.
      reset();
      const step = clamp(window.scrollY / (window.innerHeight * 0.6));
      screen.style.transform = `scale(${1 + 0.12 * step})`;
      stage.style.setProperty('--flight', step.toFixed(4));
      return;
    }

    const progress = clamp(window.scrollY / distance);
    const eased = progress * progress * (3 - 2 * progress);
    const mix = (start: number, end: number) => start + (end - start) * eased;
    // Someone who turned the work needs to see it, wherever the scroll stopped.
    const landed =
      progress >= 0.985 ||
      work.classList.contains('is-turned') ||
      (work.classList.contains('has-turned') && progress > 0.5);

    screen.style.transform = '';
    screen.style.left = `${mix(0, to.x - from.x)}px`;
    screen.style.top = `${mix(0, to.y - from.y)}px`;
    screen.style.width = `${mix(from.width, to.width)}px`;
    screen.style.height = `${mix(from.height, to.height)}px`;
    stage.style.setProperty('--flight', eased.toFixed(4));
    card.classList.toggle('is-landed', landed);
    work.classList.toggle('is-awaiting', !landed);
  };

  const schedule = () => {
    pending ||= window.requestAnimationFrame(render);
  };

  const measure = () => {
    from = layoutBox(card);
    to = layoutBox(canvas);
    distance = Math.max(1, layoutBox(room).y - window.innerHeight * LANDING_LEAD);
    schedule();
  };

  measure();
  render();

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  document.fonts?.ready.then(measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  reduced.addEventListener('change', measure);
  wide.addEventListener('change', measure);
  work.addEventListener('work:turn', schedule);
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolioMotion, { once: true });
  } else {
    initPortfolioMotion();
  }
}
