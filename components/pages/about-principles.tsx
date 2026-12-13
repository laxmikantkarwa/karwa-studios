"use client";

import { useState } from "react";

const principles = [
  {
    index: "[01]",
    title: "Think beyond the interface.",
    body: "Great products are built by deeply interrogating the underlying problem space, not just executing screen designs. Every atom, component, and state mutation must justify its computational and cognitive weight across the end-to-end user journey.",
  },
  {
    index: "[02]",
    title: "Engineering with intention.",
    body: "Maintainable architecture, deterministic state transitions, accessibility contracts (WCAG 2.1 AAA compliance), and uncompromising zero-jank frame budgets are non-negotiable fundamentals of production craft.",
  },
  {
    index: "[03]",
    title: "Design is part of engineering.",
    body: "A software experience is never truly complete until tactile micro-interactions, spring dynamics, responsive ergonomics, and visual rhythm operate in seamless harmony. Form and function share the same engine.",
  },
];

/** Stitch `togglePrinciple`: single-open accordion over `.philosophy-item`; card 01 starts open. */
export default function AboutPrinciples() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-space-xs md:grid md:grid-cols-3 md:items-start md:gap-space-md" id="principlesDeck">
      {principles.map((principle, i) => {
        const isOpen = openIndex === i;
        const contentId = `principle-content-${i + 1}`;
        return (
          <div className="philosophy-item rounded-lg bg-surface-subtle overflow-hidden transition-all duration-300" key={principle.index}>
            {" "}
            <button
              aria-controls={contentId}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between p-space-md text-left focus:outline-none"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              type="button"
            >
              <div className="flex items-center gap-space-sm">
                <span className="font-label-mono text-label-mono text-accent-lime text-[12px]">
                  {principle.index}
                </span>
                <span className="font-headline-sm text-headline-sm text-[17px] text-text-primary">
                  {principle.title}
                </span>
              </div>
              <span
                className={`material-symbols-outlined text-text-muted text-[20px] transition-transform duration-300 icon-arrow${isOpen ? " rotate-180" : ""}`}
              >
                keyboard_arrow_down
              </span>
            </button>
            {" "}
            <div
              className={`philosophy-content${isOpen ? "" : " hidden"} px-space-md pb-space-md text-text-muted font-body-sm text-body-sm leading-relaxed`}
              id={contentId}
            >
              {" "}{principle.body}{" "}
            </div>
            {" "}
          </div>
        );
      })}
    </div>
  );
}
