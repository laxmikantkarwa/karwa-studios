import type Lenis from "lenis";

/** Shared Lenis instance so any component can trigger the same smooth scroll the page uses. */
let instance: Lenis | null = null;

/** Height of the fixed header plus breathing room, applied to every anchor scroll. */
export const HEADER_OFFSET = -80;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

function resolve(target: string | HTMLElement) {
  return typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
}

/** Lenis honours an element's scroll-margin-top, so only add the header offset when none is set. */
function defaultOffset(target: number | string | HTMLElement) {
  if (typeof target === "number") return 0;
  const el = resolve(target);
  const margin = el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
  return margin > 0 ? -16 : HEADER_OFFSET;
}

export function smoothScrollTo(target: number | string | HTMLElement, options: { offset?: number; immediate?: boolean } = {}) {
  const offset = options.offset ?? defaultOffset(target);
  if (instance) {
    instance.scrollTo(target, { offset, duration: 1.1, immediate: options.immediate });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce || options.immediate ? "auto" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
    return;
  }
  const el = resolve(target);
  if (!el) return;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset - margin, behavior });
}
