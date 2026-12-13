"use client";

import { useState } from "react";
import { techClusters } from "@/components/portfolio-data";

type Capability = {
  index: string;
  title: string;
  summary: string;
  chips: readonly string[];
  specLabel: string;
  specValue: string;
  specClassName: string;
};

const capabilities: Capability[] = [
  {
    index: "01",
    title: "Frontend Architecture",
    summary: "Composable React platforms with strict TypeScript contracts, reusable HOCs, and micro-frontend boundaries.",
    chips: ["React", "Redux Toolkit", "Redux-Saga", "TypeScript", "HOC Design", "Micro-Frontends"],
    specLabel: "PRODUCTION_READINESS",
    specValue: "TIER_1 // 8+ YRS",
    specClassName: "bg-surface-container-low",
  },
  {
    index: "02",
    title: "Full-Stack & APIs",
    summary: "Node.js services and GraphQL / REST contracts that give frontend systems stable, explicit data.",
    chips: techClusters[2].items,
    specLabel: "API_CONTRACTS",
    specValue: "GRAPHQL // REST",
    specClassName: "bg-surface-container-lowest",
  },
  {
    index: "03",
    title: "Performance & Creative UI",
    summary: "Sub-second renders, virtualized data tables, and fluid 60fps motion across 140+ global sites.",
    chips: ["Critical CSS", "Code Splitting", "50k-Row Virtualization", "60fps Motion"],
    specLabel: "LOAD_TIME",
    specValue: "-70% // 0.9S RENDER",
    specClassName: "bg-surface-container-lowest",
  },
  {
    index: "04",
    title: "Design Systems & Delivery",
    summary: "Design tokens, accessible primitives, Jest regression gates, and zero-downtime cloud releases.",
    chips: ["Design Tokens", "WCAG 2.1 AA", "Jest", "GitLab CI/CD", "AWS S3/CloudFront"],
    specLabel: "DX_STANDARD",
    specValue: "ZERO_DOWNTIME",
    specClassName: "bg-surface-container-lowest",
  },
];

export function CapabilitiesMatrix() {
  const [expanded, setExpanded] = useState<boolean[]>(() => capabilities.map((_, i) => i === 0));

  const toggle = (i: number) =>
    setExpanded((prev) => prev.map((value, j) => (j === i ? !value : value)));

  return (
    <section className="flex flex-col gap-space-sm md:grid md:grid-cols-2 md:items-start" id="capabilities-matrix">
      {capabilities.map((cap, i) => {
        const isExpanded = expanded[i];
        const bodyId = `capability-body-${cap.index}`;
        return (
          <div
            className={`capability-card ${isExpanded ? "bg-surface-container" : "bg-surface-container-low"} rounded-xl overflow-hidden ${isExpanded ? "shadow-md" : "shadow-sm"} transition-colors duration-200`}
            data-expanded={String(isExpanded)}
            key={cap.index}
          >
            <button
              aria-controls={bodyId}
              aria-expanded={isExpanded}
              className="capability-trigger w-full p-space-md flex items-start justify-between gap-space-md text-left focus:outline-none"
              onClick={() => toggle(i)}
              type="button"
            >
              <div className="flex items-start gap-space-md min-w-0">
                <span
                  className={`capability-index font-label-lg text-label-lg ${isExpanded ? "text-primary-fixed" : "text-on-surface-variant"} pt-0.5 shrink-0`}
                >
                  {cap.index}
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">{cap.title}</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">{cap.summary}</p>
                </div>
              </div>
              <span
                className={`capability-icon material-symbols-outlined ${isExpanded ? "text-primary-fixed" : "text-on-surface-variant"} transition-transform duration-200 ${isExpanded ? "rotate-180 " : ""}shrink-0`}
              >
                expand_more
              </span>
            </button>
            <div
              className={`capability-body ${isExpanded ? "" : "hidden "}px-space-md pb-space-md flex flex-col gap-space-md`}
              id={bodyId}
            >
              <div className="flex flex-wrap gap-1.5">
                {cap.chips.map((chip, chipIndex) => (
                  <span
                    className={`px-2.5 py-1 rounded-lg bg-surface-container-high font-label-sm text-label-sm ${chipIndex === 0 ? "text-primary-fixed" : "text-on-surface"}`}
                    key={chip}
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <div className={`${cap.specClassName} rounded-lg p-space-sm flex items-center justify-between`}>
                <span className="font-label-sm text-label-sm text-on-surface-variant">{cap.specLabel}</span>
                <span className="font-label-sm text-label-sm text-primary-fixed">{cap.specValue}</span>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
