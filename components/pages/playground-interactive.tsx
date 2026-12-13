"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Filter = { category: string | null; setCategory: (category: string) => void };

const FilterContext = createContext<Filter>({ category: null, setCategory: () => {} });

/** Shares the selected category between the filter pills and the experiment cards (Stitch `initPlayground` §1). */
export function PlaygroundFilterProvider({ children }: { children: ReactNode }) {
  const [category, setCategory] = useState<string | null>(null);
  return <FilterContext.Provider value={{ category, setCategory }}>{children}</FilterContext.Provider>;
}

const pills = [
  { category: "all", label: "[All Studies (04)]" },
  { category: "ai", label: "AI & Local LLMs" },
  { category: "coding", label: "Creative Coding" },
  { category: "motion", label: "Motion & Physics" },
  { category: "microui", label: "Micro-UI" },
];

const initialActivePill =
  "filter-pill shrink-0 px-3 py-1.5 rounded bg-[#FF5722] text-[#111110] font-label-mono text-[10px] tracking-wider uppercase font-semibold transition-all shadow-[0_0_12px_rgba(255,87,34,0.3)]";
const initialPill =
  "filter-pill shrink-0 px-3 py-1.5 rounded bg-[#1B1A18] border border-[#262522] text-[#A19C93] hover:text-[#EDE8E1] hover:border-[#312E29] font-label-mono text-[10px] tracking-wider uppercase transition-all";
// Class strings the Stitch script assigns once any pill has been clicked.
const scriptActivePill =
  "filter-pill shrink-0 px-3 py-1.5 rounded bg-accent-lime-muted text-accent-lime font-label-mono text-[10px] tracking-wider uppercase transition-all";
const scriptPill =
  "filter-pill shrink-0 px-3 py-1.5 rounded bg-surface-elevated text-text-muted hover:text-text-primary font-label-mono text-[10px] tracking-wider uppercase transition-all";

export function FilterPills() {
  const { category, setCategory } = useContext(FilterContext);
  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-space-lg pb-1" id="filter-container">
      {pills.map((pill) => {
        const className =
          category === null
            ? pill.category === "all"
              ? initialActivePill
              : initialPill
            : pill.category === category
              ? scriptActivePill
              : scriptPill;
        return (
          <button
            aria-pressed={(category ?? "all") === pill.category}
            className={className}
            data-category={pill.category}
            key={pill.category}
            onClick={() => setCategory(pill.category)}
            type="button"
          >
            {pill.label}
          </button>
        );
      })}
    </div>
  );
}

export function ExperimentCard({
  cat,
  className,
  id,
  children,
}: {
  cat: string;
  className: string;
  id?: string;
  children: ReactNode;
}) {
  const { category } = useContext(FilterContext);
  const style =
    category === null ? undefined : { display: category === "all" || category === cat ? "flex" : "none" };
  return (
    <article className={className} data-cat={cat} id={id} style={style}>
      {children}
    </article>
  );
}

const weights = ["font-thin", "font-light", "font-normal", "font-semibold", "font-bold", "font-black"];

function pickRandomWeight() {
  return weights[Math.floor(Math.random() * weights.length)];
}

const cells = [
  {
    letter: "K",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#312E29] flex items-center justify-center font-display-hero-mobile text-2xl text-[#EDE8E1] cursor-pointer active:text-[#FF5722] transition-all",
  },
  {
    letter: "A",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#FF5722]/50 flex items-center justify-center font-display-hero-mobile text-2xl text-[#FF5722] cursor-pointer active:text-[#EDE8E1] transition-all font-bold",
  },
  {
    letter: "R",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#312E29] flex items-center justify-center font-display-hero-mobile text-2xl text-[#EDE8E1] cursor-pointer active:text-[#FF5722] transition-all",
  },
  {
    letter: "W",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#312E29] flex items-center justify-center font-display-hero-mobile text-2xl text-[#D6C5A5] cursor-pointer active:text-[#FF5722] transition-all font-light",
  },
  {
    letter: "A",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#312E29] flex items-center justify-center font-display-hero-mobile text-2xl text-[#EDE8E1] cursor-pointer active:text-[#FF5722] transition-all",
  },
  {
    letter: "S",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#312E29] flex items-center justify-center font-display-hero-mobile text-2xl text-[#EDE8E1] cursor-pointer active:text-[#FF5722] transition-all font-bold",
  },
  {
    letter: "T",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#D6C5A5]/50 flex items-center justify-center font-display-hero-mobile text-2xl text-[#D6C5A5] cursor-pointer active:text-[#FF5722] transition-all",
  },
  {
    letter: "D",
    className:
      "matrix-cell h-16 rounded bg-[#242321] border border-[#312E29] flex items-center justify-center font-display-hero-mobile text-2xl text-[#EDE8E1] cursor-pointer active:text-[#FF5722] transition-all font-extralight",
  },
];

type CellState = { weight: string | null; lime: boolean };

function cellClassName(base: string, { weight, lime }: CellState) {
  const classes = base.split(" ");
  const withWeight = weight ? [...classes.filter((c) => !weights.includes(c)), weight] : classes;
  return (lime ? [...withWeight, "text-accent-lime"] : withWeight).join(" ");
}

/** Stitch `initPlayground` §2: tapping a glyph swaps in a random weight and toggles `text-accent-lime`. */
export function KineticTypeMatrix() {
  const [states, setStates] = useState<CellState[]>(() => cells.map(() => ({ weight: null, lime: false })));

  const modulate = (index: number) => {
    const randomWeight = pickRandomWeight();
    setStates((prev) => prev.map((s, i) => (i === index ? { weight: randomWeight, lime: !s.lime } : s)));
  };

  return (
    <div className="grid grid-cols-4 gap-2 w-full max-w-xs py-2">
      {cells.map((cell, i) => (
        <div
          className={cellClassName(cell.className, states[i])}
          data-letter={cell.letter}
          key={`${cell.letter}-${i}`}
          onClick={() => modulate(i)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              modulate(i);
            }
          }}
          role="button"
          tabIndex={0}
        >
          {cell.letter}
        </div>
      ))}
    </div>
  );
}
