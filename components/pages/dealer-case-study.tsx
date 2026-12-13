import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";

export default function DealerCaseStudyPage() {
  return (
    <SiteFrame
      tone="home"
      showBottomNav={false}
      mainClassName="pb-safe"
      back={{ href: "/work", eyebrow: "CASE STUDY", title: "Case Study", label: "Return to Work" }}
    >
      <div className="flex flex-col w-full text-text-primary">
        {/* 1. BREADCRUMB & METRIC STATUS BAR */}
        <section className="px-margin pt-4 pb-6 flex flex-col gap-space-sm bg-surface-subtle md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))]">
          <div className="flex items-center justify-between gap-space-xs flex-wrap">
            <Link className="inline-flex items-center gap-1.5 font-label-mono text-label-mono text-text-muted hover:text-accent-lime transition-colors" href="/work">
              <span className="material-symbols-outlined text-[14px]">
                arrow_back
              </span>
              <span>
                BACK TO SELECTED WORK
              </span>
            </Link>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-accent-lime-muted text-accent-lime font-label-mono text-label-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-lime opacity-75">
                </span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-lime">
                </span>
              </span>
              <span className="tracking-wider">
                {"STATUS: PROTOTYPE // HACKATHON"}
              </span>
            </div>
          </div>
          <div className="font-label-mono text-label-mono text-text-muted">
            {" "}WORK{" "}
            <span className="text-accent-lime">
              {"//"}
            </span>
            {" "}02{" "}
            <span className="text-accent-lime">
              {"//"}
            </span>
            {" "}AI_AGENTIC_WORKFLOWS{" "}
          </div>
        </section>
        {/* 2. HERO HEADLINE & META CAPSULE */}
        <section className="px-margin pt-8 pb-10 flex flex-col gap-space-md md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:pt-space-xl lg:pb-space-2xl">
          <div className="inline-flex items-center gap-2 font-label-mono text-label-mono text-accent-lime uppercase tracking-widest lg:col-span-7 lg:self-end">
            <span className="material-symbols-outlined text-[15px]">
              terminal
            </span>
            <span>
              Karwa Studios • Laxmikant Karwa
            </span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary tracking-tight font-bold md:font-headline-lg md:text-headline-lg lg:col-span-7">
            {" "}From campaign creation to intelligent workflows.{" "}
          </h1>
          <p className="font-body-md text-body-md text-text-muted md:font-body-lg md:text-body-lg lg:col-span-7 lg:self-start">
            {" "}Exploring how AI-assisted workflows can simplify digital marketing asset creation for dealer networks while maintaining strict brand compliance.{" "}
          </p>
          {/* Visual Anchor: High-res Studio Prototype Render */}
          <div className="w-full relative mt-2 rounded-xl overflow-hidden bg-surface-elevated lg:mt-0 lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-3">
            {" "}
            <Image
              className="w-full h-56 object-cover object-center md:h-80 lg:h-full lg:min-h-80"
              alt="Dark engineering interface showing automated dealer marketing collateral, multi-canvas export presets, a live dynamic QR preview and an AI agent output inspector"
              src="/stitch/karwa-studios/dealer-hero.jpg"
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
            />
            {" "}
            <div className="absolute bottom-3 left-3 px-2 py-1 bg-surface-base/90 rounded text-accent-lime font-label-mono text-label-mono">
              {" "}{"CANVAS_VIEWPORT // 4K_EXPORT_MATRIX"}{" "}
            </div>
            {" "}
          </div>
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-2 mt-2 lg:col-span-12 lg:grid-cols-4 lg:mt-0">
            <div className="p-3 bg-surface-subtle rounded flex flex-col gap-1">
              <span className="font-label-mono text-label-mono text-text-muted uppercase">
                Role
              </span>
              <span className="font-code-md text-code-md text-text-primary">
                Lead Frontend &amp; Prototyping Architect
              </span>
            </div>
            <div className="p-3 bg-surface-subtle rounded flex flex-col gap-1">
              <span className="font-label-mono text-label-mono text-text-muted uppercase">
                Timeline
              </span>
              <span className="font-code-md text-code-md text-text-primary">
                Rapid Prototyping Sprint (48h)
              </span>
            </div>
            <div className="col-span-2 p-3 bg-surface-subtle rounded flex flex-col gap-1">
              <span className="font-label-mono text-label-mono text-text-muted uppercase">
                Tech Stack
              </span>
              <span className="font-code-md text-code-md text-accent-lime">
                React • TypeScript • LLM Orchestration • Dynamic QR SVG • Tailwind CSS
              </span>
            </div>
            <div className="col-span-2 p-3 bg-surface-subtle rounded flex flex-col gap-1 lg:col-span-4">
              <span className="font-label-mono text-label-mono text-text-muted uppercase">
                Scope Deliverables
              </span>
              <span className="font-code-md text-code-md text-text-primary">
                Agent Orchestration Console, Deterministic Guardrail Validator, Multi-Format Canvas Engine
              </span>
            </div>
          </div>
        </section>
        {/* 3. SECTION 1: OVERVIEW & CONTEXT */}
        <section className="px-margin py-8 bg-surface-subtle flex flex-col gap-space-sm md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] md:py-space-xl lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:content-start">
          <div className="flex items-center gap-2 font-label-mono text-label-mono text-accent-lime uppercase lg:col-span-7">
            <span>
              01
            </span>
            <span>
              {"//"}
            </span>
            <span>
              Context &amp; Problem Framing
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-text-primary md:font-headline-md md:text-headline-md lg:col-span-7">
            {" "}The Localized Marketing Bottleneck{" "}
          </h2>
          <p className="font-body-md text-body-md text-text-muted lg:col-span-7">
            {" "}Automotive and retail dealer networks frequently struggle to produce timely, hyper-localized marketing assets while strictly adhering to corporate brand manuals. Franchise branches often resorted to ad-hoc design tools, inadvertently breaking typography scales, color contrast minimums, and regulated legal disclaimers.{" "}
          </p>
          <div className="p-4 bg-surface-elevated rounded flex flex-col gap-2 mt-2 lg:mt-0 lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-3 lg:self-center">
            <div className="flex items-center gap-2 text-accent-lime font-code-md text-code-md">
              <span className="material-symbols-outlined text-[18px]">
                lightbulb
              </span>
              <span>
                The Solution Architecture
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-text-muted">
              {" "}A single-operator web workspace that marries structured LLM prompt chains with declarative canvas templates. The dealer selects promotional intent; our agent generates copy variants, automatically validates compliance guardrails, stamps trackable QR routing, and outputs locked, production-ready collateral.{" "}
            </p>
          </div>
        </section>
        {/* 4. SECTION 2: THE FOUR CHALLENGES */}
        <section className="px-margin py-8 flex flex-col gap-space-md md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] md:py-space-xl">
          <div className="flex items-center gap-2 font-label-mono text-label-mono text-accent-lime uppercase">
            <span>
              02
            </span>
            <span>
              {"//"}
            </span>
            <span>
              Engineering Hurdles
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-text-primary md:font-headline-md md:text-headline-md">
            {" "}Four Non-Trivial Friction Points{" "}
          </h2>
          <div className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-4">
            {/* Challenge 1 */}
            <div className="p-4 bg-surface-subtle rounded flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-accent-lime">
                  CHALLENGE [01]
                </span>
                <span className="material-symbols-outlined text-text-muted text-[18px]">
                  auto_fix_high
                </span>
              </div>
              <h3 className="font-headline-sm text-[18px] text-text-primary">
                Repetitive Marketing Asset Creation
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Manual copy-pasting across social square (1:1), story (9:16), and print postcard formats wasted hours per campaign cycle. Eliminating manual layout friction required a centralized layout abstraction.{" "}
              </p>
            </div>
            {/* Challenge 2 */}
            <div className="p-4 bg-surface-subtle rounded flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-accent-lime">
                  CHALLENGE [02]
                </span>
                <span className="material-symbols-outlined text-text-muted text-[18px]">
                  verified_user
                </span>
              </div>
              <h3 className="font-headline-sm text-[18px] text-text-primary">
                Brand Governance &amp; Locking
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Zero design compromises: dealers must not be able to resize corporate marks off-grid, violate minimum accessible color contrast, or omit requisite regional financing disclosures.{" "}
              </p>
            </div>
            {/* Challenge 3 */}
            <div className="p-4 bg-surface-subtle rounded flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-accent-lime">
                  CHALLENGE [03]
                </span>
                <span className="material-symbols-outlined text-text-muted text-[18px]">
                  qr_code_scanner
                </span>
              </div>
              <h3 className="font-headline-sm text-[18px] text-text-primary">
                Hyper-Local Attribution &amp; Routing
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Dynamic generation of vector QR codes injecting localized branch UTM tags, physical showroom coordinates, and direct WhatsApp sales desk routing into the artwork.{" "}
              </p>
            </div>
            {/* Challenge 4 */}
            <div className="p-4 bg-surface-subtle rounded flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-accent-lime">
                  CHALLENGE [04]
                </span>
                <span className="material-symbols-outlined text-text-muted text-[18px]">
                  layers
                </span>
              </div>
              <h3 className="font-headline-sm text-[18px] text-text-primary">
                Multi-Format Instantaneous Output
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Immediate in-browser composition without relying on expensive headless cloud rendering queues, ensuring sub-second preview iterations on standard dealer workstations.{" "}
              </p>
            </div>
          </div>
        </section>
        {/* 5. SECTION 3: THE APPROACH & WORKFLOW */}
        <section className="px-margin py-8 bg-surface-subtle flex flex-col gap-space-md md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] md:py-space-xl">
          <div className="flex items-center gap-2 font-label-mono text-label-mono text-accent-lime uppercase">
            <span>
              03
            </span>
            <span>
              {"//"}
            </span>
            <span>
              Execution Flow
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-text-primary md:font-headline-md md:text-headline-md">
            {" "}Step-by-Step Agentic Interaction{" "}
          </h2>
          <div className="relative flex flex-col gap-4 md:max-w-3xl">
            {/* Step 1 */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full font-code-md text-code-md flex items-center justify-center font-bold shadow-sm" style={{ backgroundColor: "#FF5722", color: "#111110" }}>
                  1
                </div>
                <div className="w-0.5 h-full mt-1" style={{ backgroundColor: "#312E29" }}>
                </div>
              </div>
              <div className="flex flex-col gap-1 pb-4">
                <span className="font-code-md text-code-md text-text-primary font-semibold">
                  Dealer Ingestion &amp; Goal Definition
                </span>
                <p className="font-body-sm text-body-sm text-text-muted">
                  Operator selects campaign target (e.g. &quot;End of Quarter EV Lease Event&quot;) and verifies showroom zip code.
                </p>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full font-code-md text-code-md flex items-center justify-center font-bold border" style={{ backgroundColor: "#242321", color: "#D6C5A5", borderColor: "#312E29" }}>
                  2
                </div>
                <div className="w-0.5 h-full mt-1" style={{ backgroundColor: "#312E29" }}>
                </div>
              </div>
              <div className="flex flex-col gap-1 pb-4">
                <span className="font-code-md text-code-md text-text-primary font-semibold">
                  LLM Variant Synthesis
                </span>
                <p className="font-body-sm text-body-sm text-text-muted">
                  Model delivers three constrained copy packages (Hook, Core Offer, Regulatory Footnote) formatted as strict JSON.
                </p>
              </div>
            </div>
            {/* Step 3 */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full font-code-md text-code-md flex items-center justify-center font-bold border" style={{ backgroundColor: "#242321", color: "#D6C5A5", borderColor: "#312E29" }}>
                  3
                </div>
                <div className="w-0.5 h-full mt-1" style={{ backgroundColor: "#312E29" }}>
                </div>
              </div>
              <div className="flex flex-col gap-1 pb-4">
                <span className="font-code-md text-code-md text-text-primary font-semibold">
                  Deterministic Compliance Interceptor
                </span>
                <p className="font-body-sm text-body-sm text-text-muted">
                  Regex and embedding validators audit forbidden claims (&quot;0% APR guarantee&quot; without disclosure) before canvas mount.
                </p>
              </div>
            </div>
            {/* Step 4 */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full font-code-md text-code-md flex items-center justify-center font-bold border" style={{ backgroundColor: "#242321", color: "#D6C5A5", borderColor: "#312E29" }}>
                  4
                </div>
                <div className="w-0.5 h-full mt-1" style={{ backgroundColor: "#312E29" }}>
                </div>
              </div>
              <div className="flex flex-col gap-1 pb-4">
                <span className="font-code-md text-code-md text-text-primary font-semibold">
                  Dynamic SVG QR Attribution
                </span>
                <p className="font-body-sm text-body-sm text-text-muted">
                  QR engine encodes trackable deep links configured with store ID, rep referral tag, and Google Analytics UTM parameters.
                </p>
              </div>
            </div>
            {/* Step 5 */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full font-code-md text-code-md flex items-center justify-center font-bold shadow-sm" style={{ backgroundColor: "#FF5722", color: "#111110" }}>
                  5
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-code-md text-code-md text-text-primary font-semibold">
                  Multi-Canvas Matrix Export
                </span>
                <p className="font-body-sm text-body-sm text-text-muted">
                  Parallel off-screen canvas elements render 300 DPI print-ready PDFs and web-optimized PNG banners with zero client latency.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* 6. SECTION 4: SYSTEM ARCHITECTURE DIAGRAM */}
        <section className="px-margin py-8 flex flex-col gap-space-md md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] md:py-space-xl lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop">
          <div className="flex items-center gap-2 font-label-mono text-label-mono text-accent-lime uppercase overflow-x-auto lg:col-span-12 lg:justify-between">
            {/* Node 1 */}
            <div className="p-3 rounded flex items-center justify-between border" style={{ backgroundColor: "rgb(36, 35, 33)", borderColor: "rgb(49, 46, 41)" }}>
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  CLIENT LAYER
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  React State Machine • Form Hook
                </span>
              </div>
              <span className="font-label-mono text-label-mono font-semibold" style={{ color: "#D6C5A5" }}>
                INPUT
              </span>
            </div>
            <div className="flex justify-center -my-1" style={{ color: "rgb(255, 87, 34)" }}>
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 2 */}
            <div className="p-3 rounded flex items-center justify-between border" style={{ backgroundColor: "rgb(36, 35, 33)", borderColor: "rgb(49, 46, 41)" }}>
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  AI PIPELINE
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  LLM Router (Few-Shot Copy Agent)
                </span>
              </div>
              <span className="font-label-mono text-label-mono font-semibold" style={{ color: "#D6C5A5" }}>
                ORCHESTRATOR
              </span>
            </div>
            <div className="flex justify-center -my-1" style={{ color: "rgb(255, 87, 34)" }}>
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 3 (Active Highlight Box) */}
            <div className="p-3 rounded flex items-center justify-between border shadow-lg" style={{ backgroundColor: "rgba(255, 87, 34, 0.15)", borderColor: "rgb(255, 87, 34)" }}>
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] font-semibold" style={{ color: "#FF5722" }}>
                  SECURITY &amp; COMPLIANCE
                </span>
                <span className="font-code-md text-code-md font-semibold text-text-primary">
                  Deterministic Guardrail Validator
                </span>
              </div>
              <span className="material-symbols-outlined text-[18px]" style={{ color: "#FF5722" }}>
                verified
              </span>
            </div>
            <div className="flex justify-center -my-1" style={{ color: "rgb(255, 87, 34)" }}>
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 4 */}
            <div className="p-3 rounded flex items-center justify-between border" style={{ backgroundColor: "rgb(36, 35, 33)", borderColor: "rgb(49, 46, 41)" }}>
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  COMPOSITION ENGINE
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  Dynamic QR SVG • Virtual Canvas
                </span>
              </div>
              <span className="font-label-mono text-label-mono font-semibold" style={{ color: "#D6C5A5" }}>
                SYNTHESIS
              </span>
            </div>
            <div className="flex justify-center -my-1" style={{ color: "rgb(255, 87, 34)" }}>
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 5 */}
            <div className="p-3 rounded flex items-center justify-between border" style={{ backgroundColor: "rgb(36, 35, 33)", borderColor: "rgb(49, 46, 41)" }}>
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  ARTIFACTS
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  High-Res PNG (Social) • Print Vector PDF
                </span>
              </div>
              <span className="font-label-mono text-label-mono font-semibold" style={{ color: "#FF5722" }}>
                EXPORT
              </span>
            </div>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-text-primary md:font-headline-md md:text-headline-md lg:col-span-12">
            {" "}Data Pipeline &amp; Guardrail Loop{" "}
          </h2>
          {/* Visual Architecture Block */}
          <div className="p-4 bg-surface-subtle rounded flex flex-col gap-3 lg:col-span-5">
            {/* Node 1 */}
            <div className="p-3 bg-surface-elevated rounded flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  CLIENT LAYER
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  React State Machine • Form Hook
                </span>
              </div>
              <span className="font-label-mono text-label-mono text-accent-lime">
                INPUT
              </span>
            </div>
            <div className="flex justify-center -my-1 text-accent-lime">
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 2 */}
            <div className="p-3 bg-surface-elevated rounded flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  AI PIPELINE
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  LLM Router (Few-Shot Copy Agent)
                </span>
              </div>
              <span className="font-label-mono text-label-mono text-accent-lime">
                ORCHESTRATOR
              </span>
            </div>
            <div className="flex justify-center -my-1 text-accent-lime">
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 3 */}
            <div className="p-3 bg-accent-lime-muted rounded flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-accent-lime">
                  SECURITY &amp; COMPLIANCE
                </span>
                <span className="font-code-md text-code-md text-accent-lime font-medium">
                  Deterministic Guardrail Validator
                </span>
              </div>
              <span className="material-symbols-outlined text-accent-lime text-[18px]">
                verified
              </span>
            </div>
            <div className="flex justify-center -my-1 text-accent-lime">
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 4 */}
            <div className="p-3 bg-surface-elevated rounded flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  COMPOSITION ENGINE
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  Dynamic QR SVG • Virtual Canvas
                </span>
              </div>
              <span className="font-label-mono text-label-mono text-text-muted">
                SYNTHESIS
              </span>
            </div>
            <div className="flex justify-center -my-1 text-accent-lime">
              <span className="material-symbols-outlined text-[20px]">
                arrow_downward
              </span>
            </div>
            {/* Node 5 */}
            <div className="p-3 bg-surface-elevated rounded flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-mono text-[10px] text-text-muted">
                  ARTIFACTS
                </span>
                <span className="font-code-md text-code-md text-text-primary font-medium">
                  High-Res PNG (Social) • Print Vector PDF
                </span>
              </div>
              <span className="font-label-mono text-label-mono text-accent-lime">
                EXPORT
              </span>
            </div>
          </div>
          {/* Secondary Visual Showcase Placeholder */}
          <div className="w-full relative rounded-xl overflow-hidden bg-surface-elevated lg:col-span-7">
            {" "}
            <Image
              className="w-full h-44 object-cover object-center md:h-72 lg:h-full"
              alt="Technical schematic of agentic node graphs, parameter inspectors, dynamic QR attribution tags and brand guideline bounding boxes"
              src="/stitch/karwa-studios/dealer-schematic.jpg"
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            {" "}
            <div className="absolute inset-0 bg-surface-base/40">
            </div>
            {" "}
            <div className="absolute bottom-3 left-3 px-2 py-1 bg-surface-base/90 rounded text-text-primary font-label-mono text-label-mono">
              {" "}{"FIG 02 // COMPLIANCE_LOGIC_CIRCUIT"}{" "}
            </div>
            {" "}
          </div>
        </section>
        {/* 7. SECTION 5: DESIGN & IMPLEMENTATION DETAILS */}
        <section className="px-margin py-8 bg-surface-subtle flex flex-col gap-space-md md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] md:py-space-xl">
          <div className="flex items-center gap-2 font-label-mono text-label-mono text-accent-lime uppercase">
            <span>
              05
            </span>
            <span>
              {"//"}
            </span>
            <span>
              Engineering Decisions
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-text-primary md:font-headline-md md:text-headline-md">
            {" "}Technical Tradeoffs &amp; Decisions{" "}
          </h2>
          <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4">
            <div className="p-4 bg-surface-elevated rounded flex flex-col gap-2">
              <div className="flex items-center gap-2 text-accent-lime">
                <span className="material-symbols-outlined text-[18px]">
                  account_tree
                </span>
                <span className="font-code-md text-code-md font-semibold">
                  Strict Finite State Machine (XState pattern)
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Prevented &quot;half-baked&quot; collateral by prohibiting export triggers until every brand checkpoint (contrast score ≥ 4.5:1, mandatory disclaimer presence, valid dealer ID) passed validation.{" "}
              </p>
            </div>
            <div className="p-4 bg-surface-elevated rounded flex flex-col gap-2">
              <div className="flex items-center gap-2 text-accent-lime">
                <span className="material-symbols-outlined text-[18px]">
                  speed
                </span>
                <span className="font-code-md text-code-md font-semibold">
                  Debounced In-Memory Render Loop
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Instead of triggering DOM recalculations on every keystroke, copy edits were staged in a lightweight virtual tree, synchronizing to canvas at 60fps only upon render settlement.{" "}
              </p>
            </div>
            <div className="p-4 bg-surface-elevated rounded flex flex-col gap-2">
              <div className="flex items-center gap-2 text-accent-lime">
                <span className="material-symbols-outlined text-[18px]">
                  cloud_off
                </span>
                <span className="font-code-md text-code-md font-semibold">
                  Resilient LLM Timeout Fallbacks
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}If third-party model inference latency exceeded 3.2 seconds, the orchestrator smoothly switched to local heuristic copy combinations to ensure the prototype experience remained snappy during the live hackathon demonstration.{" "}
              </p>
            </div>
          </div>
        </section>
        {/* 8. SECTION 6: KEY LEARNINGS */}
        <section className="px-margin py-8 flex flex-col gap-space-md md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] md:py-space-xl">
          <div className="flex items-center gap-2 font-label-mono text-label-mono text-accent-lime uppercase">
            <span>
              06
            </span>
            <span>
              {"//"}
            </span>
            <span>
              Retrospective Takeaways
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-text-primary md:font-headline-md md:text-headline-md">
            {" "}What the Prototype Validated{" "}
          </h2>
          <div className="p-4 bg-surface-subtle rounded flex flex-col gap-3 md:max-w-4xl md:p-6">
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5" style={{ color: "#FF5722" }}>
                check_circle
              </span>
              <div className="flex flex-col">
                <span className="font-code-md text-code-md text-text-primary font-semibold">
                  AI is only as good as UI guardrails
                </span>
                <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                  {" "}Generative models alone produce messy typography. Restricting agent output to tightly structured JSON payload schemas makes generative UI instantly viable for enterprise production.{" "}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 pt-2 border-t" style={{ borderColor: "rgb(38, 37, 34)" }}>
              <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5" style={{ color: "#FF5722" }}>
                check_circle
              </span>
              <div className="flex flex-col">
                <span className="font-code-md text-code-md text-text-primary font-semibold">
                  Schema-First Rapid Prototyping
                </span>
                <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                  {" "}Locking TypeScript interfaces between LLM prompt schemas and design canvas render components upfront eradicated integration drift and allowed seamless parallel iteration during the sprint.{" "}
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* 9. NAVIGATION FOOTER & NEXT CASE STUDY */}
        <footer className="px-margin pt-6 pb-12 bg-surface-subtle flex flex-col gap-4 md:px-margin-tablet lg:px-[max(var(--spacing-margin-desktop),calc((100%-72rem)/2))] md:pt-space-xl">
          <div className="flex flex-col gap-1">
            <span className="font-label-mono text-label-mono text-accent-lime uppercase tracking-widest">
              NEXT CASE STUDY
            </span>
            <Link className="group flex items-center justify-between p-4 rounded transition-all hover:brightness-105 active:scale-[0.99] shadow-lg md:p-6" href="/work/enterprise-digital-experiences" style={{ backgroundColor: "rgb(255, 87, 34)", color: "rgb(17, 17, 16)" }}>
              <div className="flex flex-col">
                <span className="font-headline-sm text-[18px] font-bold tracking-tight" style={{ color: "#111110" }}>
                  {" "}{"01 // Enterprise Digital Experiences"}{" "}
                </span>
                <span className="font-label-mono text-label-mono font-medium tracking-wide mt-1" style={{ color: "rgba(17, 17, 16, 0.8)" }}>
                  {" "}REACT • GRAPHQL • 140+ GLOBAL PORTALS{" "}
                </span>
              </div>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-all" style={{ color: "#111110" }}>
                {" "}arrow_forward{" "}
              </span>
            </Link>
          </div>
          <div className="flex items-center justify-between pt-2">
            <Link className="font-label-mono text-label-mono text-text-muted hover:text-accent-lime inline-flex items-center gap-1 transition-colors" href="/work">
              <span className="material-symbols-outlined text-[14px]">
                west
              </span>
              <span>
                INDEX / ALL WORK
              </span>
            </Link>
            <span className="font-label-mono text-label-mono text-text-muted">
              {" "}© LAXMIKANT KARWA{" "}
            </span>
          </div>
        </footer>
      </div>
    </SiteFrame>
  );
}
