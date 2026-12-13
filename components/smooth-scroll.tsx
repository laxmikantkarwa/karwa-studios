"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getLenis, setLenis, smoothScrollTo } from "./site/scroll";

function hashTarget(hash: string) {
  if (!hash || hash === "#") return null;
  try {
    return document.querySelector<HTMLElement>(decodeURIComponent(hash));
  } catch {
    return null;
  }
}

/** Global Lenis smooth scrolling: wheel/trackpad easing, in-page anchors, and hash targets after navigation. */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      anchors: false,
    });
    setLenis(lenis);

    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      const target = hashTarget(url.hash);
      if (!target) return;
      event.preventDefault();
      window.history.pushState(null, "", url.hash);
      smoothScrollTo(target);
    };

    document.addEventListener("click", onAnchorClick);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("click", onAnchorClick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  // On route change: drop leftover momentum from the previous page and glide to a #hash target if present.
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.stop();
      lenis.start();
      lenis.resize();
    }
    const target = hashTarget(window.location.hash);
    if (!target) return;
    const timer = window.setTimeout(() => smoothScrollTo(target), 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
