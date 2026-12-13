import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";
import { CapabilitiesMatrix } from "./capabilities-matrix";

export default function CapabilitiesPage() {
  return (
    <SiteFrame theme="v1" tone="lime" mainClassName="px-space-md pb-20 md:pb-0 bg-surface">
      <div className="flex flex-col w-full gap-space-lg pb-space-lg mx-auto max-w-6xl md:px-margin-tablet md:pt-space-lg md:pb-space-2xl lg:px-0">
        {/* Editorial Header */}
        <section className="flex flex-col gap-space-sm pt-space-xs">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase text-primary-fixed tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed animate-pulse">
              </span>
              {"SYSTEM_SPECS // V4.2"}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {"8+ YRS // 140+ SITES"}
            </span>
          </div>
          <h1 className="font-display-xl-mobile text-display-xl-mobile text-on-surface md:text-display-lg lg:text-display-xl">
            {" "}Capabilities &amp; Stack{" "}
          </h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant md:max-w-2xl md:text-body-lg">
            {" "}Production-hardened engineering across frontend architecture, full-stack APIs, and 60fps creative interfaces — 8+ years, 140+ global sites, and up to 70% faster load times.{" "}
          </p>
        </section>
        {/* Live Telemetry / Stack Distribution Strip */}
        <section className="bg-surface-container-low rounded-xl p-space-md shadow-sm flex items-center justify-between gap-space-md">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
              CORE_FOCUS
            </span>
            <span className="font-headline-sm text-headline-sm text-on-surface truncate">
              Systems + Craft
            </span>
          </div>
          <div className="flex items-center gap-space-sm shrink-0">
            <svg aria-hidden="true" className="w-24 h-8 text-primary-fixed" fill="none" viewBox="0 0 96 32">
              <path d="M2 24L14 18L26 21L38 10L50 14L62 6L74 12L86 4L94 8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75">
              </path>
              <circle cx="86" cy="4" fill="currentColor" r="2.5">
              </circle>
            </svg>
            <div className="flex flex-col items-end">
              <span className="font-label-md text-label-md text-primary-fixed">
                60 FPS
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                TARGET
              </span>
            </div>
          </div>
        </section>
        {/* Interactive 01-04 Capabilities Matrix */}
        <CapabilitiesMatrix />
        {/* Architecture Advisory Engagement Model Summary */}
        <section className="bg-surface-container-high rounded-xl p-space-md shadow-lg flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase text-primary-fixed">
              ENGAGEMENT_MODEL
            </span>
            <span className="material-symbols-outlined text-primary-fixed text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-headline-md text-headline-md text-on-surface">
              Architecture Advisory
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant md:max-w-2xl">
              {" "}Hands-on frontend architecture leadership for product teams — from design-system foundations and API contracts to performance audits and CI/CD delivery across 140+ global sites.{" "}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-space-sm md:grid-cols-4">
            <div className="bg-surface-container rounded-lg p-space-sm flex flex-col gap-0.5">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                CADENCE
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                Sprint / Retainer
              </span>
            </div>
            <div className="bg-surface-container rounded-lg p-space-sm flex flex-col gap-0.5">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                AVAILABILITY
              </span>
              <span className="font-label-md text-label-md text-primary-fixed">
                {"OPEN // IST"}
              </span>
            </div>
            <Link className="bg-surface-container rounded-lg p-space-sm flex items-center justify-between gap-space-sm hover:bg-surface-container-highest transition-colors" href="/frontend">
              <span className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {"DEEP_DIVE // 01"}
                </span>
                <span className="font-label-md text-label-md text-on-surface">
                  Frontend
                </span>
              </span>
              <span className="material-symbols-outlined text-primary-fixed text-base shrink-0">
                arrow_outward
              </span>
            </Link>
            <Link className="bg-surface-container rounded-lg p-space-sm flex items-center justify-between gap-space-sm hover:bg-surface-container-highest transition-colors" href="/backend">
              <span className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {"DEEP_DIVE // 02"}
                </span>
                <span className="font-label-md text-label-md text-on-surface">
                  Backend
                </span>
              </span>
              <span className="material-symbols-outlined text-primary-fixed text-base shrink-0">
                arrow_outward
              </span>
            </Link>
          </div>
          <Link className="w-full md:w-fit md:self-start py-3 px-space-md md:px-space-xl rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md uppercase flex items-center justify-center gap-space-sm shadow-md active:scale-95 transition-transform" href="/contact">
            <span>
              Book Technical Review
            </span>
            <span className="material-symbols-outlined text-base">
              arrow_forward
            </span>
          </Link>
        </section>
      </div>
    </SiteFrame>
  );
}
