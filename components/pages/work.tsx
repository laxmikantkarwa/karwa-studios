import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";
import { caseStudies } from "@/components/site/site-data";
import {
  FilterButton,
  NoProjectsView,
  ProjectItem,
  ResetFilterButton,
  WorkFilterProvider,
} from "@/components/pages/work-filter";

export default function WorkPage() {
  return (
    <SiteFrame active="work" tone="lime">
      <WorkFilterProvider>
      <div className="flex flex-col w-full text-text-primary mx-auto max-w-[1440px]">
        {/* Top Editorial Header & Intro */}
        <section className="px-margin pt-4 pb-8 flex flex-col gap-6 md:px-margin-tablet md:pt-space-xl lg:px-margin-desktop">
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-label-mono text-[10px] tracking-[0.2em] text-accent-lime uppercase flex items-center gap-2">
              <span className="inline-block w-2 h-0.5 bg-accent-lime">
              </span>
              {"INDEX // 2023—2025"}
            </span>
            <span className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase tracking-widest bg-surface-subtle px-2.5 py-1 rounded-sm shadow-sm">
              {" "}04 ENTRIES ACTIVE{" "}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="font-display-hero-mobile text-display-hero-mobile text-text-primary tracking-tight leading-[1.05] md:text-headline-lg lg:font-display-hero lg:text-display-hero lg:max-w-5xl">
              {" "}Things I’ve helped build.{" "}
            </h1>
            <p className="font-body-md text-body-md text-text-muted max-w-xl leading-relaxed md:text-body-lg md:max-w-2xl">
              {" "}A curated index of digital experiences, engineering systems, and experimental prototypes crafted for scale and delight.{" "}
            </p>
          </div>
          {/* Filter Pills (Horizontal Scroll) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1" id="project-filters">
            <FilterButton filter="all">
              {" "}All Systems{" "}
            </FilterButton>
            <FilterButton filter="enterprise">
              {" "}Enterprise{" "}
            </FilterButton>
            <FilterButton filter="ai">
              {" "}AI &amp; Workflows{" "}
            </FilterButton>
            <FilterButton filter="creative">
              {" "}Creative Tech{" "}
            </FilterButton>
          </div>
        </section>
        {/* Project Catalog */}
        <section className="flex flex-col gap-8 px-margin pb-12 md:grid md:grid-cols-2 md:gap-gutter md:px-margin-tablet lg:gap-gutter-desktop lg:px-margin-desktop" id="project-list">
          {/* PROJECT 01: Enterprise Digital Experiences */}
          <ProjectItem category="enterprise" className="project-item flex flex-col bg-surface-subtle rounded-sm overflow-hidden shadow-lg transition-transform duration-200">
            {/* Media/Interactive Visualization Deck */}
            <div className="relative w-full bg-surface-container-lowest p-4 overflow-hidden">
              {" "}
              <div className="flex items-center justify-between pb-3 text-text-muted">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-surface-container-high">
                  </span>
                  <span className="w-2 h-2 rounded-full bg-surface-container-high">
                  </span>
                  <span className="w-2 h-2 rounded-full bg-surface-container-high">
                  </span>
                  <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-widest text-text-muted ml-2">
                    telemetry-node-us-east-1
                  </span>
                </div>
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-ping">
                  </span>
                  LIVE CLUSTER
                </span>
              </div>
              {" "}
              {/* Telemetry Canvas Mock */}
              <div className="bg-surface-base rounded p-3 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-wider">
                      LCP Benchmark
                    </span>
                    <span className="font-headline-sm text-headline-sm text-accent-lime">
                      0.42s
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-wider">
                      CLS Shift
                    </span>
                    <span className="font-headline-sm text-headline-sm text-text-primary">
                      0.000
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-wider">
                      Coverage
                    </span>
                    <span className="font-headline-sm text-headline-sm text-text-primary">
                      99.9%
                    </span>
                  </div>
                </div>
                {/* Micro Sparkline SVG */}
                <div className="w-full h-12 bg-surface-container-low/60 rounded flex items-end px-2 pb-1.5 gap-1">
                  <div className="flex-1 bg-surface-container-highest rounded-xs h-3">
                  </div>
                  <div className="flex-1 bg-surface-container-highest rounded-xs h-5">
                  </div>
                  <div className="flex-1 bg-surface-container-highest rounded-xs h-7">
                  </div>
                  <div className="flex-1 bg-surface-container-highest rounded-xs h-6">
                  </div>
                  <div className="flex-1 bg-surface-container-highest rounded-xs h-8">
                  </div>
                  <div className="flex-1 bg-surface-container-highest rounded-xs h-10">
                  </div>
                  <div className="flex-1 bg-accent-lime rounded-xs h-11 shadow-[0_0_8px_rgba(197,255,69,0.4)]">
                  </div>
                </div>
                <div className="flex items-center justify-between text-text-muted">
                  <span className="font-code-md text-code-md text-[10px] text-text-muted truncate">
                    {"SYS_AUDIT: A11Y AAA compliant // Micro-Frontend sync verified"}
                  </span>
                  <span className="material-symbols-outlined text-[14px] text-accent-lime">
                    verified
                  </span>
                </div>
              </div>
              {" "}
              {/* Featured Media Overlay Backdrop Image */}
              <div className="mt-3 relative h-36 rounded overflow-hidden">
                {" "}
                <Image alt="Futuristic multi-monitor enterprise software engineering dashboard with dark mode UI, glowing green diagnostic metrics, clean minimalist typographic charts, high contrast editorial aesthetic on deep charcoal surface." className="w-full h-full object-cover brightness-90 filter" height={900} sizes="(min-width: 768px) 50vw, 100vw" src="/stitch/karwa-studios/enterprise-dashboard.jpg" width={1600} />
                {" "}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-subtle via-transparent to-transparent">
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {/* Content Information */}
            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-accent-lime tracking-wider">
                  {" "}{"[01 // ENTERPRISE ARCHITECTURE]"}{" "}
                </span>
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-text-muted">
                  {" "}PRODUCTION{" "}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline-sm text-headline-sm text-text-primary tracking-tight">
                  {" "}Enterprise Digital Experiences{" "}
                </h2>
                <span className="font-body-sm text-body-sm text-accent-lime">
                  {" "}Frontend Architect &amp; Systems Engineer{" "}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                {" "}Scalable multi-tenant frontend architecture built for global enterprise scale. Implemented strict design token pipelines, micro-frontend modularity, and automated accessibility auditing.{" "}
              </p>
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  React
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  TypeScript
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Next.js
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Design Tokens
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Turborepo
                </span>
              </div>
              {/* Action Callout */}
              <div className="pt-2">
                {" "}
                <Link className="w-full flex items-center justify-between px-4 py-3 rounded-sm bg-accent-lime text-on-primary font-label-mono text-label-mono text-[11px] uppercase tracking-wider font-semibold active:scale-[0.99] transition-transform" href={caseStudies.enterprise}>
                  <span>
                    Inspect Case Study
                  </span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
                {" "}
              </div>
            </div>
          </ProjectItem>
          {/* PROJECT 02: Dealer Marketing Asset Generator */}
          <ProjectItem category="ai" className="project-item flex flex-col bg-surface-subtle rounded-sm overflow-hidden shadow-lg transition-transform duration-200">
            {/* Media/Pipeline Graph Visualization Deck */}
            <div className="relative w-full bg-surface-container-lowest p-4 overflow-hidden">
              {" "}
              <div className="flex items-center justify-between pb-3 text-text-muted">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent-lime-muted">
                  </span>
                  <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-widest text-text-muted">
                    {"DAG // Dynamic Orchestrator"}
                  </span>
                </div>
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime bg-accent-lime-muted/70 px-2 py-0.5 rounded-xs tracking-wider">
                  {" "}[PROTOTYPE / EXPLORATION]{" "}
                </span>
              </div>
              {" "}
              {/* Pipeline Flow Graphic */}
              <div className="bg-surface-base rounded p-3 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-1 text-[10px] font-label-mono">
                  <div className="flex-1 bg-surface-elevated p-2 rounded flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-accent-lime text-[16px] mb-1">
                      psychology
                    </span>
                    <span className="text-text-primary text-[9px] uppercase">
                      Agent Prompt
                    </span>
                    <span className="text-text-muted text-[8px]">
                      LLM Routing
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-text-muted text-[12px]">
                    chevron_right
                  </span>
                  <div className="flex-1 bg-surface-elevated p-2 rounded flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-accent-lime text-[16px] mb-1">
                      qr_code_2
                    </span>
                    <span className="text-text-primary text-[9px] uppercase">
                      QR Engine
                    </span>
                    <span className="text-text-muted text-[8px]">
                      Dynamic UTM
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-text-muted text-[12px]">
                    chevron_right
                  </span>
                  <div className="flex-1 bg-surface-elevated p-2 rounded flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-accent-lime text-[16px] mb-1">
                      layers
                    </span>
                    <span className="text-text-primary text-[9px] uppercase">
                      Canvas Render
                    </span>
                    <span className="text-text-muted text-[8px]">
                      SVG &amp; PDF
                    </span>
                  </div>
                </div>
                <div className="w-full bg-surface-container-low p-2 rounded flex items-center justify-between">
                  <span className="font-code-md text-code-md text-[10px] text-text-muted truncate">
                    {"> Output payload built in 420ms // 12 regional variants ready"}
                  </span>
                  <span className="font-label-mono text-label-mono text-[9px] text-accent-lime">
                    100% PASS
                  </span>
                </div>
              </div>
              {" "}
              {/* Visual Collateral Preview Mock */}
              <div className="mt-3 relative h-36 rounded overflow-hidden">
                {" "}
                <Image alt="High quality graphic design asset automation screen showing automotive advertising posters, dynamic QR codes, layered typographic templates in dark obsidian and acid lime styling, ultra clean editorial layout." className="w-full h-full object-cover brightness-90 filter" height={900} sizes="(min-width: 768px) 50vw, 100vw" src="/stitch/karwa-studios/dealer-assets.jpg" width={1600} />
                {" "}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-subtle via-transparent to-transparent">
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {/* Content Information */}
            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-accent-lime tracking-wider">
                  {" "}{"[02 // AGENTIC AI WORKFLOWS]"}{" "}
                </span>
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-text-muted">
                  {" "}CASE STUDY{" "}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline-sm text-headline-sm text-text-primary tracking-tight">
                  {" "}Dealer Marketing Asset Generator{" "}
                </h2>
                <span className="font-body-sm text-body-sm text-accent-lime">
                  {" "}Lead Frontend Engineer / Prototyping{" "}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                {" "}Automated digital campaign asset generator enabling dealer networks to assemble localized, brand-compliant creative collateral with dynamic QR code tracking and agent-assisted copy.{" "}
              </p>
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  React
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  TypeScript
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  AI Orchestration
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  QR Engine
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Tailwind
                </span>
              </div>
              {/* Action Callout */}
              <div className="pt-2">
                {" "}
                <Link className="w-full flex items-center justify-between px-4 py-3 rounded-sm bg-surface-elevated text-text-primary font-label-mono text-label-mono text-[11px] uppercase tracking-wider font-medium hover:bg-surface-container-high transition-colors" href={caseStudies.dealer}>
                  <span>
                    Deep-Dive Case Study
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-accent-lime">
                    arrow_forward
                  </span>
                </Link>
                {" "}
              </div>
            </div>
          </ProjectItem>
          {/* PROJECT 03: Local AI Agent Platform */}
          <ProjectItem category="ai" className="project-item flex flex-col bg-surface-subtle rounded-sm overflow-hidden shadow-lg transition-transform duration-200">
            {/* Media/Terminal Deck */}
            <div className="relative w-full bg-surface-container-lowest p-4 overflow-hidden">
              {" "}
              <div className="flex items-center justify-between pb-3 text-text-muted">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent-lime">
                  </span>
                  <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-widest text-text-muted">
                    {"WS://127.0.0.1:11434"}
                  </span>
                </div>
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime bg-accent-lime-muted/60 px-2 py-0.5 rounded-xs tracking-wider">
                  {" "}[OPEN SOURCE &amp; EXPERIMENTAL]{" "}
                </span>
              </div>
              {" "}
              {/* Simulated Terminal Shell */}
              <div className="bg-surface-base rounded p-3 flex flex-col gap-2 font-code-md text-code-md text-[10px]">
                <div className="flex items-center justify-between text-text-muted">
                  <span>
                    $ ollama run qwen2.5:7b-instruct-q4_K_M
                  </span>
                  <span className="text-accent-lime">
                    78.4 tok/s
                  </span>
                </div>
                <div className="bg-surface-container-low p-2 rounded flex flex-col gap-1 text-text-primary">
                  <div className="flex items-center gap-2">
                    <span className="text-accent-lime font-bold">
                      &gt;&gt;
                    </span>
                    <span className="truncate">
                      Tool Invoked: `git_diff_analyzer` [exec=14ms]
                    </span>
                  </div>
                  <div className="text-text-muted text-[9px] flex items-center justify-between pt-1">
                    <span>
                      Ctx: 4,096 / 32,768 [Quant: 4-bit INT]
                    </span>
                    <span className="text-accent-lime">
                      VRAM: 5.2GB
                    </span>
                  </div>
                </div>
              </div>
              {" "}
              {/* Terminal Concept Art */}
              <div className="mt-3 relative h-36 rounded overflow-hidden">
                {" "}
                <Image alt="Monochrome dark theme code editor terminal console interface with streaming neon green tokens, computational neural network telemetry graph on pure obsidian screen with sharp typography." className="w-full h-full object-cover brightness-90 filter" height={900} sizes="(min-width: 768px) 50vw, 100vw" src="/stitch/karwa-studios/local-ai-terminal.jpg" width={1600} />
                {" "}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-subtle via-transparent to-transparent">
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {/* Content Information */}
            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-accent-lime tracking-wider">
                  {" "}{"[03 // ON-DEVICE INFERENCE]"}{" "}
                </span>
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-text-muted">
                  {" "}RESEARCH{" "}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline-sm text-headline-sm text-text-primary tracking-tight">
                  {" "}Local AI Agent Platform{" "}
                </h2>
                <span className="font-body-sm text-body-sm text-accent-lime">
                  {" "}Independent Engineering Exploration{" "}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                {" "}Low-latency client interface communicating with local quantized LLMs. Explores streaming token visualization, context window heatmaps, and on-device agent tool execution.{" "}
              </p>
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Ollama
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Qwen 2.5
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  WebSockets
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Svelte
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Node.js
                </span>
              </div>
              {/* Action Callout */}
              <div className="pt-2">
                {" "}
                <Link className="w-full flex items-center justify-between px-4 py-3 rounded-sm bg-surface-elevated text-text-primary font-label-mono text-label-mono text-[11px] uppercase tracking-wider font-medium hover:bg-surface-container-high transition-colors" href="/playground#local-ai">
                  <span>
                    Inspect Architecture
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-accent-lime">
                    arrow_forward
                  </span>
                </Link>
                {" "}
              </div>
            </div>
          </ProjectItem>
          {/* PROJECT 04: Interactive Web Experiments */}
          <ProjectItem category="creative" className="project-item flex flex-col bg-surface-subtle rounded-sm overflow-hidden shadow-lg transition-transform duration-200">
            {/* Media/WebGL Visual Deck */}
            <div className="relative w-full bg-surface-container-lowest p-4 overflow-hidden">
              {" "}
              <div className="flex items-center justify-between pb-3 text-text-muted">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse">
                  </span>
                  <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-widest text-text-muted">
                    {"GPU // 60.0 FPS STABLE"}
                  </span>
                </div>
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime tracking-widest uppercase">
                  {" "}GLSL VORONOI{" "}
                </span>
              </div>
              {" "}
              {/* Interactive Physics Spring Canvas Simulation */}
              <div className="bg-surface-base rounded p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between text-text-muted text-[10px] font-label-mono">
                  <span className="text-accent-lime">
                    SPRING: stiffness=180 damping=12
                  </span>
                  <span>
                    DRAWCALLS: 2
                  </span>
                </div>
                {/* Generative Wave Preview (Inline SVG) */}
                <div className="w-full h-14 bg-surface-container-low rounded flex items-center justify-center overflow-hidden relative">
                  <svg className="w-full h-full text-accent-lime/80" fill="none" preserveAspectRatio="none" viewBox="0 0 300 60">
                    <path d="M0,30 Q40,5 80,30 T160,30 T240,30 T300,30" stroke="currentColor" strokeLinecap="round" strokeWidth="2">
                    </path>
                    <path d="M0,30 Q40,55 80,30 T160,30 T240,30 T300,30" stroke="currentColor" strokeDasharray="4 4" strokeOpacity="0.4" strokeWidth="1">
                    </path>
                  </svg>
                  <div className="absolute right-2 bottom-1 font-label-mono text-label-mono text-[8px] text-text-muted">
                    {" "}dt: 16.6ms{" "}
                  </div>
                </div>
              </div>
              {" "}
              {/* Generative Visual Artwork Placeholder */}
              <div className="mt-3 relative h-36 rounded overflow-hidden">
                {" "}
                <Image alt="Abstract 3D generative procedural geometry with kinetic typography ripples, iridescent black chrome textures, voronoi wireframe patterns and acid lime vector particles on deep black background." className="w-full h-full object-cover brightness-90 filter" height={900} sizes="(min-width: 768px) 50vw, 100vw" src="/stitch/karwa-studios/generative-geometry.jpg" width={1600} />
                {" "}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-subtle via-transparent to-transparent">
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {/* Content Information */}
            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-accent-lime tracking-wider">
                  {" "}{"[04 // CREATIVE COMPUTATION]"}{" "}
                </span>
                <span className="font-label-mono text-label-mono text-[10px] uppercase text-text-muted">
                  {" "}LAB{" "}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline-sm text-headline-sm text-text-primary tracking-tight">
                  {" "}Interactive Web Experiments{" "}
                </h2>
                <span className="font-body-sm text-body-sm text-accent-lime">
                  {" "}Creative Technologist{" "}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
                {" "}A collection of 60fps micro-interactions, procedural shaders, deterministic physics springs, and variable font typographic playgrounds.{" "}
              </p>
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  WebGL
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  GLSL Shaders
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Canvas API
                </span>
                <span className="font-label-mono text-label-mono text-[10px] px-2 py-0.5 rounded-sm bg-surface-elevated text-text-muted uppercase">
                  Kinetic Type
                </span>
              </div>
              {/* Action Callout */}
              <div className="pt-2">
                {" "}
                <Link className="w-full flex items-center justify-between px-4 py-3 rounded-sm bg-surface-elevated text-text-primary font-label-mono text-label-mono text-[11px] uppercase tracking-wider font-medium hover:bg-surface-container-high transition-colors" href="/playground">
                  <span>
                    Launch Playground
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-accent-lime">
                    arrow_forward
                  </span>
                </Link>
                {" "}
              </div>
            </div>
          </ProjectItem>
        </section>
        {/* Interactive Empty State (shown when filters yield no items) */}
        <NoProjectsView categories={["enterprise", "ai", "creative"]} className="hidden px-margin py-12 flex flex-col items-center justify-center text-center gap-4 bg-surface-subtle mx-margin rounded-sm md:mx-margin-tablet lg:mx-margin-desktop">
          <span className="material-symbols-outlined text-[36px] text-accent-lime">
            terminal
          </span>
          <div className="flex flex-col gap-1">
            <span className="font-headline-sm text-headline-sm text-text-primary">
              System Empty
            </span>
            <p className="font-body-sm text-body-sm text-text-muted">
              No case studies matching selected filtering criteria.
            </p>
          </div>
          <ResetFilterButton className="px-4 py-2 bg-accent-lime text-on-primary font-label-mono text-label-mono text-[11px] uppercase tracking-wider rounded-sm">
            {" "}Reset Filters{" "}
          </ResetFilterButton>
        </NoProjectsView>
        {/* Bottom CTA Container */}
        <section className="mt-4 px-margin pb-6 md:px-margin-tablet md:pb-space-xl lg:px-margin-desktop">
          <div className="bg-surface-subtle p-6 rounded-sm flex flex-col gap-5 shadow-lg md:p-space-xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-lime animate-pulse">
              </span>
              <span className="font-label-mono text-label-mono text-[10px] text-accent-lime uppercase tracking-widest">
                {"TRANSMISSION // COLLABORATION"}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline-sm text-headline-sm text-text-primary leading-snug md:text-headline-md md:max-w-3xl">
                {" "}Looking for architecture consulting or senior engineering leadership?{" "}
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted">
                {" "}Available for select high-impact frontend architecture, zero-to-one design engineering, and creative technology advisory.{" "}
              </p>
            </div>
            <Link className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-accent-lime text-on-primary rounded-sm font-label-mono text-label-mono text-[12px] uppercase tracking-wider font-semibold active:scale-[0.99] transition-transform md:w-auto md:self-start" href="/contact">
              <span>
                Initiate Conversation
              </span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </Link>
            <div className="pt-3 flex items-center justify-between text-text-muted font-label-mono text-label-mono text-[9px] uppercase tracking-widest">
              <span>
                KARWA® STUDIOS
              </span>
              <span>
                PUNE • REMOTE
              </span>
              <span>
                2025 ALL RIGHTS RESERVED
              </span>
            </div>
          </div>
        </section>
      </div>
      </WorkFilterProvider>
    </SiteFrame>
  );
}
