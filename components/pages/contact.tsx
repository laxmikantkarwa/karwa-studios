import { SiteFrame } from "@/components/site/chrome";
import { contact } from "@/components/site/site-data";
import CopyButton from "@/components/site/copy-button";
import { ContactInquiry, IstClock, ScrollTopButton } from "@/components/pages/contact-client";

export default function ContactPage() {
  return (
    <SiteFrame active="contact" tone="lime">
      <div className="flex flex-col w-full mx-auto max-w-6xl">
        {/* Top Ambient Glow Field */}
        <div className="relative px-margin pt-space-md pb-space-lg overflow-hidden md:px-margin-tablet md:pt-space-xl md:pb-space-xl lg:px-margin-desktop">
          {" "}
          <div className="absolute -top-12 right-0 w-56 h-56 bg-accent-lime/5 rounded-full blur-3xl pointer-events-none">
          </div>
          {" "}
          {/* Availability Capsule */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-subtle mb-space-md shadow-[0_0_16px_rgba(197,255,69,0.08)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-lime opacity-75">
              </span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-lime shadow-[0_0_8px_#C5FF45]">
              </span>
            </span>
            <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-wider text-accent-lime">
              {" "}OPEN FOR Q1/Q2 ADVISORY &amp; ENGAGEMENTS{" "}
            </span>
          </div>
          {" "}
          {/* Editorial Typography Title */}
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-text-primary tracking-tight mb-space-sm md:font-headline-lg md:text-headline-lg md:max-w-3xl">
            {" "}Let&apos;s create something{" "}
            <span className="text-accent-lime italic">
              worth experiencing.
            </span>
            {" "}
          </h1>
          {" "}
          <p className="font-body-md text-body-md text-text-muted max-w-md leading-relaxed md:text-body-lg md:max-w-xl">
            {" "}Have an interesting engineering challenge, product architecture idea, or advisory opportunity? I&apos;d love to hear about it.{" "}
          </p>
          {" "}
          {/* Visual Scaffolding Strip */}
          <div className="flex items-center justify-between mt-space-md pt-space-xs text-text-muted">
            <span className="font-label-mono text-label-mono text-[10px] text-text-muted tracking-widest uppercase">
              LOC: PUNE / REMOTE
            </span>
            <IstClock className="font-label-mono text-label-mono text-[10px] text-accent-lime tracking-widest uppercase" />
          </div>
          {" "}
        </div>
        {/* Decorative Separator */}
        <div className="w-full h-px bg-surface-variant">
        </div>
        {/* Section 01: Inquiry Terminal Form */}
        <section className="px-margin py-space-lg flex flex-col gap-space-md relative md:px-margin-tablet md:py-space-xl lg:px-margin-desktop">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-label-mono text-[11px] text-accent-lime uppercase tracking-widest">
                {"01 //"}
              </span>
              <h2 className="font-label-mono text-label-mono text-[11px] text-text-primary uppercase tracking-widest">
                TRANSMIT INQUIRY
              </h2>
            </div>
            <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase">
              SYS.STATUS: READY
            </span>
          </div>
          <ContactInquiry />
        </section>
        {/* Decorative Separator */}
        <div className="w-full h-px bg-surface-variant">
        </div>
        {/* Section 02: Direct Channels & Verified Profiles */}
        <section className="px-margin py-space-lg flex flex-col gap-space-md md:px-margin-tablet md:py-space-xl lg:px-margin-desktop">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-label-mono text-[11px] text-accent-lime uppercase tracking-widest">
                {"02 //"}
              </span>
              <h2 className="font-label-mono text-label-mono text-[11px] text-text-primary uppercase tracking-widest">
                DIRECT CHANNELS
              </h2>
            </div>
            <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase">
              TOUCHPOINTS
            </span>
          </div>
          {/* Direct Email Card with Interactive Copy */}
          <div className="p-space-md rounded-xl bg-surface-subtle flex flex-col gap-3 shadow-md relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-lime">
                </span>
                <span className="font-label-mono text-label-mono text-[10px] text-text-muted uppercase">
                  PRIMARY INBOX
                </span>
              </div>
              <span className="font-label-mono text-label-mono text-[9px] text-accent-lime uppercase">
                PREFERRED
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-code-md text-code-md text-text-primary font-medium select-all break-all">
                {contact.email}
              </span>
              <span className="font-body-sm text-body-sm text-text-muted text-[12px]">
                Direct line to Laxmikant Karwa
              </span>
            </div>
            <CopyButton className="self-start mt-1 flex items-center gap-2 px-3 py-1.5 rounded bg-surface-elevated text-text-primary hover:text-accent-lime font-label-mono text-label-mono text-[10px] uppercase tracking-wider transition-colors active:scale-95" copiedLabel={<><span className="material-symbols-outlined text-[14px]">content_copy</span><span id="copy-email-label">COPIED TO CLIPBOARD</span></>} duration={2200} text={contact.email}>
              <span className="material-symbols-outlined text-[14px]">
                content_copy
              </span>
              <span id="copy-email-label">
                COPY EMAIL
              </span>
            </CopyButton>
          </div>
          {/* Professional Network Cards Stack */}
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-gutter">
            {/* GitHub */}
            <a className="flex items-center justify-between p-3.5 rounded-xl bg-surface-elevated text-text-primary transition-all active:scale-[0.99] group" href={contact.github} rel="noopener noreferrer" target="_blank">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    code
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-[14px] text-text-primary font-medium tracking-tight">
                    GitHub
                  </span>
                  <span className="font-label-mono text-label-mono text-[10px] text-text-muted">
                    {contact.githubHandle}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-text-muted group-hover:text-accent-lime transition-colors">
                <span className="font-label-mono text-label-mono text-[9px] uppercase hidden xs:inline">
                  VIEW CODE
                </span>
                <span className="material-symbols-outlined text-[16px]">
                  north_east
                </span>
              </div>
            </a>
            {/* LinkedIn */}
            <a className="flex items-center justify-between p-3.5 rounded-xl bg-surface-elevated text-text-primary transition-all active:scale-[0.99] group" href={contact.linkedin} rel="noopener noreferrer" target="_blank">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    hub
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-[14px] text-text-primary font-medium tracking-tight">
                    LinkedIn
                  </span>
                  <span className="font-label-mono text-label-mono text-[10px] text-text-muted">
                    Laxmikant Karwa — Frontend Architect
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-text-muted group-hover:text-accent-lime transition-colors">
                <span className="font-label-mono text-label-mono text-[9px] uppercase hidden xs:inline">
                  CONNECT
                </span>
                <span className="material-symbols-outlined text-[16px]">
                  north_east
                </span>
              </div>
            </a>
            {/* Technical Dossier Download */}
            <a className="flex items-center justify-between p-3.5 rounded-xl bg-surface-elevated text-text-primary transition-all active:scale-[0.99] group" href={contact.resume} rel="noopener noreferrer" target="_blank">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent-lime-muted flex items-center justify-center text-accent-lime">
                  <span className="material-symbols-outlined text-[20px]">
                    description
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-[14px] text-text-primary font-medium tracking-tight">
                    Technical Dossier
                  </span>
                  <span className="font-label-mono text-label-mono text-[10px] text-accent-lime">
                    CURRICULUM VITAE &amp; ARCHITECTURE SPECS [PDF]
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-accent-lime">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
              </div>
            </a>
          </div>
        </section>
        {/* Decorative Separator */}
        <div className="w-full h-px bg-surface-variant">
        </div>
        {/* Section 03: Telemetry & Protocol Specifications */}
        <section className="px-margin py-space-lg flex flex-col gap-space-md md:px-margin-tablet md:py-space-xl lg:px-margin-desktop">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-label-mono text-[11px] text-accent-lime uppercase tracking-widest">
                {"03 //"}
              </span>
              <h2 className="font-label-mono text-label-mono text-[11px] text-text-primary uppercase tracking-widest">
                TELEMETRY &amp; METRICS
              </h2>
            </div>
            <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase">
              VERIFIED
            </span>
          </div>
          {/* Data Tiles Grid */}
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-gutter">
            {/* Geographic Base & Remote Coordinates */}
            <div className="p-3.5 rounded-xl bg-surface-subtle flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-wider">
                  GEOGRAPHIC BASE
                </span>
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime">
                  UTC+5:30
                </span>
              </div>
              <span className="font-headline-sm text-[15px] text-text-primary font-medium">
                {contact.location} — Global Distributed Operations
              </span>
              <span className="font-body-sm text-[12px] text-text-muted">
                Comfortable operating across APAC, EMEA, and US EST overlap windows.
              </span>
            </div>
            {/* Response SLA */}
            <div className="p-3.5 rounded-xl bg-surface-subtle flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-wider">
                  RESPONSE SLA
                </span>
                <span className="font-label-mono text-label-mono text-[9px] text-accent-lime">
                  P1 PRIORITY
                </span>
              </div>
              <span className="font-headline-sm text-[15px] text-text-primary font-medium">
                &lt; 24 Hours on business days
              </span>
              <span className="font-body-sm text-[12px] text-text-muted">
                Direct architecture triage by Laxmikant Karwa. No account reps or delegation queues.
              </span>
            </div>
            {/* Security / PGP Fingerprint Card */}
            <div className="p-3.5 rounded-xl bg-surface-subtle flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label-mono text-label-mono text-[9px] text-text-muted uppercase tracking-wider">
                  WHATSAPP DIRECT
                </span>
                <CopyButton className="flex items-center gap-1 font-label-mono text-label-mono text-[9px] text-accent-lime hover:underline uppercase" copiedLabel={<><span className="material-symbols-outlined text-[12px]">content_copy</span><span id="copy-whatsapp-label">NUMBER COPIED</span></>} duration={2000} text={contact.phone}>
                  <span className="material-symbols-outlined text-[12px]">
                    content_copy
                  </span>
                  <span id="copy-whatsapp-label">
                    COPY NUMBER
                  </span>
                </CopyButton>
              </div>
              <a className="block bg-surface-container-lowest p-2.5 rounded font-label-mono text-label-mono text-[11px] text-text-primary tracking-widest break-all select-all" href={contact.whatsapp} rel="noopener noreferrer" target="_blank">
                {contact.phone}
              </a>
            </div>
          </div>
        </section>
        {/* Decorative Separator */}
        <div className="w-full h-px bg-surface-variant">
        </div>
        {/* Section 04: Editorial Closing & Footer */}
        <footer className="px-margin pt-space-xl pb-space-lg flex flex-col gap-space-lg relative md:px-margin-tablet lg:px-margin-desktop">
          {/* Distinctive Closing Monologue */}
          <div className="flex flex-col gap-2">
            <div className="w-6 h-0.5 bg-accent-lime mb-1">
            </div>
            <p className="font-headline-sm text-[18px] text-text-primary font-medium tracking-tight md:text-headline-sm">
              {" "}“Designed with curiosity. Built with intention.”{" "}
            </p>
            <p className="font-body-sm text-body-sm text-text-muted">
              {" "}Bridging the divide between tactile creative expression and uncompromised software engineering.{" "}
            </p>
          </div>
          {/* Back to Top Button & System Summary */}
          <div className="flex items-center justify-between pt-space-xs">
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm text-[13px] tracking-wider uppercase font-semibold text-text-primary">
                {" "}KARWA® STUDIOS{" "}
              </span>
              <span className="font-label-mono text-label-mono text-[9px] text-text-muted tracking-widest uppercase">
                {" "}{"EST. 2025 // PUNE • REMOTE"}{" "}
              </span>
            </div>
            <ScrollTopButton className="flex items-center gap-1.5 px-3 py-2 rounded bg-surface-elevated text-text-primary hover:text-accent-lime transition-all active:scale-95">
              <span className="font-label-mono text-label-mono text-[9px] uppercase tracking-wider">
                TOP
              </span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_upward
              </span>
            </ScrollTopButton>
          </div>
          {/* Final Legal Bar */}
          <div className="pt-2 text-center xs:text-left">
            {" "}
            <span className="font-label-mono text-label-mono text-[9px] text-text-muted tracking-wider uppercase">
              {" "}© 2025 KARWA STUDIOS. ALL RIGHTS RESERVED.{" "}
            </span>
            {" "}
          </div>
        </footer>
      </div>
    </SiteFrame>
  );
}
