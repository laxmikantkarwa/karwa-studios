import Link from "next/link";
import type { ReactNode } from "react";
import MotionLayer from "./motion-layer";
import ScrollProgress from "./scroll-progress";
import VideoBackdrop from "./video-backdrop";
import { navItems, type NavKey } from "./site-data";

/**
 * Tones mirror how each Stitch screen renders its chrome:
 * - "lime":  default acid-lime chrome (Work, Contact).
 * - "oxide": hard-coded orange chrome (About, Playground, Deep Case Study).
 * - "home":  lime classes re-mapped by `.theme-oxide`, with the beige avatar from the Home screen.
 */
export type ChromeTone = "lime" | "oxide" | "home";

type BackLink = { href: string; eyebrow: string; title: string; label: string };

function StatusBadge({ tone }: { tone: ChromeTone }) {
  const oxide = tone === "oxide";
  return (
    <div
      className={
        oxide
          ? "flex items-center gap-1.5 px-2 py-1 rounded bg-[#1B1A18] border border-[#312E29] shadow-[0_0_12px_-2px_rgba(255,87,34,0.2)]"
          : "flex items-center gap-1.5 px-2 py-1 rounded bg-surface-subtle shadow-[0_0_12px_-2px_rgba(197,255,69,0.12)]"
      }
    >
      <span
        className={
          oxide
            ? "w-1.5 h-1.5 rounded-full bg-[#FF5722] shadow-[0_0_6px_#FF5722] animate-[pulse-glow_2s_infinite]"
            : "w-1.5 h-1.5 rounded-full bg-accent-lime shadow-[0_0_6px_#C5FF45] animate-[pulse-glow_2s_infinite]"
        }
      />
      <span
        className={`font-label-mono text-label-mono text-[8px] uppercase tracking-wider hidden sm:inline ${oxide ? "text-[#FF5722]" : "text-accent-lime"}`}
      >
        [AVAILABLE]
      </span>
      <span
        className={`font-label-mono text-label-mono text-[8px] uppercase tracking-wider inline sm:hidden ${oxide ? "text-[#FF5722]" : "text-accent-lime"}`}
      >
        AVAIL
      </span>
    </div>
  );
}

function Avatar({ tone }: { tone: ChromeTone }) {
  if (tone === "oxide") {
    return (
      <Link
        aria-label="About Laxmikant Karwa"
        className="w-8 h-8 rounded-full bg-[#242321] border border-[#312E29] flex items-center justify-center shrink-0 ml-1"
        href="/about"
      >
        <span className="material-symbols-outlined text-[#EDE8E1] text-[18px]">person</span>
      </Link>
    );
  }
  return (
    <Link
      aria-label="About Laxmikant Karwa"
      className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 ml-1"
      href="/about"
      style={tone === "home" ? { backgroundColor: "rgb(214, 197, 165)", color: "rgb(17, 17, 16)" } : undefined}
    >
      <span
        className="material-symbols-outlined text-on-primary text-[18px]"
        style={tone === "home" ? { color: "rgb(17, 17, 16)" } : undefined}
      >
        person
      </span>
    </Link>
  );
}

