"use client";

import { smoothScrollTo } from "@/components/site/scroll";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contact } from "@/components/site/site-data";

const istFormatter = () =>
  new Intl.DateTimeFormat([], {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

/** Live IST clock; renders the Stitch placeholder on the server and starts ticking after mount. */
export function IstClock({ className }: { className: string }) {
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    let formatter: Intl.DateTimeFormat;
    try {
      formatter = istFormatter();
    } catch {
      return;
    }
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className} id="live-ist-clock" suppressHydrationWarning>
      IST: {time}
    </span>
  );
}

const scopes = [
  { id: "frontend", label: "Frontend Architecture" },
  { id: "design-systems", label: "Design Systems as Code" },
  { id: "ai-agents", label: "AI & Agentic Workflows" },
  { id: "creative-eng", label: "Creative Engineering" },
] as const;

const timelines = [
  { value: "immediate", label: "Immediate Deployment (< 2 weeks)" },
  { value: "q1", label: "Q1 2027 Engagement" },
  { value: "q2", label: "Q2 2027 Architecture" },
  { value: "flexible", label: "Flexible / Advisory Retainer" },
] as const;

const PILL_IDLE =
  "scope-pill px-3 py-1.5 rounded-full bg-surface-elevated text-text-primary font-label-mono text-label-mono text-[10px] uppercase tracking-wider transition-all duration-150 active:scale-95";
const PILL_SELECTED =
  "scope-pill px-3 py-1.5 rounded-full font-label-mono text-label-mono text-[10px] uppercase tracking-wider transition-all duration-150 active:scale-95 bg-accent-lime-muted text-accent-lime";

const BANNER =
  "items-center gap-2 p-3 rounded bg-accent-lime-muted text-accent-lime font-label-mono text-label-mono text-[10px] tracking-wide";

type SubmitState = "idle" | "sending" | "sent";

