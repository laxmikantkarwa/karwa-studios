import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";
import { contact } from "@/components/site/site-data";
import { showcasePanels, techClusters } from "./portfolio-data";

const frontendDetails = [
  [
    "Architecture",
    "Composable React systems, HOCs, design tokens, and micro-frontend boundaries.",
  ],
  [
    "Experience",
    "140+ localized portals with accessibility, internationalization, and responsive behavior built in.",
  ],
  [
    "Performance",
    "Critical CSS, code splitting, virtualization, and sub-second initial rendering.",
  ],
  [
    "Quality",
    "Strict TypeScript, Jest regression gates, component contracts, and RFC-led delivery.",
  ],
];

const backendDetails = [
  [
    "API Design",
    "GraphQL federation and REST gateways that give frontend systems stable, explicit contracts.",
  ],
  [
    "Services",
    "Node.js services, authentication flows, cookie-secured sessions, and server-driven pagination.",
  ],
  [
    "Data",
    "Normalized state, MySQL-backed workflows, asynchronous operations, and resilient data access.",
  ],
  [
    "Delivery",
    "AWS S3 and CloudFront distribution, CI/CD pipelines, cache invalidation, and zero-downtime releases.",
  ],
];

const frontendDeliveryNotes = [
  [
    "Design-system governance",
    "Tokens are treated as an API: semantic naming, predictable variants, and documented ownership keep teams moving without visual drift.",
  ],
  [
    "Runtime resilience",
    "Error boundaries, loading states, optimistic updates, and explicit empty states turn failure paths into designed product behavior.",
  ],
  [
    "Accessibility as architecture",
    "Keyboard flow, focus visibility, contrast, reduced motion, and screen-reader semantics are verified at component boundaries.",
  ],
];

const backendDeliveryNotes = [
  [
    "Contract-first delivery",
    "Schema changes are reviewed alongside frontend consumers, keeping payloads explicit and reducing integration surprises.",
  ],
  [
    "Security boundaries",
    "Session handling, authorization, input validation, and secrets stay behind clear service boundaries rather than leaking into UI code.",
  ],
  [
    "Operational feedback",
    "Logs, health checks, deployment signals, and cache behavior make production behavior visible before users report a problem.",
  ],
];


type StackKey = "frontend" | "backend";

const sectionPadding = "px-margin md:px-margin-tablet lg:px-margin-desktop";

const layers: { key: string; label: string; detail: string; owner: StackKey }[] = [
  { key: "client", label: "CLIENT", detail: "React · TypeScript · Design tokens", owner: "frontend" },
  { key: "contract", label: "CONTRACT", detail: "GraphQL · REST · Sessions", owner: "backend" },
  { key: "data", label: "DATA", detail: "Node.js · MySQL · AWS S3/CloudFront", owner: "backend" },
];

function SectionIndex({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest uppercase">
        {label}
      </span>
      <div className="flex-1 h-[1px] bg-border-hairline" />
    </div>
  );
}

function Divider() {
  return <div className="w-full h-[1px] bg-border-hairline" />;
}

