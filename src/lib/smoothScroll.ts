import Lenis from 'lenis';

let lenis: Lenis | null = null;

/** Sets up Lenis inertia scrolling on fine pointers; touch keeps native scrolling. */
export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return () => {};

  lenis = new Lenis({
    autoRaf: true,
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    anchors: { offset: -84, duration: 1.35 },
  });

  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export function setScrollLocked(locked: boolean) {
  document.documentElement.classList.toggle('is-scroll-locked', locked);
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function scrollToId(id: string, offset = -84) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.35 });
    return;
  }
  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

export function scrollElementToCenter(element: HTMLElement) {
  if (lenis) {
    lenis.scrollTo(element, { offset: -(window.innerHeight - element.offsetHeight) / 2, duration: 1.2 });
    return;
  }
  element.scrollIntoView({
    block: 'center',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
}

export function scrollToTop(immediate = false) {
  if (lenis) {
    lenis.scrollTo(0, { immediate, duration: immediate ? 0 : 1.3 });
    return;
  }
  window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}
