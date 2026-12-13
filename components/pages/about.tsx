import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";
import { contact } from "@/components/site/site-data";
import AboutPrinciples from "./about-principles";

export default function AboutPage() {
  return (
    <SiteFrame active="about" tone="oxide">
      <div className="flex flex-col w-full text-text-primary md:mx-auto md:max-w-[1440px]">
        {/* SECTION 1: HERO & TELEMETRY */}
        <section className="flex flex-col px-margin pt-space-md pb-space-lg md:px-margin-tablet md:pt-space-xl lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:px-margin-desktop lg:pb-space-xl">
          {/* Telemetry Badges & Local Matrix */}
          <div className="flex items-center justify-between gap-space-xs mb-space-md lg:col-span-12">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#1B1A18] border border-[#312E29]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722] shadow-[0_0_6px_#FF5722]">
              </span>
              <span className="font-label-mono text-label-mono text-[#A19C93] text-[10px] tracking-wider uppercase">
                {`LOC: ${contact.timezone}`}
              </span>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded bg-[#1B1A18] border border-[#312E29]">
              <span className="font-label-mono text-label-mono text-[#FF5722] text-[10px] tracking-widest">
                [ENG::SYS_02]
              </span>
            </div>
          </div>
          {/* Oversized Editorial Title */}
          <h1 className="font-display-hero-mobile text-display-hero-mobile uppercase text-text-primary tracking-tight leading-[0.98] mb-space-sm md:text-headline-lg lg:col-span-7 lg:col-start-1 lg:text-display-hero">
            Curious{" "}
            <span className="text-[#D6C5A5]">
              by nature.
            </span>
            <br />
            Engineer{" "}
            <span className="text-[#FF5722]">
              by craft.
            </span>
          </h1>
          <p className="font-body-md text-body-md text-text-muted leading-relaxed mt-2 mb-space-lg md:max-w-2xl md:text-body-lg lg:col-span-7 lg:col-start-1">
            {" "}I believe exceptional digital experiences materialize when engineering precision, tactile intuition, and creative computational thinking operate synchronously.{" "}
          </p>
          {/* Visual Artifact: Abstract Wireframe & Reflective Surface */}
          <div className="relative w-full rounded-xl overflow-hidden bg-surface-subtle shadow-xl lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-2 lg:self-start">
            {" "}
            <Image alt="High quality 3D abstract metallic wireframe architectural structure rendered in a dark obsidian studio environment. Matte titanium geometric polygons intertwined with thin luminous acid-lime laser coordinate pins. Subtle chrome reflections, caustic lighting, hyper-detailed mathematical depth, architectural brutalist mood." className="w-full h-56 object-cover object-center md:h-80" height={768} sizes="(min-width: 1024px) 40vw, 100vw" src="/stitch/karwa-studios/about-wireframe.jpg" width={1408} />
            {" "}
            {/* Coordinate Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-base via-surface-base/30 to-transparent flex flex-col justify-between p-space-sm pointer-events-none">
              <div className="flex justify-between items-center">
                <span className="font-label-mono text-label-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-surface-elevated/90 text-text-muted tracking-widest">
                  OBJ::LXK_CORE_V2.1
                </span>
                <span className="font-label-mono text-label-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-surface-elevated/90 text-accent-lime">
                  STABLE INF
                </span>
              </div>
              <div className="flex items-end justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-mono text-label-mono text-[9px] text-text-muted tracking-widest uppercase">
                    SPEC: DESIGN SYSTEMS &amp; COMPONENT ENGINES
                  </span>
                  <span className="font-headline-sm text-headline-sm text-text-primary text-[15px] uppercase tracking-tight">
                    LAXMIKANT KARWA
                  </span>
                </div>
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime uppercase tracking-widest">
                  [ONLINE]
                </span>
              </div>
            </div>
            {" "}
          </div>
        </section>
        {/* SECTION 2: INTRODUCTORY NARRATIVE */}
        <section className="flex flex-col px-margin py-space-lg bg-surface-subtle shadow-md md:px-margin-tablet md:py-space-xl lg:grid lg:grid-cols-12 lg:gap-x-gutter-desktop lg:px-margin-desktop">
          <div className="flex items-center gap-2 mb-space-sm lg:col-span-12">
            <span className="font-label-mono text-label-mono text-accent-lime text-[11px] uppercase tracking-wider">
              {"// 01_FOUNDATION"}
            </span>
            <span className="font-label-mono text-label-mono text-text-muted text-[11px] uppercase tracking-wider">
              ABOUT THE ARCHITECT
            </span>
          </div>
          <div className="space-y-space-sm font-body-md text-body-md text-text-muted leading-relaxed lg:col-span-7">
            {" "}
            <p>
              {" "}I am a Lead Frontend Engineer and Architect specializing in resilient design systems, deterministic state machines, and high-performance user interfaces. For me, code is not just execution—it is structural ergonomics.{" "}
            </p>
            {" "}
            <p>
              {" "}My journey across tier-1 software companies—such as{" "}
              <span className="text-text-primary font-medium">
                Michelin
              </span>
              ,{" "}
              <span className="text-text-primary font-medium">
                Fiserv
              </span>
              , and{" "}
              <span className="text-text-primary font-medium">
                Mindstix
              </span>
              —has centered on bridging the friction between complex engineering pipelines and nuanced, gallery-grade visual execution.{" "}
            </p>
            {" "}
            <p>
              {" "}I treat state management like distributed consensus and typography like structural engineering. Beyond enterprise systems, I explore local LLMs, AST code modifiers, and low-latency interaction protocols that make modern applications feel genuinely alive.{" "}
            </p>
            {" "}
          </div>
          {/* Micro-metrics Grid */}
          <div className="grid grid-cols-2 gap-space-xs mt-space-md md:gap-space-sm lg:col-span-5 lg:mt-0 lg:self-start">
            <div className="p-space-sm rounded-lg bg-[#242321] border border-[#312E29] flex flex-col justify-between">
              <span className="font-label-mono text-label-mono text-[10px] text-[#A19C93] uppercase tracking-wider">
                SPECIALTY
              </span>
              <span className="font-headline-sm text-headline-sm text-[16px] text-[#D6C5A5] mt-1">
                Design Systems
              </span>
            </div>
            <div className="p-space-sm rounded-lg bg-[#242321] border border-[#312E29] flex flex-col justify-between">
              <span className="font-label-mono text-label-mono text-[10px] text-[#A19C93] uppercase tracking-wider">
                ENGINEERING CORE
              </span>
              <span className="font-headline-sm text-headline-sm text-[16px] text-[#EDE8E1] mt-1">
                React &amp; TypeScript
              </span>
            </div>
            <div className="p-space-sm rounded-lg bg-[#242321] border border-[#312E29] flex flex-col justify-between">
              <span className="font-label-mono text-label-mono text-[10px] text-[#A19C93] uppercase tracking-wider">
                FRAMEWORKS
              </span>
              <span className="font-headline-sm text-headline-sm text-[16px] text-[#EDE8E1] mt-1">
                Next · Astro · Svelte
              </span>
            </div>
            <div className="p-space-sm rounded-lg bg-[#242321] border border-[#312E29] flex flex-col justify-between">
              <span className="font-label-mono text-label-mono text-[10px] text-[#A19C93] uppercase tracking-wider">
                LOCAL AI EXPERIMENT
              </span>
              <span className="font-headline-sm text-headline-sm text-[16px] text-[#FF5722] mt-1 font-semibold">
                Ollama / Qwen 2.5
              </span>
            </div>
          </div>
        </section>
        {/* SECTION 3: PHILOSOPHY ACCORDIONS */}
        <section className="flex flex-col px-margin py-space-xl md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-label-mono text-accent-lime text-[11px] uppercase tracking-wider">
                {"// 02_THESIS"}
              </span>
              <span className="font-label-mono text-label-mono text-text-muted text-[11px] uppercase tracking-wider">
                CORE OPERATING PRINCIPLES
              </span>
            </div>
            <span className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase">
              [3 AXIOMS]
            </span>
          </div>
          {/* Accordion Deck */}
          <AboutPrinciples />
        </section>
        {/* SECTION 4: PROFESSIONAL JOURNEY */}
        <section className="flex flex-col px-margin py-space-lg bg-surface-subtle shadow-md md:px-margin-tablet md:py-space-xl lg:px-margin-desktop">
          <div className="flex items-center justify-between mb-space-md">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-label-mono text-accent-lime text-[11px] uppercase tracking-wider">
                {"// 03_TRAJECTORY"}
              </span>
              <span className="font-label-mono text-label-mono text-text-muted text-[11px] uppercase tracking-wider">
                VERIFIED EXPERIENCE
              </span>
            </div>
            <span className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase">
              2018—NOW
            </span>
          </div>
          {/* Career Cards */}
          <div className="flex flex-col gap-space-sm md:grid md:grid-cols-2 md:gap-space-md lg:grid-cols-3">
            {/* Michelin */}
            <div className="p-space-md rounded-lg bg-[#1B1A18] border border-[#312E29] shadow-sm flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-headline-sm text-headline-sm text-[18px] text-[#EDE8E1]">
                    Michelin
                  </span>
                  <p className="font-label-mono text-label-mono text-[11px] text-[#FF5722] tracking-wide uppercase mt-0.5">
                    Frontend Engineer · Systems Architect
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[9px] text-[#D6C5A5] tracking-widest uppercase">
                  ENTERPRISE
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-[#A19C93] leading-relaxed mt-1">
                Spearheaded enterprise-level design system modularity and scalable frontend pipelines across high-throughput global distribution platforms. Enforced unified tokenization, zero-regression component libraries, and strict accessibility compliance.
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  Design Systems
                </span>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  TypeScript
                </span>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  React Architecture
                </span>
              </div>
            </div>
            {/* Fiserv */}
            <div className="p-space-md rounded-lg bg-[#1B1A18] border border-[#312E29] shadow-sm flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-headline-sm text-headline-sm text-[18px] text-[#EDE8E1]">
                    Fiserv
                  </span>
                  <p className="font-label-mono text-label-mono text-[11px] text-[#FF5722] tracking-wide uppercase mt-0.5">
                    Software Engineer (Frontend)
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[9px] text-[#D6C5A5] tracking-widest uppercase">
                  FINTECH
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-[#A19C93] leading-relaxed mt-1">
                Constructed resilient, zero-failure financial service interfaces and secure transaction workflows. Standardized cross-application UI consistency and micro-frontend integrations handling high transactional concurrency.
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  Financial UI
                </span>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  State Machines
                </span>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  Secure Flows
                </span>
              </div>
            </div>
            {/* Mindstix */}
            <div className="p-space-md rounded-lg bg-[#1B1A18] border border-[#312E29] shadow-sm flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-headline-sm text-headline-sm text-[18px] text-[#EDE8E1]">
                    Mindstix Software Labs
                  </span>
                  <p className="font-label-mono text-label-mono text-[11px] text-[#FF5722] tracking-wide uppercase mt-0.5">
                    Software Engineer
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[9px] text-[#D6C5A5] tracking-widest uppercase">
                  PRODUCT LAB
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-[#A19C93] leading-relaxed mt-1">
                Developed highly interactive client applications, multi-tenant UI architectures, and rich mobile-first web modules utilizing modern framework ecosystems and real-time interaction patterns.
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  Modern JS/TS
                </span>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  Next.js
                </span>
                <span className="px-2 py-0.5 rounded bg-[#111110] border border-[#312E29] font-label-mono text-label-mono text-[10px] text-[#D6C5A5]">
                  UI Motion
                </span>
              </div>
            </div>
          </div>
        </section>
        {/* SECTION 5: TECHNICAL EXPLORATION & INTERESTS */}
        <section className="flex flex-col px-margin py-space-xl md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex items-center gap-2 mb-space-md">
            <span className="font-label-mono text-label-mono text-accent-lime text-[11px] uppercase tracking-wider">
              {"// 04_EXPLORATION"}
            </span>
            <span className="font-label-mono text-label-mono text-text-muted text-[11px] uppercase tracking-wider">
              LAB &amp; RESEARCH RADAR
            </span>
          </div>
          <div className="grid grid-cols-1 gap-space-sm md:grid-cols-2 md:gap-space-md">
            {/* Item 1 */}
            <Link className="p-space-md rounded-lg bg-surface-subtle flex items-start gap-space-sm" href="/playground#local-ai">
              <span className="material-symbols-outlined text-accent-lime text-[24px] mt-0.5">
                memory
              </span>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-headline-sm text-headline-sm text-[16px] text-text-primary">
                    Local AI &amp; Edge Models
                  </span>
                  <span className="px-1.5 py-0.2 rounded bg-surface-elevated font-label-mono text-label-mono text-[9px] text-accent-lime">
                    RUNNING
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-text-muted mt-1 leading-normal">
                  {" "}Local quantized inference pipelines with Ollama and Qwen 2.5 on Apple Silicon, investigating edge-native UI context synthesizers.{" "}
                </p>
              </div>
            </Link>
            {/* Item 2 */}
            <Link className="p-space-md rounded-lg bg-surface-subtle flex items-start gap-space-sm" href="/playground">
              <span className="material-symbols-outlined text-accent-lime text-[24px] mt-0.5">
                deployed_code
              </span>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-[16px] text-text-primary">
                  Design Systems as Code &amp; ASTs
                </span>
                <p className="font-body-sm text-body-sm text-text-muted mt-1 leading-normal">
                  {" "}Custom Babel and SWC plugin generation, transforming design tokens directly into typed runtime styling primitives and automated contracts.{" "}
                </p>
              </div>
            </Link>
            {/* Item 3 */}
            <Link className="p-space-md rounded-lg bg-surface-subtle flex items-start gap-space-sm" href="/playground">
              <span className="material-symbols-outlined text-accent-lime text-[24px] mt-0.5">
                speed
              </span>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-[16px] text-text-primary">
                  Zero-Jank Web Performance
                </span>
                <p className="font-body-sm text-body-sm text-text-muted mt-1 leading-normal">
                  {" "}Micro-bundle reduction, aggressive Island Architecture experimentation, and sub-10ms INP (Interaction to Next Paint) auditing.{" "}
                </p>
              </div>
            </Link>
            {/* Item 4 */}
            <Link className="p-space-md rounded-lg bg-surface-subtle flex items-start gap-space-sm" href="/playground">
              <span className="material-symbols-outlined text-accent-lime text-[24px] mt-0.5">
                view_in_ar
              </span>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-[16px] text-text-primary">
                  Procedural Shaders &amp; Creative Code
                </span>
                <p className="font-body-sm text-body-sm text-text-muted mt-1 leading-normal">
                  {" "}GLSL fragment experiments, fluid interaction mathematics, and physical spring behaviors applied to micro-state user interfaces.{" "}
                </p>
              </div>
            </Link>
          </div>
        </section>
        {/* SECTION 6: CLOSING CTA & SIGN-OFF */}
        <section className="flex flex-col px-margin pb-space-2xl md:px-margin-tablet md:items-center lg:px-margin-desktop">
          <div className="p-space-lg rounded-xl bg-surface-subtle shadow-xl flex flex-col items-center text-center md:w-full md:max-w-3xl md:p-space-xl">
            <div className="w-10 h-10 rounded-full bg-surface-elevated flex items-center justify-center mb-space-sm text-accent-lime">
              <span className="material-symbols-outlined text-[20px]">
                terminal
              </span>
            </div>
            <span className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest uppercase mb-1">
              {"// INITIATE CONTACT"}
            </span>
            <h2 className="font-headline-sm text-headline-sm text-[22px] text-text-primary tracking-tight max-w-xs mb-2">
              {" "}Let’s connect on architecture, engineering, or creative systems.{" "}
            </h2>
            <p className="font-body-sm text-body-sm text-text-muted italic mb-space-md">
              {" \"Designed with curiosity. Built with intention.\" "}
            </p>
            {/* Action Row */}
            <div className="w-full flex flex-col gap-space-xs">
              <a className="w-full py-3 rounded bg-[#FF5722] text-[#111110] font-label-mono text-label-mono text-[12px] uppercase font-semibold flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,87,34,0.25)] hover:opacity-95 transition-opacity" href={`mailto:${contact.email}`}>
                <span className="material-symbols-outlined text-[18px]">
                  alternate_email
                </span>
                Dispatch Email
              </a>
              <div className="grid grid-cols-3 gap-space-xs w-full mt-1">
                <a className="py-2.5 rounded bg-[#242321] border border-[#312E29] text-[#EDE8E1] font-label-mono text-label-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-1 hover:text-[#FF5722] transition-colors" href={contact.github} rel="noopener noreferrer" target="_blank">
                  <span className="material-symbols-outlined text-[15px]">
                    code
                  </span>
                  GitHub
                </a>
                <a className="py-2.5 rounded bg-[#242321] border border-[#312E29] text-[#EDE8E1] font-label-mono text-label-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-1 hover:text-[#FF5722] transition-colors" href={contact.linkedin} rel="noopener noreferrer" target="_blank">
                  <span className="material-symbols-outlined text-[15px]">
                    hub
                  </span>
                  LinkedIn
                </a>
                <a className="py-2.5 rounded bg-[#242321] border border-[#312E29] text-[#EDE8E1] font-label-mono text-label-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-1 hover:text-[#FF5722] transition-colors" href={contact.resume} rel="noopener noreferrer" target="_blank">
                  <span className="material-symbols-outlined text-[15px]">
                    description
                  </span>
                  Résumé
                </a>
              </div>
            </div>
          </div>
          {/* Final Telemetry Stamp */}
          <div className="flex items-center justify-between mt-space-md px-1 md:w-full md:max-w-3xl">
            <span className="font-label-mono text-label-mono text-[9px] text-text-muted tracking-widest uppercase">
              P_ID: LAXMIKANT_KARWA
            </span>
            <span className="font-label-mono text-label-mono text-[9px] text-text-muted tracking-widest uppercase">
              REV: 2025.04.SYS
            </span>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
