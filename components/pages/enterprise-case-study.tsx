import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";
import { EnterpriseArchitecture } from "@/components/pages/enterprise-case-study-architecture";

export default function EnterpriseCaseStudyPage() {
  return (
    <SiteFrame
      theme="v1"
      tone="lime"
      showBottomNav={false}
      mainClassName="px-space-md bg-surface"
      back={{ href: "/work", eyebrow: "CASE STUDY", title: "Enterprise Digital Experiences", label: "Return to Work" }}
    >
      <div className="flex flex-col w-full gap-space-lg pb-space-xl md:mx-auto md:max-w-6xl md:px-margin-tablet md:pt-space-md lg:px-0 lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:pb-space-2xl">
        {/* Top Breadcrumb & Telemetry Bar */}
        <div className="flex items-center justify-between pt-space-sm lg:col-span-12">
          <div className="flex items-center gap-space-sm">
            <span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse">
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              INDEX / CASE STUDY / 01
            </span>
          </div>
          <span className="font-label-sm text-label-sm text-primary-fixed bg-surface-container-high px-space-sm py-space-xs rounded-full">
            2023—PRESENT
          </span>
        </div>
        {/* Oversized Display Title & Role */}
        <section className="flex flex-col gap-space-md lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop">
          <div className="flex flex-col gap-space-xs lg:col-span-7 lg:self-end">
            <h1 className="font-display-xl-mobile text-display-xl-mobile text-on-surface md:font-display-xl md:text-display-xl">
              Enterprise Digital Experiences
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Multi-Locale Frontend Architecture for 140+ Global Websites
            </p>
          </div>
          {/* Role & Core Stack */}
          <div className="flex flex-col gap-space-sm bg-surface-container-low p-space-md rounded-xl lg:col-span-7 lg:self-start">
            <div className="flex items-center justify-between gap-space-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Role
              </span>
              <span className="font-label-md text-label-md text-on-surface text-right">
                Frontend Architect &amp; Systems Engineer
              </span>
            </div>
            <div className="flex flex-wrap gap-space-xs pt-space-xs">
              <span className="font-label-sm text-label-sm text-primary-fixed bg-surface-container-high px-space-sm py-space-xs rounded-lg">
                React
              </span>
              <span className="font-label-sm text-label-sm text-on-surface bg-surface-container-high px-space-sm py-space-xs rounded-lg">
                TypeScript
              </span>
              <span className="font-label-sm text-label-sm text-on-surface bg-surface-container-high px-space-sm py-space-xs rounded-lg">
                Redux
              </span>
              <span className="font-label-sm text-label-sm text-on-surface bg-surface-container-high px-space-sm py-space-xs rounded-lg">
                GraphQL
              </span>
              <span className="font-label-sm text-label-sm text-on-surface bg-surface-container-high px-space-sm py-space-xs rounded-lg">
                Node.js
              </span>
              <span className="font-label-sm text-label-sm text-on-surface bg-surface-container-high px-space-sm py-space-xs rounded-lg">
                AWS CloudFront
              </span>
            </div>
          </div>
          {/* Editorial Hero Visual */}
          <div className="relative w-full h-56 rounded-xl overflow-hidden bg-surface-container-lowest shadow-md md:h-80 lg:h-full lg:min-h-80 lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-2">
            {" "}
            <Image
              alt="Enterprise Digital Experiences platform overview"
              className="w-full h-full object-cover"
              src="/stitch/karwa-studios/enterprise-dashboard.jpg"
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
            />
            {" "}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent">
            </div>
            {" "}
            <div className="absolute bottom-space-sm left-space-md right-space-md flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                FIG 01. GLOBAL PORTAL NETWORK
              </span>
              <span className="material-symbols-outlined text-primary-fixed text-lg">
                public
              </span>
            </div>
            {" "}
          </div>
        </section>
        {/* 01 / Context & Challenge */}
        <section className="flex flex-col gap-space-md bg-surface-container-low p-space-md rounded-xl md:p-space-lg lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-primary-fixed uppercase">
              01 / Context &amp; Challenge
            </span>
            <span className="material-symbols-outlined text-on-surface-variant text-lg">
              bolt
            </span>
          </div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Global Scale &amp; Sub-Second UI
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {" "}Enterprise brands needed a single frontend foundation for 140+ international websites—each with its own locale, text direction, content model and accessibility obligations—without fragmenting into bespoke codebases.{" "}
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {" "}Over 8+ years, the mandate was to architect reusable React systems that render in under a second, pass WCAG 2.1 AA audits in every market and ship to production with zero downtime.{" "}
          </p>
          <div className="grid grid-cols-2 gap-space-sm pt-space-xs">
            <div className="bg-surface-container p-space-sm rounded-lg flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Scale
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                140+ Global Websites
              </span>
            </div>
            <div className="bg-surface-container p-space-sm rounded-lg flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Performance
              </span>
              <span className="font-label-md text-label-md text-primary-fixed">
                -70% Load Time
              </span>
            </div>
          </div>
        </section>
        {/* 02 / System Architecture */}
        <section className="flex flex-col gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-md md:p-space-lg lg:col-span-7">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-primary-fixed uppercase">
              02 / System Architecture
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              TAP NODE TO INSPECT
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Token-to-Edge Delivery Schematic
          </h2>
          <EnterpriseArchitecture />
        </section>
        {/* 03 / Engineering Approach */}
        <section className="flex flex-col gap-space-md lg:col-span-12">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-primary-fixed uppercase">
              03 / Engineering Approach
            </span>
            <span className="material-symbols-outlined text-on-surface-variant text-lg">
              architecture
            </span>
          </div>
          <div className="flex flex-col gap-space-sm md:grid md:grid-cols-3 md:gap-space-md">
            <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-primary-fixed uppercase">
                01. Reusable HOC Ecosystem
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {" "}Composable Higher-Order Component decorators wrap authorization, telemetry and error boundaries into normalized enterprise workflows, eliminating 40% of duplicated code.{" "}
              </p>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-primary-fixed uppercase">
                02. Virtualized Data Tables
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {" "}Windowed rendering keeps 50,000+ row datasets scrolling at 60 FPS, while lazy chunk boundaries and tree-shaking hold the main bundle to a lean 185 KB.{" "}
              </p>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-primary-fixed uppercase">
                03. Critical-Path Rendering
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {" "}Critical CSS inlining and route-level code splitting brought initial render down to 0.9s and cut load times by 70% across the global portal network.{" "}
              </p>
            </div>
          </div>
          {/* Second Editorial Visual */}
          <div className="relative w-full h-44 rounded-xl overflow-hidden bg-surface-container-lowest md:h-72">
            {" "}
            <Image
              alt="Critical render timeline for virtualized enterprise data tables"
              className="w-full h-full object-cover"
              src="/stitch/karwa-studios/gpu-timeline.jpg"
              width={1600}
              height={900}
              sizes="(min-width: 768px) 72rem, 100vw"
            />
            {" "}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent">
            </div>
            {" "}
            <div className="absolute bottom-space-sm left-space-md">
              {" "}
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                FIG 02. CRITICAL RENDER TIMELINE
              </span>
              {" "}
            </div>
            {" "}
          </div>
        </section>
        {/* 04 / Technical Stack & Outcomes */}
        <section className="flex flex-col gap-space-md bg-surface-container-low p-space-md rounded-xl md:p-space-lg lg:col-span-12">
          <div className="flex items-center justify-between">
            <span className="font-label-md text-label-md text-primary-fixed uppercase">
              04 / Technical Stack &amp; Outcomes
            </span>
            <span className="material-symbols-outlined text-on-surface-variant text-lg">
              verified
            </span>
          </div>
          <div className="flex flex-col gap-space-xs md:grid md:grid-cols-3 md:gap-space-sm">
            <div className="bg-surface-container p-space-sm rounded-lg flex items-center justify-between gap-space-sm">
              <span className="font-body-sm text-body-sm text-on-surface">
                Interface Layer
              </span>
              <span className="font-label-sm text-label-sm text-primary-fixed text-right">
                React + TypeScript + Redux
              </span>
            </div>
            <div className="bg-surface-container p-space-sm rounded-lg flex items-center justify-between gap-space-sm">
              <span className="font-body-sm text-body-sm text-on-surface">
                Data Gateway
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant text-right">
                GraphQL + Node.js
              </span>
            </div>
            <div className="bg-surface-container p-space-sm rounded-lg flex items-center justify-between gap-space-sm">
              <span className="font-body-sm text-body-sm text-on-surface">
                Cloud Delivery
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant text-right">
                AWS S3 + CloudFront
              </span>
            </div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant pt-space-xs md:max-w-4xl">
            {" "}Enterprise Digital Experiences established a repeatable architectural blueprint across 140+ global websites—cutting load times by 70% while keeping every locale accessible, consistent and deployable with zero downtime.{" "}
          </p>
        </section>
        {/* Bottom Navigation */}
        <nav className="flex flex-col gap-space-sm pt-space-sm lg:col-span-12 md:grid md:grid-cols-3">
          <Link className="w-full bg-primary-fixed text-on-primary-fixed p-space-md rounded-xl flex items-center justify-between active:scale-[0.99] transition-transform md:col-span-2" href="/work/dealer-marketing-asset-generator">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase opacity-80">
                Next Case Study
              </span>
              <span className="font-headline-sm text-headline-sm">
                02 / Dealer Marketing Asset Generator
              </span>
            </div>
            <span className="material-symbols-outlined">
              arrow_forward
            </span>
          </Link>
          <Link className="w-full bg-surface-container-high text-on-surface p-space-md rounded-xl flex items-center justify-center gap-space-xs active:scale-[0.99] transition-transform" href="/work">
            <span className="material-symbols-outlined text-lg">
              grid_view
            </span>
            <span className="font-label-md text-label-md uppercase">
              Back to Index
            </span>
          </Link>
        </nav>
      </div>
    </SiteFrame>
  );
}