/** Scope multi-select + inquiry form. Submitting opens a pre-filled mailto: draft, then plays the Stitch success sequence. */
export function ContactInquiry() {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<SubmitState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const value = (id: string) =>
      (fields.namedItem(id) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null)?.value.trim() ?? "";

    const name = value("client-name");
    const timelineValue = value("client-timeline");
    const timeline = timelines.find((t) => t.value === timelineValue)?.label ?? timelineValue;
    const scopeLabels = scopes.filter((s) => selected.includes(s.id)).map((s) => s.label);

    const subject = `Project inquiry — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${value("client-email")}`,
      `Timeline: ${timeline}`,
      `Scope: ${scopeLabels.length ? scopeLabels.join(", ") : "Not specified"}`,
      "",
      "Brief:",
      value("client-brief"),
    ].join("\n");

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus("sending");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("sent"), 1100);
  };

  return (
    <>
      {/* Step A: Scope Pills */}
      <div className="flex flex-col gap-2">
        <label className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider flex items-center justify-between">
          <span>
            [A] SCOPE SELECTION (MULTI)
          </span>
          <span aria-live="polite" className="text-accent-lime text-[9px]" id="selected-scope-counter">
            {selected.length} SELECTED
          </span>
        </label>
        <div className="flex flex-wrap gap-2" id="scope-pills-group">
          {scopes.map((scope) => {
            const isSelected = selected.includes(scope.id);
            return (
              <button
                aria-pressed={isSelected}
                className={isSelected ? PILL_SELECTED : PILL_IDLE}
                data-scope={scope.id}
                key={scope.id}
                onClick={() => toggle(scope.id)}
                type="button"
              >
                {" "}{scope.label}{" "}
              </button>
            );
          })}
        </div>
      </div>
      {/* Step B: High Contrast Form Fields Container */}
      <form className="flex flex-col gap-space-sm bg-surface-subtle p-space-md rounded-xl shadow-lg md:p-space-lg" id="contact-form" onSubmit={handleSubmit}>
        {/* Field 01: Name */}
        <div className="flex flex-col gap-1.5">
          <label className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider flex items-center justify-between" htmlFor="client-name">
            <span>
              01. FULL NAME / IDENTITY *
            </span>
            <span className="text-text-muted text-[9px] font-code-md opacity-70">
              STRING
            </span>
          </label>
          <div className="relative flex items-center">
            <input autoComplete="name" className="w-full bg-surface-container-lowest text-text-primary px-3.5 py-3 rounded-lg font-body-sm text-body-sm placeholder:text-text-muted/40 focus:outline-none focus:bg-surface-elevated transition-colors" id="client-name" placeholder="Ada Lovelace" required type="text" />
          </div>
        </div>
        {/* Field 02: Work Email */}
        <div className="flex flex-col gap-1.5">
          <label className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider flex items-center justify-between" htmlFor="client-email">
            <span>
              02. WORK EMAIL *
            </span>
            <span className="text-text-muted text-[9px] font-code-md opacity-70">
              RFC 5322
            </span>
          </label>
          <div className="relative flex items-center">
            <input autoComplete="email" className="w-full bg-surface-container-lowest text-text-primary px-3.5 py-3 rounded-lg font-body-sm text-body-sm placeholder:text-text-muted/40 focus:outline-none focus:bg-surface-elevated transition-colors" id="client-email" placeholder="ada@analytical.io" required type="email" />
          </div>
        </div>
        {/* Field 03: Expected Timeline Dropdown */}
        <div className="flex flex-col gap-1.5">
          <label className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider flex items-center justify-between" htmlFor="client-timeline">
            <span>
              03. EXPECTED TIMELINE
            </span>
            <span className="text-text-muted text-[9px] font-code-md opacity-70">
              HORIZON
            </span>
          </label>
          <div className="relative flex items-center">
            <select className="w-full appearance-none bg-surface-container-lowest text-text-primary px-3.5 py-3 rounded-lg font-body-sm text-body-sm focus:outline-none focus:bg-surface-elevated transition-colors cursor-pointer" defaultValue="q1" id="client-timeline">
              {timelines.map((timeline) => (
                <option className="bg-surface-container-high text-text-primary" key={timeline.value} value={timeline.value}>
                  {timeline.label}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined pointer-events-none absolute right-3 text-text-muted text-[18px]">
              {" "}unfold_more{" "}
            </span>
          </div>
        </div>
        {/* Field 04: Project Brief / Challenge */}
        <div className="flex flex-col gap-1.5">
          <label className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider flex items-center justify-between" htmlFor="client-brief">
            <span>
              04. PROJECT BRIEF / CHALLENGE *
            </span>
            <span className="text-text-muted text-[9px] font-code-md opacity-70">
              PAYLOAD
            </span>
          </label>
          <textarea className="w-full bg-surface-container-lowest text-text-primary px-3.5 py-3 rounded-lg font-body-sm text-body-sm placeholder:text-text-muted/40 focus:outline-none focus:bg-surface-elevated transition-colors resize-none leading-relaxed" id="client-brief" placeholder="Share your architecture goals, performance bottlenecks, or what we're creating together..." required rows={4} />
        </div>
        {/* Primary CTA Button */}
        <button className="w-full mt-2 py-3.5 px-4 rounded bg-accent-lime text-surface-base font-label-mono text-label-mono text-[11px] uppercase tracking-wider font-semibold flex items-center justify-center gap-2 active:scale-[0.99] transition-all shadow-[0_4px_20px_rgba(197,255,69,0.22)]" disabled={status !== "idle"} id="submit-btn" type="submit">
          {status === "idle" && (
            <>
              <span>
                TRANSMIT INQUIRY
              </span>
              <span className="material-symbols-outlined text-[16px] transition-transform duration-200 group-hover:translate-x-1">
                arrow_forward
              </span>
            </>
          )}
          {status === "sending" && (
            <>
              <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
              <span>ENCRYPTING &amp; DISPATCHING...</span>
            </>
          )}
          {status === "sent" && (
            <>
              <span className="material-symbols-outlined text-[16px]">done</span>
              <span>PAYLOAD DISPATCHED</span>
            </>
          )}
        </button>
        {/* Feedback Banner (Hidden by default) */}
        <div className={status === "sent" ? `${BANNER} flex` : `hidden ${BANNER}`} id="form-success-banner" role="status">
          {" "}
          <span className="material-symbols-outlined text-[18px]">
            check_circle
          </span>
          {" "}
          <span>
            TRANSMISSION CONFIRMED. DISPATCH RECEIVED UNDER SLA.
          </span>
          {" "}
        </div>
      </form>
    </>
  );
}

export function ScrollTopButton({ className, children }: { className: string; children: ReactNode }) {
  return (
    <button className={className} onClick={() => smoothScrollTo(0)} type="button">
      {children}
    </button>
  );
}