function StackSwitch({ current }: { current: StackKey }) {
  const items: { key: StackKey; href: "/frontend" | "/backend"; label: string }[] = [
    { key: "frontend", href: "/frontend", label: "FRONTEND" },
    { key: "backend", href: "/backend", label: "BACKEND" },
  ];
  return (
    <nav
      aria-label="Stack deep dives"
      className="inline-flex items-center gap-1 p-1 w-fit rounded bg-surface-subtle border border-border-hairline"
    >
      {items.map((item) => (
        <Link
          aria-current={item.key === current ? "page" : undefined}
          className={`px-2.5 py-1 rounded font-label-mono text-label-mono text-[9px] uppercase tracking-widest transition-colors ${
            item.key === current
              ? "bg-accent-lime text-surface-base"
              : "text-text-muted hover:text-text-primary"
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

function LayerStack({ current }: { current: StackKey }) {
  return (
    <div
      aria-hidden="true"
      className="w-full rounded bg-surface-subtle border border-border-hairline p-3 flex flex-col gap-2 md:p-5"
    >
      <div className="flex items-center justify-between border-b border-border-hairline pb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-accent-lime" />
          <span className="font-label-mono text-label-mono text-[9px] text-text-primary uppercase tracking-wider">
            SYSTEM_LAYERS
          </span>
        </div>
        <span className="font-label-mono text-label-mono text-[9px] text-accent-lime uppercase tracking-wider">
          {current === "frontend" ? "FOCUS: CLIENT" : "FOCUS: CONTRACT + DATA"}
        </span>
      </div>
      {layers.map((layer, index) => {
        const focused = layer.owner === current;
        return (
          <div className="flex flex-col items-stretch gap-2" key={layer.key}>
            <div
              className={`p-3 rounded bg-surface-base border flex items-center justify-between gap-3 ${
                focused ? "border-accent-lime/60 shadow-[0_0_16px_-6px_rgba(197,255,69,0.45)]" : "border-border-hairline"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className={`font-label-mono text-label-mono text-[10px] ${focused ? "text-accent-lime" : "text-text-muted"}`}>
                  {`L0${index + 1}`}
                </span>
                <span className="font-label-mono text-label-mono text-[11px] text-text-primary tracking-widest">
                  {layer.label}
                </span>
              </div>
              <span className="font-label-mono text-[9px] text-text-muted text-right truncate">{layer.detail}</span>
            </div>
            {index < layers.length - 1 && (
              <div className="flex justify-center">
                <span className="material-symbols-outlined text-[16px] text-accent-lime">south</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function DetailPage({
  current,
  eyebrow,
  title,
  description,
  details,
  otherLabel,
  otherHref,
  deliveryNotes,
}: {
  current: StackKey;
  eyebrow: string;
  title: string;
  description: string;
  details: string[][];
  otherLabel: string;
  otherHref: "/frontend" | "/backend";
  deliveryNotes: string[][];
}) {
  const signalItems =
    current === "frontend"
      ? showcasePanels.slice(0, 3).map((item) => [item.title, item.description])
      : techClusters
          .slice(2)
          .map((item) => [item.title, item.items.join(" · ")]);
  return (
    <SiteFrame tone="lime">
      <div className="flex flex-col w-full text-text-primary mx-auto max-w-[1440px]">
        {/* HERO */}
        <section className={`relative ${sectionPadding} pt-6 pb-space-xl flex flex-col gap-6 overflow-hidden md:pt-space-xl`}>
          <div className="flex items-center justify-between gap-2 border-b border-border-hairline pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-1.5 h-1.5 bg-accent-lime rounded-full shrink-0" />
              <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-widest text-text-muted truncate">
                {eyebrow}
              </span>
            </div>
            <Link
              className="flex items-center gap-1 font-label-mono text-label-mono text-[9px] text-accent-lime uppercase tracking-wider shrink-0 hover:text-text-primary transition-colors"
              href="/capabilities"
            >
              <span className="material-symbols-outlined text-[14px]">arrow_back</span>
              CAPABILITIES
            </Link>
          </div>
          <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:gap-gutter-desktop lg:items-center">
            <div className="flex flex-col gap-3 lg:col-span-7">
              <StackSwitch current={current} />
              <h1 className="font-display-hero-mobile text-display-hero-mobile text-text-primary tracking-tighter leading-[0.98] md:text-headline-lg lg:text-display-hero">
                {title}
              </h1>
              <p className="font-body-md text-body-md text-text-muted mt-2 max-w-xl md:text-body-lg">{description}</p>
              <div className="flex flex-col gap-3 mt-3 md:flex-row">
                <Link
                  className="w-full md:w-auto md:px-6 h-12 bg-accent-lime text-surface-base font-label-mono text-label-mono text-[11px] font-semibold uppercase tracking-wider rounded flex items-center justify-center gap-2 hover:translate-y-[-1px] transition-all shadow-[0_4px_20px_rgba(197,255,69,0.25)] active:scale-[0.99]"
                  href={otherHref}
                >
                  <span>Explore {otherLabel}</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <a
                  className="w-full md:w-auto md:px-6 h-12 bg-surface-subtle border border-border-hairline text-text-primary font-label-mono text-label-mono text-[11px] font-medium uppercase tracking-wider rounded flex items-center justify-center gap-2 hover:border-text-primary transition-colors active:scale-[0.99]"
                  href={contact.resume}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Open résumé</span>
                  <span className="material-symbols-outlined text-[16px] text-accent-lime">north_east</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <LayerStack current={current} />
            </div>
          </div>
        </section>
        <Divider />
        {/* 01 // SYSTEM MAP */}
        <section className={`${sectionPadding} py-space-xl flex flex-col gap-6`}>
          <SectionIndex label="01 // SYSTEM MAP" />
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary tracking-tight leading-[1.05] md:text-headline-lg">
            Where the work becomes leverage.
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {details.map(([label, copy], index) => (
              <article
                className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-2 hover:border-accent-lime transition-colors"
                key={label}
              >
                <div className="flex items-center justify-between">
                  <span className="font-label-mono text-label-mono text-[10px] text-accent-lime uppercase tracking-wider">
                    {`[0${index + 1}]`}
                  </span>
                  <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-widest">
                    {current === "frontend" ? "CLIENT_LAYER" : "SERVICE_LAYER"}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-text-primary">{label}</h3>
                <p className="font-body-sm text-body-sm text-text-muted">{copy}</p>
              </article>
            ))}
          </div>
        </section>
        <Divider />
        {/* 02 // CONNECTED SYSTEMS */}
        <section className={`${sectionPadding} py-space-xl flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:gap-gutter-desktop`}>
          <div className="flex flex-col gap-4 lg:col-span-5">
            <SectionIndex label="02 // CONNECTED SYSTEMS" />
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary tracking-tight leading-[1.05] md:text-headline-lg">
              {current === "frontend"
                ? "The interface is the visible edge of a deeper system."
                : "Infrastructure exists to make product experiences dependable."}
            </h2>
          </div>
          <div className="flex flex-col rounded bg-surface-subtle border border-border-hairline lg:col-span-7">
            {signalItems.map(([label, copy], index) => (
              <div
                className={`p-4 flex flex-col gap-1.5 ${index > 0 ? "border-t border-border-hairline" : ""}`}
                key={label}
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] text-accent-lime">bolt</span>
                  <b className="font-label-mono text-label-mono text-[11px] text-text-primary uppercase tracking-wider">
                    {label}
                  </b>
                </div>
                <span className="font-body-sm text-body-sm text-text-muted">{copy}</span>
              </div>
            ))}
          </div>
        </section>
        <Divider />
        {/* 03 // DELIVERY NOTES */}
        <section className={`${sectionPadding} py-space-xl flex flex-col gap-6`}>
          <SectionIndex label="03 // DELIVERY NOTES" />
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary tracking-tight leading-[1.05] md:text-headline-lg">
            Details that hold up after launch.
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {deliveryNotes.map(([noteTitle, copy], index) => (
              <article
                className="p-4 rounded bg-surface-subtle border border-border-hairline flex gap-4"
                key={noteTitle}
              >
                <span className="font-label-mono text-label-mono text-[10px] text-accent-lime pt-1 shrink-0">
                  {`0${index + 1}`}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline-sm text-headline-sm text-text-primary">{noteTitle}</h3>
                  <p className="font-body-sm text-body-sm text-text-muted">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Divider />
        {/* 04 // NEXT */}
        <section className={`${sectionPadding} py-space-xl flex flex-col gap-6`}>
          <SectionIndex label="04 // CONTINUE" />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {[
              { href: otherHref, label: `Explore ${otherLabel}`, icon: "arrow_forward" },
              { href: "/capabilities", label: "All capabilities", icon: "grid_view" },
              { href: "/", label: "Back to portfolio", icon: "arrow_back" },
            ].map((link) => (
              <Link
                className="w-full py-3 rounded bg-surface-elevated border border-border-hairline text-text-primary font-label-mono text-label-mono text-[10px] uppercase tracking-wider flex items-center justify-between px-3 hover:bg-accent-lime hover:text-surface-base hover:border-accent-lime transition-all"
                href={link.href}
                key={link.href}
              >
                <span>{link.label}</span>
                <span className="material-symbols-outlined text-[14px]">{link.icon}</span>
              </Link>
            ))}
            <a
              className="w-full py-3 rounded bg-surface-elevated border border-border-hairline text-text-primary font-label-mono text-label-mono text-[10px] uppercase tracking-wider flex items-center justify-between px-3 hover:bg-accent-lime hover:text-surface-base hover:border-accent-lime transition-all"
              href={contact.resume}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Open résumé</span>
              <span className="material-symbols-outlined text-[14px]">north_east</span>
            </a>
          </div>
          <p className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-widest border-t border-border-hairline pt-4">
            {"Frontend specialization · Full-stack perspective · Pune / Global"}
          </p>
        </section>
      </div>
    </SiteFrame>
  );
}

export function FrontendPage() {
  return (
    <DetailPage
      current="frontend"
      eyebrow="01 // FRONTEND ARCHITECTURE"
      title="Interfaces that carry the system."
      description="Frontend architecture is my specialization: designing resilient React platforms where accessibility, performance, design systems, and product velocity reinforce each other."
      details={frontendDetails}
      otherLabel="backend systems"
      otherHref="/backend"
      deliveryNotes={frontendDeliveryNotes}
    />
  );
}

export function BackendPage() {
  return (
    <DetailPage
      current="backend"
      eyebrow="02 // BACKEND SYSTEMS"
      title="Services that make the interface reliable."
      description="I work across the stack to make frontend promises real: explicit APIs, durable data flows, secure sessions, and cloud delivery that stays observable under pressure."
      details={backendDetails}
      otherLabel="frontend architecture"
      otherHref="/frontend"
      deliveryNotes={backendDeliveryNotes}
    />
  );
}