function DesktopNav({ active, tone }: { active?: NavKey; tone: ChromeTone }) {
  const activeClass = tone === "oxide" ? "text-[#FF5722] border-[#FF5722]" : "text-accent-lime border-accent-lime";
  return (
    <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
      {navItems.map((item) => (
        <Link
          aria-current={item.key === active ? "page" : undefined}
          className={`px-3 py-2 border-b font-label-mono text-label-mono text-[10px] uppercase tracking-wider transition-colors ${
            item.key === active ? activeClass : "border-transparent text-text-muted hover:text-text-primary"
          }`}
          href={item.href}
          key={item.key}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader({
  active,
  tone = "lime",
  back,
}: {
  active?: NavKey;
  tone?: ChromeTone;
  back?: BackLink;
}) {
  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface-base/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(0,0,0,0.6)]">
      <div className="h-16 px-margin md:px-margin-tablet lg:px-margin-desktop max-w-[1440px] mx-auto flex items-center justify-between gap-space-sm">
        {back ? (
          <div className="flex items-center gap-space-sm min-w-0">
            <Link
              aria-label={back.label}
              className="w-11 h-11 flex items-center justify-center -ml-2 text-text-primary hover:text-accent-lime transition-colors"
              href={back.href}
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back</span>
            </Link>
            <div className="flex flex-col min-w-0">
              <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-[0.14em] text-accent-lime leading-none">
                {back.eyebrow}
              </span>
              <span className="font-headline-sm text-headline-sm text-[16px] truncate tracking-tight text-text-primary mt-0.5">
                {back.title}
              </span>
            </div>
          </div>
        ) : (
          <Link className="flex flex-col min-w-0 justify-center" href="/">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="font-headline-sm text-headline-sm uppercase tracking-tight text-text-primary text-[15px]">
                KARWA® STUDIOS
              </span>
            </div>
            <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-[0.14em] text-text-muted mt-0.5">
              CREATIVE ENGINEERING
            </span>
          </Link>
        )}
        <DesktopNav active={active} tone={tone} />
        <div className="flex items-center gap-space-xs shrink-0">
          {!back && <StatusBadge tone={tone} />}
          <Avatar tone={tone} />
        </div>
      </div>
      <ScrollProgress className={tone === "oxide" ? "bg-[#FF5722] shadow-[0_0_8px_#FF5722]" : undefined} />
    </header>
  );
}

export function BottomNav({ active, tone = "lime" }: { active?: NavKey; tone?: ChromeTone }) {
  return (
    <nav
      aria-label="Primary"
      className="md:hidden fixed bottom-0 w-full z-50 pb-safe bg-surface-base/95 backdrop-blur-xl shadow-[0_-4px_24px_rgba(0,0,0,0.7)]"
    >
      <div className="flex justify-around items-stretch h-16 px-1">
        {navItems.map((item) => {
          const isActive = item.key === active;
          const activeClass =
            tone === "oxide"
              ? "transition-colors text-[#FF5722] border-t-2 border-[#FF5722]"
              : "transition-colors text-accent-lime border-t border-accent-lime";
          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={`flex-1 flex flex-col items-center justify-center gap-1 min-h-[44px] min-w-[44px] ${
                isActive ? activeClass : "text-text-muted hover:text-text-primary transition-colors"
              }`}
              href={item.href}
              key={item.key}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span
                className={`font-label-mono text-label-mono text-[9px] uppercase tracking-wider ${
                  isActive && tone === "oxide" ? "font-semibold" : ""
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/** Page frame shared by every route: theme scope, fixed header, bottom tab bar and safe spacing. */
export function SiteFrame({
  active,
  tone = "lime",
  theme,
  back,
  children,
  mainClassName = "pb-24 md:pb-0",
  showBottomNav = true,
  backdropVideo,
}: {
  active?: NavKey;
  tone?: ChromeTone;
  theme?: "oxide" | "v1";
  back?: BackLink;
  children: ReactNode;
  mainClassName?: string;
  showBottomNav?: boolean;
  backdropVideo?: { src: string; poster: string };
}) {
  return (
    <div
      className={`${theme === "oxide" ? "theme-oxide" : ""} bg-surface-base text-text-primary antialiased flex flex-col min-h-screen selection:bg-accent-lime selection:text-surface-base`}
    >
      {backdropVideo && <VideoBackdrop {...backdropVideo} />}
      <SiteHeader active={active} back={back} tone={tone} />
      <main
        className={`${theme === "v1" ? "theme-v1" : ""} page-enter flex flex-col relative z-10 w-full pt-16 ${backdropVideo ? "bg-transparent" : theme === "v1" ? "bg-surface" : "bg-surface-base"} min-h-screen ${mainClassName}`}
      >
        {children}
      </main>
      {showBottomNav && <BottomNav active={active} tone={tone} />}
      <MotionLayer />
    </div>
  );
}
