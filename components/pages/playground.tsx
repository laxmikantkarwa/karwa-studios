import Image from "next/image";
import Link from "next/link";
import { SiteFrame } from "@/components/site/chrome";
import { contact } from "@/components/site/site-data";
import { ExperimentCard, FilterPills, KineticTypeMatrix, PlaygroundFilterProvider } from "./playground-interactive";

export default function PlaygroundPage() {
  return (
    <SiteFrame active="playground" tone="oxide">
      <PlaygroundFilterProvider>
      <div className="flex flex-col w-full text-text-primary md:mx-auto md:max-w-[1440px]">
        {/* SECTION 1: EDITORIAL HEADER & FILTER BAR */}
        <section className="flex flex-col px-margin pt-space-md pb-space-lg md:px-margin-tablet md:pt-space-xl lg:px-margin-desktop">
          {/* Meta tag badge */}
          <div className="flex items-center gap-space-xs mb-space-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-lime shadow-[0_0_8px_#C5FF45]">
            </span>
            <span className="font-label-mono text-label-mono text-accent-lime uppercase tracking-widest">
              {"[LAB_ENVIRONMENT // V3.2]"}
            </span>
          </div>
          {/* Editorial typography headline */}
          <h1 className="font-display-hero-mobile text-display-hero-mobile tracking-tight text-text-primary uppercase mb-space-sm md:max-w-4xl md:text-headline-lg lg:text-display-hero">
            {" "}Curiosity has no production deadline.{" "}
          </h1>
          {/* Supporting statement */}
          <p className="font-body-md text-body-md text-text-muted max-w-xl md:text-body-lg md:max-w-2xl">
            {" A space for ideas, experiments, prototypes, and things I build simply because they're interesting. Zero sprints. Pure computational play. "}
          </p>
          {/* Filter Pill Categories (Horizontal scrollable track) */}
          <FilterPills />
        </section>
        {/* SECTION 2: FEATURED EXPERIMENTS LIST */}
        <section className="flex flex-col gap-space-lg px-margin pb-space-2xl md:grid md:grid-cols-2 md:px-margin-tablet lg:gap-gutter-desktop lg:px-margin-desktop">
          {/* EXPERIMENT 01: LOCAL AI AGENT PLATFORM */}
          <ExperimentCard cat="ai" className="experiment-card flex flex-col rounded-xl bg-surface-subtle overflow-hidden shadow-lg transition-all scroll-mt-20" id="local-ai">
            <div className="flex items-center justify-between px-4 py-3 bg-[#242321] border-b border-[#312E29]">
              <span className="font-label-mono text-[10px] text-[#FF5722] tracking-wider uppercase font-semibold">
                {"[EXP_01 // OLLAMA_QWEN // LOCAL_INFERENCE]"}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#1B1A18] border border-[#312E29] font-label-mono text-[9px] uppercase tracking-wider text-[#D6C5A5]">
                AI &amp; LOCAL LLMS
              </span>
            </div>
            <div className="relative bg-[#0D0D0C] p-4 font-code-md text-code-md text-[#EDE8E1] overflow-hidden">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#262522] -mx-4 -mt-4 px-4 pt-3 bg-[#161514]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5722] opacity-90">
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D6C5A5] opacity-60">
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#312E29]">
                  </span>
                  <span className="font-label-mono text-[10px] text-[#A19C93] ml-2">
                    SESSION: qwen2.5-coder-7b:q4_k_m
                  </span>
                </div>
                <span className="font-label-mono text-[10px] text-[#FF5722] flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722] animate-pulse">
                  </span>
                  78.4 tok/s
                </span>
              </div>
              <div className="flex flex-col gap-2 min-h-[96px] text-body-sm">
                <div className="flex items-start gap-2">
                  <span className="text-[#FF5722] font-bold">
                    &gt;
                  </span>
                  <span className="text-[#A19C93] text-xs">
                    {'agent.exec(["extract_ast", "vectorize_symbols"])'}
                  </span>
                </div>
                <p className="text-xs text-[#EDE8E1] font-code-md leading-relaxed pl-4 bg-[#1B1A18] border-l-2 border-[#FF5722] py-2 rounded">
                  Context window: 8192 tokens | Memory allocated: 4.82 GB VRAM.
                  <br />
                  Agent dispatched:{" "}
                  <span className="text-[#D6C5A5] font-semibold">
                    {"'AstParserDaemon'"}
                  </span>
                  {" "}{"linked via ws://127.0.0.1:11434. Stream payload acknowledged in 12ms."}
                </p>
              </div>
              <div className="mt-3 pt-2 flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[10px] font-label-mono text-[#A19C93]">
                  <span>
                    KV_CACHE_BUDGET
                  </span>
                  <span className="text-[#FF5722] font-semibold">
                    59% ALLOCATED
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#242321] rounded-full overflow-hidden border border-[#312E29]">
                  <div className="h-full bg-[#FF5722] rounded-full shadow-[0_0_8px_rgba(255,87,34,0.6)]" style={{ width: "59%" }}>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-3 bg-[#1B1A18] md:flex-1">
              <h2 className="font-headline-sm text-headline-sm uppercase text-[#EDE8E1] tracking-tight">
                Local AI Agent Platform
              </h2>
              <p className="font-body-sm text-body-sm text-[#A19C93] leading-relaxed">
                On-device quantized LLM streaming client exploring interactive token visualization, context memory buffers, and autonomous agent tool execution over local WebSockets.
              </p>
              <a href={contact.github} rel="noopener noreferrer" target="_blank" className="mt-2 md:mt-auto w-full flex items-center justify-between px-4 py-3 rounded bg-[#FF5722] text-[#111110] font-label-mono text-[11px] uppercase tracking-wider font-semibold active:scale-[0.99] transition-transform shadow-[0_2px_12px_rgba(255,87,34,0.25)]">
                <span>
                  Launch Demo Prototype
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </ExperimentCard>
          {/* EXPERIMENT 02: OBSIDIAN VORONOI SHADER */}
          <ExperimentCard cat="coding" className="experiment-card flex flex-col rounded-xl bg-surface-subtle overflow-hidden shadow-lg transition-all">
            <div className="flex items-center justify-between px-4 py-3 bg-[#242321] border-b border-[#312E29]">
              <span className="font-label-mono text-[10px] text-[#FF5722] tracking-wider uppercase font-semibold">
                {"[EXP_02 // GLSL_FRAGMENT // 60_FPS]"}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#1B1A18] border border-[#312E29] font-label-mono text-[9px] uppercase tracking-wider text-[#D6C5A5]">
                CREATIVE CODING
              </span>
            </div>
            <div className="relative w-full h-52 bg-surface-container-lowest overflow-hidden flex items-center justify-center">
              <Image alt="An abstract obsidian crystalline 3D geometric render of dark reflective cellular voronoi tessellation with razor-sharp bevelled polygon edges. Ultra deep pitch-black metallic surfaces refracting crisp neon acid-lime chromatic light seams across microscopic facets. Cinematic dark futuristic brutalist aesthetic with mathematical elegance and pristine depth of field." className="w-full h-full object-cover" height={768} sizes="(min-width: 768px) 50vw, 100vw" src="/stitch/karwa-studios/voronoi.jpg" width={1408} />
              <div className="absolute top-3 left-3 px-2 py-1 rounded bg-[#111110]/90 border border-[#312E29] backdrop-blur-md flex items-center gap-1.5 font-label-mono text-[9px] text-[#EDE8E1]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722]">
                </span>
                <span>
                  FBO: 1080x1080 @ 60.1 FPS
                </span>
              </div>
              <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-[#111110]/90 border border-[#312E29] backdrop-blur-md font-label-mono text-[9px] text-[#D6C5A5] font-medium">
                SDF_DISPERSION: 0.84λ
              </div>
            </div>
            <div className="p-4 flex flex-col gap-3 bg-[#1B1A18] md:flex-1">
              <h2 className="font-headline-sm text-headline-sm uppercase text-[#EDE8E1] tracking-tight">
                Obsidian Voronoi Shader
              </h2>
              <p className="font-body-sm text-body-sm text-[#A19C93] leading-relaxed">
                Real-time cellular distance field shader with signed-distance edge beveling, chromatic dispersion, and pointer-reactive light refraction.
              </p>
              <a href={contact.github} rel="noopener noreferrer" target="_blank" className="mt-2 md:mt-auto w-full flex items-center justify-between px-4 py-3 rounded bg-[#242321] border border-[#312E29] text-[#EDE8E1] hover:bg-[#312E29] font-label-mono text-[11px] uppercase tracking-wider font-semibold active:scale-[0.99] transition-all">
                <span>
                  Launch Shader Canvas
                </span>
                <span className="material-symbols-outlined text-[18px] text-[#FF5722]">
                  open_in_new
                </span>
              </a>
            </div>
          </ExperimentCard>
          {/* EXPERIMENT 03: KINETIC VARIABLE TYPE MATRIX */}
          <ExperimentCard cat="motion" className="experiment-card flex flex-col rounded-xl bg-surface-subtle overflow-hidden shadow-lg transition-all">
            <div className="flex items-center justify-between px-4 py-3 bg-[#242321] border-b border-[#312E29]">
              <span className="font-label-mono text-[10px] text-[#FF5722] tracking-wider uppercase font-semibold">
                {"[EXP_03 // CSS_CUSTOM_PROPS // MOTION]"}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#1B1A18] border border-[#312E29] font-label-mono text-[9px] uppercase tracking-wider text-[#D6C5A5]">
                MOTION &amp; INTERACTION
              </span>
            </div>
            <div className="bg-[#0D0D0C] p-4 flex flex-col items-center justify-center select-none border-b border-[#262522] scroll-mt-20" id="type-matrix-sandbox">
              <KineticTypeMatrix />
              <span className="font-label-mono text-[9px] text-[#A19C93] mt-2 uppercase tracking-widest">
                [TAP GLYPHS TO MODULATE BEZIER FLUIDITY]
              </span>
            </div>
            <div className="p-4 flex flex-col gap-3 bg-[#1B1A18] md:flex-1">
              <h2 className="font-headline-sm text-headline-sm uppercase text-[#EDE8E1] tracking-tight">
                Kinetic Variable Type Matrix
              </h2>
              <p className="font-body-sm text-body-sm text-[#A19C93] leading-relaxed">
                Staggered variable-weight typography grid driven by proximity velocity and damped cubic-bezier interpolation for tactile spatial interfaces.
              </p>
              <a href="#type-matrix-sandbox" className="mt-2 md:mt-auto w-full flex items-center justify-between px-4 py-3 rounded bg-[#242321] border border-[#312E29] text-[#EDE8E1] hover:bg-[#312E29] font-label-mono text-[11px] uppercase tracking-wider font-semibold active:scale-[0.99] transition-all">
                <span>
                  Inspect Interaction
                </span>
                <span className="material-symbols-outlined text-[18px] text-[#FF5722]">
                  touch_app
                </span>
              </a>
            </div>
          </ExperimentCard>
          {/* EXPERIMENT 04: RK4 DETERMINISTIC SPRING SOLVER */}
          <ExperimentCard cat="microui" className="experiment-card flex flex-col rounded-xl bg-surface-subtle overflow-hidden shadow-lg transition-all">
            <div className="flex items-center justify-between px-4 py-3 bg-[#242321] border-b border-[#312E29]">
              <span className="font-label-mono text-[10px] text-[#FF5722] tracking-wider uppercase font-semibold">
                {"[EXP_04 // RK4_PHYSICS // ZERO_OVERSHOOT]"}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#1B1A18] border border-[#312E29] font-label-mono text-[9px] uppercase tracking-wider text-[#D6C5A5]">
                MICRO-UI EXPERIMENTS
              </span>
            </div>
            <div className="bg-[#0D0D0C] p-4 flex flex-col gap-3 border-b border-[#262522]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 font-label-mono text-[10px] text-[#A19C93]">
                  <span>
                    STIFFNESS (k):{" "}
                    <strong className="text-[#EDE8E1]">
                      240
                    </strong>
                  </span>
                  <span>
                    DAMPING (ζ):{" "}
                    <strong className="text-[#D6C5A5]">
                      0.72
                    </strong>
                  </span>
                </div>
                <span className="font-label-mono text-[9px] text-[#FF5722] uppercase tracking-widest font-semibold">
                  [CRITICAL_DAMP]
                </span>
              </div>
              <div className="w-full h-24 bg-[#161514] rounded border border-[#262522] flex items-center justify-center p-2 relative overflow-hidden">
                <svg className="w-full h-full text-[#FF5722] overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 300 80">
                  <line stroke="#312E29" strokeDasharray="3 3" strokeWidth="1" x1="0" x2="300" y1="40" y2="40">
                  </line>
                  <path d="M 0,75 C 20,75 35,5 65,5 C 95,5 110,48 140,48 C 170,48 190,38 220,40 C 250,40 275,40 300,40" fill="none" stroke="#FF5722" strokeLinecap="round" strokeWidth="2.5">
                  </path>
                  <circle className="shadow-[0_0_8px_#D6C5A5]" cx="220" cy="40" fill="#D6C5A5" r="3.5">
                  </circle>
                </svg>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <div className="flex flex-col gap-1 p-2 rounded bg-[#1B1A18] border border-[#262522]">
                  <span className="font-label-mono text-[9px] text-[#A19C93] uppercase">
                    SETTLING TIME
                  </span>
                  <span className="font-code-md text-xs text-[#EDE8E1] font-medium">
                    182ms (60 FPS)
                  </span>
                </div>
                <div className="flex flex-col gap-1 p-2 rounded bg-[#1B1A18] border border-[#262522]">
                  <span className="font-label-mono text-[9px] text-[#A19C93] uppercase">
                    PEAK JANK DELTA
                  </span>
                  <span className="font-code-md text-xs text-[#FF5722] font-medium">
                    0.00% Δt
                  </span>
                </div>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-3 bg-[#1B1A18] md:flex-1">
              <h2 className="font-headline-sm text-headline-sm uppercase text-[#EDE8E1] tracking-tight">
                Deterministic Runge-Kutta 4th Order Spring
              </h2>
              <p className="font-body-sm text-body-sm text-[#A19C93] leading-relaxed">
                Frame-rate independent RK4 spring solver crafted for micro-UI gesture snap-backs, gesture flick physics, and zero-jank drawer dismissals.
              </p>
              <Link href="/frontend" className="mt-2 md:mt-auto w-full flex items-center justify-between px-4 py-3 rounded bg-[#242321] border border-[#312E29] text-[#EDE8E1] hover:bg-[#312E29] font-label-mono text-[11px] uppercase tracking-wider font-semibold active:scale-[0.99] transition-all">
                <span>
                  Tweak Parameters
                </span>
                <span className="material-symbols-outlined text-[18px] text-[#FF5722]">
                  tune
                </span>
              </Link>
            </div>
          </ExperimentCard>
        </section>
        {/* SECTION 3: EXPERIMENTAL MANIFESTO & TELEMETRY FOOTER */}
        <section className="flex flex-col px-margin pb-space-xl md:px-margin-tablet md:items-center lg:px-margin-desktop">
          <div className="rounded-xl bg-surface-subtle p-6 flex flex-col gap-4 shadow-xl md:w-full md:max-w-3xl md:p-space-xl">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#FF5722] text-[24px]">
                terminal
              </span>
              <span className="font-label-mono text-[10px] text-[#FF5722] uppercase tracking-widest font-semibold">
                [LAB_PHILOSOPHY]
              </span>
            </div>
            <blockquote className="font-headline-sm text-headline-sm text-[#EDE8E1] tracking-tight leading-snug">
              “The most valuable engineering insights emerge when exploring constraints without client briefs.”
            </blockquote>
            <div className="flex items-center gap-2 text-[#A19C93] text-xs font-label-mono">
              <span className="w-4 h-0.5 bg-[#FF5722]">
              </span>
              <span className="text-[#D6C5A5]">
                LAXMIKANT KARWA, CHIEF OF CREATIVE COMPUTATION
              </span>
            </div>
            <div className="mt-4 pt-4 bg-[#242321] border border-[#312E29] rounded-lg p-3 flex flex-col gap-1.5 font-label-mono text-[9px] text-[#A19C93]">
              <div className="flex justify-between items-center">
                <span>
                  ACTIVE_EXPERIMENTS:{" "}
                  <strong className="text-[#EDE8E1]">
                    04
                  </strong>
                </span>
                <span>
                  LATENCY_BUDGET:{" "}
                  <strong className="text-[#FF5722]">
                    &lt; 16.6ms
                  </strong>
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>
                  PIPELINE_HASH:{" "}
                  <strong className="text-[#EDE8E1]">
                    8F29A0E
                  </strong>
                </span>
                <span>
                  RUNTIME:{" "}
                  <strong className="text-[#D6C5A5]">
                    BROWSER_NATIVE
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
      </PlaygroundFilterProvider>
    </SiteFrame>
  );
}
