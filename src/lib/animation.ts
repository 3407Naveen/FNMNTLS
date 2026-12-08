// ─────────────────────────────────────────────
// FNMNTLS — Global Animation System
// Easing tokens, ScrollTrigger helpers, text splitting
// ─────────────────────────────────────────────

// ── EASING TOKENS ─────────────────────────────
export const EASE_OUT = 'expo.out';
export const EASE_INOUT = 'power2.inOut';
export const EASE_ELASTIC = 'elastic.out(1, 0.5)';
export const FM_EASE = [0.16, 1, 0.3, 1] as const;

// Framer Motion transition presets
export const FM_TRANSITION = {
  ease: FM_EASE,
  duration: 0.8,
};

export const FM_TRANSITION_SLOW = {
  ease: FM_EASE,
  duration: 1.2,
};

// ── SCROLL REVEAL DEFAULTS ────────────────────
export const REVEAL_DEFAULTS = {
  opacity: 0,
  y: 24,
  scale: 0.96,
  duration: 0.8,
  ease: EASE_OUT,
};

export const STAGGER_DELAY = 0.1; // 0.08–0.15s range

// ── HELPER: Standard reveal animation ─────────
export function createRevealAnimation(
  gsap: typeof import('gsap').default,
  elements: string | Element | Element[],
  trigger: string | Element,
  options?: {
    stagger?: number;
    start?: string;
    delay?: number;
    y?: number;
    duration?: number;
  }
) {
  return gsap.from(elements, {
    opacity: 0,
    y: options?.y ?? 24,
    scale: 0.96,
    duration: options?.duration ?? 0.8,
    delay: options?.delay ?? 0,
    ease: EASE_OUT,
    stagger: options?.stagger ?? 0,
    scrollTrigger: {
      trigger,
      start: options?.start ?? 'top 85%',
    },
  });
}

// ── HELPER: Count-up tween ────────────────────
export function createCountUp(
  gsap: typeof import('gsap').default,
  element: Element,
  endValue: number,
  trigger: Element,
  options?: { duration?: number; delay?: number }
) {
  const obj = { val: 0 };
  return gsap.to(obj, {
    val: endValue,
    duration: options?.duration ?? 2,
    delay: options?.delay ?? 0,
    ease: EASE_OUT,
    scrollTrigger: {
      trigger,
      start: 'top 85%',
    },
    onUpdate: () => {
      element.textContent = Math.floor(obj.val).toString();
    },
  });
}

// ── HELPER: Split text into word/char spans ───
export function splitTextIntoWords(text: string): string[][] {
  return text.split(' ').map((word) => word.split(''));
}

// ── LENIS CONFIG ──────────────────────────────
export const LENIS_CONFIG = {
  autoRaf: false as const,
  lerp: 0.08,
  duration: 1.2,
  smoothWheel: true,
};
