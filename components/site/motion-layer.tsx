"use client";

import { useEffect } from "react";

const STAGGER_MS = 80;
const MAX_DELAY_MS = 400;
const DURATION_MS = 900;

function skippable(el: Element): boolean {
  if (!(el instanceof HTMLElement)) return true;
  if (el.hasAttribute("data-no-reveal")) return true;
  const style = getComputedStyle(el);
  if (style.position === "fixed" || style.position === "sticky" || style.position === "absolute") return true;
  if (style.display === "none" && !el.hasAttribute("data-category") && !el.hasAttribute("data-cat")) return true;
  return false;
}

function isCollection(el: HTMLElement) {
  const style = getComputedStyle(el);
  const kids = Array.from(el.children).filter((k) => !skippable(k));
  if (kids.length < 2 || kids.length > 16) return false;
  return style.display === "grid" || style.display === "inline-grid" || style.flexWrap === "wrap" || el.tagName === "UL" || el.tagName === "OL";
}

/** Splits page sections into animatable blocks; grids/lists are revealed child-by-child for a stagger. */
function collectTargets(main: HTMLElement) {
  const targets = new Set<HTMLElement>();

  const addBlock = (node: Element, depth: number) => {
    if (skippable(node)) return;
    const el = node as HTMLElement;
    if (depth < 4 && el.querySelector(":scope > section, :scope > article, :scope > div > section")) {
      Array.from(el.children).forEach((child) => addBlock(child, depth + 1));
      return;
    }
    if (isCollection(el)) {
      Array.from(el.children).forEach((child) => {
        if (!skippable(child)) targets.add(child as HTMLElement);
      });
      return;
    }
    targets.add(el);
  };

  const roots = main.querySelectorAll(":scope section, :scope footer, :scope > nav, :scope > div > nav");
  if (roots.length === 0) {
    Array.from(main.children).forEach((child) => addBlock(child, 0));
  }
  roots.forEach((root) => {
    if (root.parentElement?.closest("section") && root.tagName === "SECTION") return;
    Array.from(root.children).forEach((child) => addBlock(child, 0));
  });

  // Never animate both a parent and its child.
  return Array.from(targets).filter((el) => {
    let parent = el.parentElement;
    while (parent && parent !== main) {
      if (targets.has(parent)) return false;
      parent = parent.parentElement;
    }
    return true;
  });
}

/**
 * Scroll-triggered reveals for every page (Stitch "staggered reveal" spec: 50–80ms stagger,
 * cubic-bezier(0.16, 1, 0.3, 1)). Only content below the fold is hidden, so there is no flash on load.
 */
export default function MotionLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector<HTMLElement>("main");
    if (!main) return;

    const timers = new Set<number>();
    const fold = window.innerHeight * 0.92;
    const targets = collectTargets(main).filter((el) => el.getBoundingClientRect().top > fold);

    targets.forEach((el) => el.setAttribute("data-reveal", "hidden"));

    const reveal = (el: HTMLElement, delay: number) => {
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.setAttribute("data-reveal", "shown");
      const timer = window.setTimeout(() => {
        el.removeAttribute("data-reveal");
        el.style.removeProperty("--reveal-delay");
        timers.delete(timer);
      }, DURATION_MS + delay + 80);
      timers.add(timer);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        visible.forEach((entry, index) => {
          observer.unobserve(entry.target);
          reveal(entry.target as HTMLElement, Math.min(index * STAGGER_MS, MAX_DELAY_MS));
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    targets.forEach((el) => observer.observe(el));

    // Blocks hugging the page bottom may never cross the trigger line; reveal them once the end is reached.
    const onScroll = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (!atEnd) return;
      let index = 0;
      targets.forEach((el) => {
        if (el.getAttribute("data-reveal") !== "hidden") return;
        observer.unobserve(el);
        reveal(el, Math.min(index++ * STAGGER_MS, MAX_DELAY_MS));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      targets.forEach((el) => {
        el.removeAttribute("data-reveal");
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
