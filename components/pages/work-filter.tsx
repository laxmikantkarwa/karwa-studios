"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const ACTIVE_CLASS =
  "filter-btn active shrink-0 px-3.5 py-1.5 rounded-sm bg-accent-lime text-on-primary font-label-mono text-label-mono text-[11px] uppercase tracking-wider transition-all shadow-sm";
const INACTIVE_CLASS =
  "filter-btn shrink-0 px-3.5 py-1.5 rounded-sm bg-surface-subtle text-text-muted hover:text-text-primary font-label-mono text-label-mono text-[11px] uppercase tracking-wider transition-all";

type FilterState = { filter: string; setFilter: (filter: string) => void };

const WorkFilterContext = createContext<FilterState>({ filter: "all", setFilter: () => {} });

export function WorkFilterProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState("all");
  return <WorkFilterContext.Provider value={{ filter, setFilter }}>{children}</WorkFilterContext.Provider>;
}

export function FilterButton({ filter, children }: { filter: string; children: ReactNode }) {
  const { filter: current, setFilter } = useContext(WorkFilterContext);
  const active = current === filter;
  return (
    <button
      aria-pressed={active}
      className={active ? ACTIVE_CLASS : INACTIVE_CLASS}
      data-filter={filter}
      onClick={() => setFilter(filter)}
      type="button"
    >
      {children}
    </button>
  );
}

export function ProjectItem({
  category,
  className,
  children,
}: {
  category: string;
  className: string;
  children: ReactNode;
}) {
  const { filter } = useContext(WorkFilterContext);
  const visible = filter === "all" || filter === category;
  return (
    <article className={className} data-category={category} style={visible ? undefined : { display: "none" }}>
      {children}
    </article>
  );
}

/** Empty state: visible only when the active filter matches none of `categories`. */
export function NoProjectsView({
  categories,
  className,
  children,
}: {
  categories: string[];
  className: string;
  children: ReactNode;
}) {
  const { filter } = useContext(WorkFilterContext);
  const empty = filter !== "all" && !categories.includes(filter);
  const classes = empty ? className.split(" ").filter((c) => c !== "hidden").join(" ") : className;
  return (
    <div className={classes} hidden={!empty} id="no-projects-view">
      {children}
    </div>
  );
}

export function ResetFilterButton({ className, children }: { className: string; children: ReactNode }) {
  const { setFilter } = useContext(WorkFilterContext);
  return (
    <button className={className} id="reset-filter-btn" onClick={() => setFilter("all")} type="button">
      {children}
    </button>
  );
}
