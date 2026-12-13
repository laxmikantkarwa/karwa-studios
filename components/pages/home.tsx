import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";
import CopyButton from "@/components/site/copy-button";
import { caseStudies, contact } from "@/components/site/site-data";
import GeoSculpture from "./home-sculpture";

export default function HomePage() {
  return (
    <SiteFrame
      active="home"
      backdropVideo={{ src: "/stitch/architectural-frontend-portfolio/earth-rotating.mp4", poster: "/stitch/architectural-frontend-portfolio/earth-poster.jpg" }}
      theme="oxide"
      tone="home"
    >
      <div className="flex flex-col w-full text-text-primary">
        {/* HERO SECTION */}
        <section className="relative px-margin pt-6 pb-space-xl flex flex-col gap-6 overflow-hidden md:px-margin-tablet lg:px-margin-desktop mx-auto w-full max-w-[1440px] lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:pt-12 lg:pb-space-2xl">
          {/* Ambient Spec Header */}
          <div className="flex items-center justify-between gap-2 border-b border-border-hairline pb-3 lg:col-span-12">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-accent-lime rounded-full">
              </span>
              <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-widest text-text-muted">
                {"CORE_PROFILE // REL: 2025.1"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-label-mono text-label-mono text-[9px] text-accent-lime uppercase tracking-wider">
                LATENCY &lt; 40MS
              </span>
              <span className="text-border-hairline text-xs font-mono">
                •
              </span>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-wider">
                60FPS
              </span>
            </div>
          </div>
          {/* Editorial Lead Headlines */}
          <div className="flex flex-col gap-3 lg:col-span-7 lg:justify-center">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 w-fit rounded bg-surface-subtle border border-border-hairline">
              <span className="font-label-mono text-label-mono text-[9px] text-accent-lime uppercase tracking-widest">
                FRONTEND ARCHITECT
              </span>
              <span className="text-border-hairline text-xs">
                /
              </span>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-widest">
                CREATIVE ENGR
              </span>
            </div>
            <h1 className="font-display-hero-mobile text-display-hero-mobile text-text-primary tracking-tighter leading-[0.98] md:text-[4rem] lg:font-display-hero lg:text-display-hero xl:text-[6rem]">
              {" "}Engineering
              <br />
              {" "}
              <span className="text-accent-lime">
                digital
              </span>
              <br />
              {" "}experiences.{" "}
            </h1>
            <p className="font-headline-sm text-headline-sm text-text-primary/90 font-light mt-1">
              {" "}Where creative thinking meets engineering precision.{" "}
            </p>
            <p className="font-body-md text-body-md text-text-muted mt-2 max-w-sm md:max-w-md lg:text-body-lg">
              {" "}I&apos;m{" "}
              <span className="text-text-primary font-medium">
                Laxmikant Karwa
              </span>
              {" "}— a frontend engineer building thoughtful, scalable, and engaging digital systems designed for surgical clarity.{" "}
            </p>
          </div>
          {/* Abstract 3D Geometric Signature Wireframe Component */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:row-span-3 lg:self-center">
            <GeoSculpture />
          </div>
          {/* Actions Primary & Secondary */}
          <div className="flex flex-col gap-3 mt-1 lg:col-span-7 md:flex-row md:max-w-2xl">
            <a className="w-full h-12 bg-accent-lime text-surface-base font-label-mono text-label-mono text-[11px] font-semibold uppercase tracking-wider rounded flex items-center justify-center gap-2 hover:translate-y-[-1px] transition-all shadow-[0_4px_20px_rgba(197,255,69,0.25)] active:scale-[0.99]" href="#selected-work">
              <span>
                EXPLORE MY WORK
              </span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </a>
            <a className="w-full h-12 bg-surface-subtle border border-border-hairline text-text-primary font-label-mono text-label-mono text-[11px] font-medium uppercase tracking-wider rounded flex items-center justify-center gap-2 hover:border-text-primary transition-colors active:scale-[0.99]" href="#connect">
              <span>
                LET&apos;S CONNECT
              </span>
              <span className="material-symbols-outlined text-[16px] text-accent-lime">
                alternate_email
              </span>
            </a>
          </div>
          {/* Spec Indicator Matrix Strip */}
          <div className="p-3 bg-surface-subtle border border-border-hairline rounded flex items-center justify-between text-text-muted font-label-mono text-label-mono text-[8px] uppercase tracking-widest lg:col-span-7 md:max-w-2xl md:text-[10px]">
            <span className="text-text-primary">
              WCAG 2.1 AAA
            </span>
            <span className="text-border-hairline">
              |
            </span>
            <span>
              TYPESCRIPT 5.x
            </span>
            <span className="text-border-hairline">
              |
            </span>
            <span className="text-accent-lime">
              SSR &amp; HYDRATION
            </span>
            <span className="text-border-hairline">
              |
            </span>
            <span>
              0ms TBT
            </span>
          </div>
          {/* Scroll Down Cue */}
          <a aria-label="Scroll to selected work" className="scroll-cue flex flex-col items-center justify-center pt-2 gap-2 text-text-muted hover:text-text-primary transition-colors lg:col-span-12 lg:pt-8" data-no-reveal href="#selected-work">
            <span className="scroll-cue-label font-label-mono text-label-mono text-[9px] uppercase tracking-[0.2em]">
              PULL DOWN TO INSPECT
            </span>
            <span className="scroll-cue-line relative block w-[1px] h-10 overflow-hidden" style={{ background: "linear-gradient(rgb(255, 87, 34), rgba(255, 87, 34, 0.4), transparent)" }} />
            <span className="scroll-cue-chevron material-symbols-outlined text-[16px] text-accent-lime -mt-1">
              keyboard_arrow_down
            </span>
          </a>
        </section>
        {/* HAIRLINE DIVIDER */}
        <div className="w-full h-[1px] bg-border-hairline">
        </div>
        {/* INTRODUCTION SECTION */}
        <section className="px-margin py-space-xl flex flex-col gap-6 md:px-margin-tablet lg:px-margin-desktop mx-auto w-full max-w-[1440px] lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:py-space-2xl">
          <div className="flex items-center gap-2 lg:col-span-12">
            <span className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest">
              {"00 // PHILOSOPHY"}
            </span>
            <div className="flex-1 h-[1px] bg-border-hairline">
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary tracking-tight font-headline-md leading-[1.05] lg:text-headline-lg">
              {" "}Not just interfaces.
              <br />
              {" "}
              <span className="text-text-muted">
                Experiences.
              </span>
              {" "}
            </h2>
            <p className="font-body-md text-body-md text-text-muted leading-relaxed">
              {" "}I enjoy transforming complex problems into intuitive digital products — combining engineering discipline, product thinking, and an obsessive attention to microscopic detail.{" "}
            </p>
          </div>
          {/* Pillars / Editorial Micro Callouts */}
          <div className="grid grid-cols-1 gap-3 pt-2 md:grid-cols-2 lg:grid-cols-1 lg:col-span-5 lg:col-start-8 lg:pt-0">
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[10px] text-accent-lime uppercase tracking-wider">
                  [P1] SURGICAL ARCHITECTURE
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  account_tree
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Decoupled atomic components, strict TypeScript contracts, and design tokens mapped directly to production systems.{" "}
              </p>
            </div>
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[10px] text-accent-lime uppercase tracking-wider">
                  [P2] FLUID PERFORMANCE
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  speed
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Sub-frame animations pinned at 60fps, negligible bundle weight, zero layout shifts, and accessible kinetic micro-interactions.{" "}
              </p>
            </div>
          </div>
        </section>
        {/* HAIRLINE DIVIDER */}
        <div className="w-full h-[1px] bg-border-hairline">
        </div>
        {/* SELECTED WORK SECTION */}
        <section className="px-margin py-space-xl flex flex-col gap-8 scroll-mt-16 md:px-margin-tablet lg:px-margin-desktop mx-auto w-full max-w-[1440px] md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:py-space-2xl" id="selected-work">
          {/* Header with Index Tag */}
          <div className="flex items-center justify-between border-b border-border-hairline pb-4 md:col-span-2 lg:col-span-3">
            <div className="flex flex-col gap-1">
              <span className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest uppercase">
                {"01 // PRODUCTION WORK"}
              </span>
              <h2 className="font-headline-sm text-headline-sm text-text-primary tracking-tight">
                Selected Systems
              </h2>
            </div>
            <span className="px-2 py-1 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-muted">
              2023 — PRESENT
            </span>
          </div>
          {/* PROJECT 1: Enterprise Digital Experiences */}
          <article className="p-5 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-4 relative group hover:border-accent-lime transition-all">
            <div className="flex items-center justify-between font-label-mono text-label-mono text-[10px] text-text-muted border-b border-border-hairline pb-3">
              <div className="flex items-center gap-2">
                <span className="text-accent-lime">
                  [PRJ_01]
                </span>
                <span className="text-text-primary uppercase font-semibold">
                  ENTERPRISE CORE
                </span>
              </div>
              <span>
                SCALE: MULTI-TENANT
              </span>
            </div>
            {/* Telemetry Mockup Console */}
            <div className="w-full rounded bg-surface-base border border-border-hairline p-3 flex flex-col gap-2 font-code-md text-code-md">
              <div className="flex items-center justify-between text-[11px] text-text-muted border-b border-border-hairline pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent-lime">
                  </span>
                  <span className="font-label-mono text-[9px] text-text-primary">
                    NODE_FLOW_SYSTEM
                  </span>
                </div>
                <span className="font-label-mono text-[9px] text-accent-lime">
                  2.4M OPS/SEC
                </span>
              </div>
              {/* Simulated Realtime Stream Sparkline */}
              <div className="h-16 w-full flex items-end gap-1 pt-2">
                <div className="flex-1 bg-surface-elevated rounded-t h-[40%]">
                </div>
                <div className="flex-1 bg-surface-elevated rounded-t h-[65%]">
                </div>
                <div className="flex-1 bg-surface-elevated rounded-t h-[50%]">
                </div>
                <div className="flex-1 bg-surface-elevated rounded-t h-[80%]">
                </div>
                <div className="flex-1 bg-accent-lime-muted rounded-t h-[45%]">
                </div>
                <div className="flex-1 bg-accent-lime rounded-t h-[95%]">
                </div>
                <div className="flex-1 bg-accent-lime-muted rounded-t h-[70%]">
                </div>
                <div className="flex-1 bg-surface-elevated rounded-t h-[85%]">
                </div>
                <div className="flex-1 bg-accent-lime rounded-t h-[100%] shadow-[0_0_8px_#C5FF45]">
                </div>
                <div className="flex-1 bg-surface-elevated rounded-t h-[60%]">
                </div>
              </div>
              <div className="flex justify-between items-center text-[9px] text-text-muted font-label-mono pt-1">
                <span>
                  BUNDLE: 38KB GZIP
                </span>
                <span className="text-accent-lime">
                  TEST COVERAGE: 99.4%
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline-sm text-headline-sm text-text-primary">
                Enterprise Digital Experiences
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Enterprise frontend engineering, React, TypeScript, Next.js, and design token architecture powering business-critical enterprise portals.{" "}
              </p>
            </div>
            {/* Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                React
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                TypeScript
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                Next.js
              </span>
              <span className="px-2 py-0.5 rounded bg-accent-lime-muted border border-accent-lime/40 font-label-mono text-label-mono text-[9px] text-accent-lime">
                Architecture
              </span>
            </div>
            <Link className="mt-2 md:mt-auto w-full py-2.5 rounded bg-surface-elevated border border-border-hairline text-text-primary font-label-mono text-label-mono text-[10px] uppercase tracking-wider flex items-center justify-between px-3 hover:bg-accent-lime hover:text-surface-base hover:border-accent-lime transition-all" href={caseStudies.enterprise}>
              <span>
                Inspect Project
              </span>
              <span className="material-symbols-outlined text-[14px]">
                arrow_outward
              </span>
            </Link>
          </article>
          {/* PROJECT 2: Dealer Marketing Asset Generator */}
          <article className="p-5 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-4 relative group hover:border-accent-lime transition-all">
            <div className="flex items-center justify-between font-label-mono text-label-mono text-[10px] text-text-muted border-b border-border-hairline pb-3">
              <div className="flex items-center gap-2">
                <span className="text-accent-lime">
                  [PRJ_02]
                </span>
                <span className="text-text-primary uppercase font-semibold">
                  AGENTIC PIPELINE
                </span>
              </div>
              <span>
                AUTONOMOUS WORKFLOW
              </span>
            </div>
            {/* Interactive Node Pipeline Preview */}
            <div className="w-full rounded bg-surface-base border border-border-hairline p-3 flex flex-col gap-3 font-code-md text-code-md">
              <div className="flex items-center justify-between border-b border-border-hairline pb-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] text-accent-lime">
                    hub
                  </span>
                  <span className="font-label-mono text-[9px] text-text-primary">
                    ORCHESTRATOR::GRAPH
                  </span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-surface-elevated font-label-mono text-[8px] text-accent-lime">
                  ZERO_LEAK
                </span>
              </div>
              {/* Flow Steps */}
              <div className="flex items-center justify-between gap-1 text-[9px] font-label-mono">
                <div className="flex-1 p-2 rounded bg-surface-elevated border border-border-hairline flex flex-col items-center gap-1 text-center">
                  <span className="text-text-muted">
                    STAGE 01
                  </span>
                  <span className="text-text-primary font-semibold">
                    PROMPT
                  </span>
                </div>
                <span className="material-symbols-outlined text-[14px] text-accent-lime shrink-0">
                  east
                </span>
                <div className="flex-1 p-2 rounded bg-surface-elevated border border-accent-lime/40 flex flex-col items-center gap-1 text-center">
                  <span className="text-accent-lime">
                    AGENTIC
                  </span>
                  <span className="text-text-primary font-semibold">
                    GUARDRAIL
                  </span>
                </div>
                <span className="material-symbols-outlined text-[14px] text-accent-lime shrink-0">
                  east
                </span>
                <div className="flex-1 p-2 rounded bg-surface-elevated border border-border-hairline flex flex-col items-center gap-1 text-center">
                  <span className="text-text-muted">
                    STAGE 03
                  </span>
                  <span className="text-text-primary font-semibold">
                    QR/RENDER
                  </span>
                </div>
              </div>
              <div className="p-2 rounded bg-surface-elevated text-[9px] text-text-muted flex justify-between font-mono">
                <span>
                  TOKEN REASONING: 1,840 T/SEC
                </span>
                <span className="text-accent-lime">
                  COMPLIANT [AUTO-CHECK]
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline-sm text-headline-sm text-text-primary">
                Dealer Marketing Asset Generator
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}AI-assisted campaign creation with autonomous agentic workflows, compliance-oriented validation, and dynamic QR distribution engine.{" "}
              </p>
            </div>
            {/* Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                Agentic Workflows
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                LLM Orchestration
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                QR Integration
              </span>
              <span className="px-2 py-0.5 rounded bg-accent-lime-muted border border-accent-lime/40 font-label-mono text-label-mono text-[9px] text-accent-lime">
                Prototype
              </span>
            </div>
            <Link className="mt-2 md:mt-auto w-full py-2.5 rounded bg-surface-elevated border border-border-hairline text-text-primary font-label-mono text-label-mono text-[10px] uppercase tracking-wider flex items-between justify-between px-3 hover:bg-accent-lime hover:text-surface-base hover:border-accent-lime transition-all" href={caseStudies.dealer}>
              <span>
                View Deep Case Study
              </span>
              <span className="material-symbols-outlined text-[14px]">
                arrow_outward
              </span>
            </Link>
          </article>
          {/* PROJECT 3: Local AI Agent Platform */}
          <article className="p-5 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-4 relative group hover:border-accent-lime transition-all">
            <div className="flex items-center justify-between font-label-mono text-label-mono text-[10px] text-text-muted border-b border-border-hairline pb-3">
              <div className="flex items-center gap-2">
                <span className="text-accent-lime">
                  [PRJ_03]
                </span>
                <span className="text-text-primary uppercase font-semibold">
                  ON-DEVICE INFERENCE
                </span>
              </div>
              <span>
                LOW-LATENCY RUNTIME
              </span>
            </div>
            {/* Terminal Streaming Mockup */}
            <div className="w-full rounded bg-surface-base border border-border-hairline p-3 flex flex-col gap-2 font-code-md text-code-md">
              <div className="flex items-center justify-between border-b border-border-hairline pb-2 font-label-mono text-[9px]">
                <span className="text-text-muted font-mono">
                  {"WS://LOCALHOST:11434"}
                </span>
                <span className="text-accent-lime flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-ping">
                  </span>
                  STREAMING_TOKENS
                </span>
              </div>
              <div className="bg-surface-elevated/60 p-2.5 rounded flex flex-col gap-1.5 text-[10px] font-mono">
                <div className="text-text-muted flex gap-2">
                  <span className="text-accent-lime">
                    &gt;
                  </span>
                  <span>
                    init_agent --model qwen2.5:7b-instruct
                  </span>
                </div>
                <div className="text-text-primary flex gap-2">
                  <span className="text-text-muted">
                    &lt;
                  </span>
                  <span className="text-accent-lime">
                    Context window allocated: 32k tokens. Buffer ready.
                  </span>
                </div>
                <div className="flex items-center gap-1 text-text-muted text-[9px] pt-1">
                  <span>
                    TTFT: 28ms
                  </span>
                  <span>
                    •
                  </span>
                  <span>
                    MEM: 4.8GB VRAM
                  </span>
                  <span>
                    •
                  </span>
                  <span className="text-accent-lime">
                    SOCK: SECURE
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline-sm text-headline-sm text-text-primary">
                Local AI Agent Platform
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Local LLM experimentation utilizing Ollama, Qwen models, low-latency WebSocket bridges, and real-time client stream decoders.{" "}
              </p>
            </div>
            {/* Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                Ollama
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                Qwen
              </span>
              <span className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary">
                Local Inference
              </span>
              <span className="px-2 py-0.5 rounded bg-accent-lime-muted border border-accent-lime/40 font-label-mono text-label-mono text-[9px] text-accent-lime">
                WebSockets
              </span>
            </div>
            <Link className="mt-2 md:mt-auto w-full py-2.5 rounded bg-surface-elevated border border-border-hairline text-text-primary font-label-mono text-label-mono text-[10px] uppercase tracking-wider flex items-center justify-between px-3 hover:bg-accent-lime hover:text-surface-base hover:border-accent-lime transition-all" href="/playground#local-ai">
              <span>
                Inspect Experiment
              </span>
              <span className="material-symbols-outlined text-[14px]">
                arrow_outward
              </span>
            </Link>
          </article>
        </section>
        {/* HAIRLINE DIVIDER */}
        <div className="w-full h-[1px] bg-border-hairline">
        </div>
        {/* ENGINEERING EXPERTISE SECTION */}
        <section className="px-margin py-space-xl flex flex-col gap-6 md:px-margin-tablet lg:px-margin-desktop mx-auto w-full max-w-[1440px] lg:py-space-2xl">
          <div className="flex items-center gap-2">
            <span className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest uppercase">
              {"02 // CAPABILITIES MATRIX"}
            </span>
            <div className="flex-1 h-[1px] bg-border-hairline">
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary tracking-tight font-headline-md lg:text-headline-lg">
              {" "}Engineering across the stack.{" "}
            </h2>
            <p className="font-body-md text-body-md text-text-muted">
              {" "}A disciplined toolkit built to span browser internals, native bridges, and cutting-edge creative computation.{" "}
            </p>
          </div>
          {/* Categorization Grid */}
          <div className="grid grid-cols-1 gap-3 pt-2 md:grid-cols-2 lg:grid-cols-3">
            {/* Group 1 */}
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[11px] text-accent-lime font-semibold uppercase">
                  01 / FRONTEND CORE
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  terminal
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-primary font-medium">
                {" "}React, Next.js, TypeScript, Modern JavaScript (ESNext), Svelte{" "}
              </p>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted">
                High-fidelity components • Strict typing • Hydration tuning
              </span>
            </div>
            {/* Group 2 */}
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[11px] text-accent-lime font-semibold uppercase">
                  02 / NATIVE &amp; MOBILE
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  smartphone
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-primary font-medium">
                {" "}React Native, Cross-platform architecture, Native Module bridges{" "}
              </p>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted">
                Smooth 60/120Hz gesture interaction • Offline synchronization
              </span>
            </div>
            {/* Group 3 */}
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[11px] text-accent-lime font-semibold uppercase">
                  03 / WEB ARCHITECTURE
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  lan
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-primary font-medium">
                {" "}Astro, Apostrophe CMS, Headless architectures, Micro-frontends{" "}
              </p>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted">
                Zero-JS islands • Content decoupling • Edge deployment
              </span>
            </div>
            {/* Group 4 */}
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[11px] text-accent-lime font-semibold uppercase">
                  04 / DESIGN TOKENS &amp; STYLING
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  palette
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-primary font-medium">
                {" "}Sass/SCSS, Tailwind CSS, Style Dictionaries, Token transformation{" "}
              </p>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted">
                Automated token pipelines • Dark mode architectures
              </span>
            </div>
            {/* Group 5 */}
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[11px] text-accent-lime font-semibold uppercase">
                  05 / CREATIVE COMPUTATION
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  science
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-primary font-medium">
                {" "}WebGL shaders, Canvas API, Kinetic motion cues, 60fps audit{" "}
              </p>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted">
                Sub-frame animation timing • GPU hardware acceleration
              </span>
            </div>
            {/* Spec sheet links (not part of the Stitch screen; surfaces /capabilities, /frontend, /backend) */}
            <div className="p-4 rounded bg-surface-subtle border border-border-hairline flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[11px] text-accent-lime font-semibold uppercase">
                  06 / FULL SPEC SHEET
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-muted">
                  architecture
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Link className="px-2 py-0.5 rounded bg-accent-lime-muted border border-accent-lime/40 font-label-mono text-label-mono text-[9px] text-accent-lime hover:bg-accent-lime hover:text-surface-base transition-colors" href="/capabilities">
                  Capabilities ↗
                </Link>
                <Link className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary hover:border-accent-lime transition-colors" href="/frontend">
                  Frontend Architecture
                </Link>
                <Link className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline font-label-mono text-label-mono text-[9px] text-text-primary hover:border-accent-lime transition-colors" href="/backend">
                  Backend Systems
                </Link>
              </div>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted">
                Stack inventory • Engagement model • Deep dives
              </span>
            </div>
          </div>
        </section>
        {/* HAIRLINE DIVIDER */}
        <div className="w-full h-[1px] bg-border-hairline">
        </div>
        {/* EXPERIENCE SECTION */}
        <section className="px-margin py-space-xl flex flex-col gap-6 md:px-margin-tablet lg:px-margin-desktop mx-auto w-full max-w-[1440px] lg:py-space-2xl">
          <div className="flex items-center justify-between border-b border-border-hairline pb-4">
            <div className="flex flex-col gap-1">
              <span className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest uppercase">
                {"03 // TRACK RECORD"}
              </span>
              <h2 className="font-headline-sm text-headline-sm text-text-primary tracking-tight">
                Verified Trajectory
              </h2>
            </div>
            <span className="font-label-mono text-label-mono text-[9px] text-text-muted">
              [PRODUCTION PROVEN]
            </span>
          </div>
          {/* Timeline Wrapper */}
          <div className="relative flex flex-col gap-6 pl-4 border-l border-border-hairline ml-2 lg:max-w-4xl lg:gap-10">
            {/* Item 1: Michelin */}
            <div className="relative flex flex-col gap-2">
              {/* Node Ping Marker */}
              <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-accent-lime ring-4 ring-surface-base">
              </span>
              <div className="flex items-center justify-between">
                <span className="font-headline-sm text-headline-sm text-text-primary text-[17px] font-semibold">
                  Michelin
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-elevated font-label-mono text-label-mono text-[9px] text-accent-lime">
                  ENTERPRISE
                </span>
              </div>
              <p className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider">
                Frontend Engineer — Enterprise Architecture
              </p>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Architecting scalable UI infrastructure, modular component frameworks, and global-scale design system token integrations.{" "}
              </p>
            </div>
            {/* Item 2: Fiserv */}
            <div className="relative flex flex-col gap-2">
              <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-text-muted ring-4 ring-surface-base">
              </span>
              <div className="flex items-center justify-between">
                <span className="font-headline-sm text-headline-sm text-text-primary text-[17px] font-semibold">
                  Fiserv
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-elevated font-label-mono text-label-mono text-[9px] text-text-muted">
                  FINTECH
                </span>
              </div>
              <p className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider">
                Frontend &amp; Financial UI Systems
              </p>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Engineered high-throughput financial dashboards, sub-second telemetry feeds, and regulatory compliant responsive interfaces.{" "}
              </p>
            </div>
            {/* Item 3: Mindstix */}
            <div className="relative flex flex-col gap-2">
              <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-border-hairline ring-4 ring-surface-base">
              </span>
              <div className="flex items-center justify-between">
                <span className="font-headline-sm text-headline-sm text-text-primary text-[17px] font-semibold">
                  Mindstix Software Labs
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-elevated font-label-mono text-label-mono text-[9px] text-text-muted">
                  CREATIVE
                </span>
              </div>
              <p className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-wider">
                Interactive Applications &amp; Client Engineering
              </p>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Delivered bespoke digital products, rapid interactive prototypes, and cross-platform mobile experiences for high-growth ventures.{" "}
              </p>
            </div>
          </div>
        </section>
        {/* HAIRLINE DIVIDER */}
        <div className="w-full h-[1px] bg-border-hairline">
        </div>
        {/* CLOSING / INVITATION SECTION */}
        <section className="px-margin py-space-xl flex flex-col gap-6 scroll-mt-16 md:px-margin-tablet lg:px-margin-desktop mx-auto w-full max-w-[1440px] lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:py-space-2xl" id="connect">
          <div className="flex items-center gap-2 lg:col-span-12">
            <span className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest uppercase">
              {"04 // COLLABORATION"}
            </span>
            <div className="flex-1 h-[1px] bg-border-hairline">
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-7">
            <h2 className="font-display-hero-mobile text-display-hero-mobile text-text-primary tracking-tight font-headline-md leading-[1.05] md:text-[4rem] lg:text-display-hero">
              {" "}Have something
              <br />
              {" "}
              <span className="text-accent-lime">
                interesting
              </span>
              {" "}in mind?{" "}
            </h2>
            <p className="font-body-md text-body-md text-text-muted">
              {" "}Currently open to senior frontend engineering consulting, high-impact architecture roles, and forward-looking creative technology initiatives.{" "}
            </p>
          </div>
          {/* Primary Action */}
          <Link className="w-full h-14 bg-accent-lime text-surface-base font-label-mono text-label-mono text-[11px] font-semibold uppercase tracking-wider rounded flex items-center justify-center gap-2 shadow-[0_4px_24px_rgba(197,255,69,0.3)] active:scale-[0.99] transition-transform lg:col-span-7 lg:max-w-xl" href="/contact">
            <span>
              LET&apos;S BUILD SOMETHING MEANINGFUL
            </span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </Link>
          {/* Social / Dossier Directory */}
          <div className="flex flex-col gap-2 pt-2 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:row-span-2 lg:self-end lg:pt-0">
            {/* Email Copy Row */}
            <div className="p-3 rounded bg-surface-subtle border border-border-hairline flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-accent-lime">
                  alternate_email
                </span>
                <a className="font-code-md text-code-md text-text-primary text-[12px]" href={`mailto:${contact.email}`} id="email-address">
                  {contact.email}
                </a>
              </div>
              <CopyButton
                className="px-2.5 py-1 rounded bg-surface-elevated font-label-mono text-label-mono text-[9px] text-accent-lime uppercase tracking-wider hover:bg-accent-lime hover:text-surface-base transition-colors"
                copiedClassName="bg-accent-lime text-surface-base"
                style={{ color: "rgb(255, 87, 34)", border: "1px solid rgb(49, 46, 41)" }}
                text={contact.email}
              >
                COPY
              </CopyButton>
            </div>
            {/* Links Grid */}
            <div className="grid grid-cols-3 gap-2">
              <a className="p-3 rounded bg-surface-subtle border border-border-hairline flex flex-col items-center justify-center gap-1.5 hover:border-text-primary transition-colors text-center" href={contact.github} rel="noopener noreferrer" target="_blank">
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime">
                  {"01 // CODE"}
                </span>
                <span className="font-label-mono text-label-mono text-[10px] text-text-primary font-semibold uppercase">
                  GitHub
                </span>
              </a>
              <a className="p-3 rounded bg-surface-subtle border border-border-hairline flex flex-col items-center justify-center gap-1.5 hover:border-text-primary transition-colors text-center" href={contact.linkedin} rel="noopener noreferrer" target="_blank">
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime">
                  {"02 // NETWORK"}
                </span>
                <span className="font-label-mono text-label-mono text-[10px] text-text-primary font-semibold uppercase">
                  LinkedIn
                </span>
              </a>
              <a className="p-3 rounded bg-surface-subtle border border-border-hairline flex flex-col items-center justify-center gap-1.5 hover:border-text-primary transition-colors text-center" href={contact.resume} rel="noopener noreferrer" target="_blank">
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime">
                  {"03 // DOSSIER"}
                </span>
                <span className="font-label-mono text-label-mono text-[10px] text-text-primary font-semibold uppercase">
                  Résumé ↗
                </span>
              </a>
            </div>
          </div>
          {/* Editorial Signature Mark */}
          <div className="mt-4 p-4 rounded bg-surface-subtle/50 border border-border-hairline/80 flex flex-col items-center justify-center gap-1 text-center lg:col-span-12">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-lime">
              </span>
              <span className="font-label-mono text-label-mono text-[10px] uppercase tracking-widest text-text-primary">
                KARWA® STUDIOS
              </span>
            </div>
            <p className="font-label-mono text-label-mono text-[9px] text-text-muted italic tracking-wide mt-0.5">
              {" "}&quot;Designed with curiosity. Built with intention.&quot;{" "}
            </p>
            <span className="font-label-mono text-label-mono text-[8px] text-text-muted/60 mt-1 uppercase tracking-widest">
              {"PBR SHADER // LATENCY AUDITED // 2025"}
            </span>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
