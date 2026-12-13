# Laxmikant Karwa Portfolio

A systems-focused full-stack engineering portfolio with a frontend architecture specialization. The site presents frontend platforms, backend systems, API contracts, cloud delivery, performance work, and technical leadership through scroll-driven interactions.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4 (design tokens ported from Google Stitch)
- Lenis for smooth scrolling
- Space Grotesk, Inter, JetBrains Mono, Syne, and Plus Jakarta Sans via `next/font`
- Material Symbols icons

## Design Source

The UI is a faithful port of the Google Stitch project **Karwa Studios Engineering Portfolio**. Stitch screens are mobile-first (390px);
every page keeps the exact Stitch markup and classes for mobile and adds `md:`/`lg:` layouts for tablet and desktop.

- Row 2 screens (Space Grotesk / Inter / JetBrains Mono) power Home, About, Work, Deep Case Study, Playground, and Contact.
- Row 1 screens (Syne / Plus Jakarta Sans) power Capabilities and the Enterprise case study, scoped with `.theme-v1`.
- The Home screen uses Stitch's orange "Oxide" override, scoped with `.theme-oxide`.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
npm run dev     # Start the development server
npm run lint    # Run ESLint
npm run build   # Create a production build
npm run start   # Start the production server
```

## Routes

- `/` - Home: hero, philosophy, selected systems, capabilities matrix, track record, and collaboration.
- `/about` - About & philosophy: profile, operating principles, trajectory, and research radar.
- `/work` - Selected work index with category filters.
- `/work/enterprise-digital-experiences` - Enterprise case study (multi-locale platform, HOCs, performance, CI/CD).
- `/work/dealer-marketing-asset-generator` - Deep case study of the agentic dealer marketing prototype.
- `/playground` - Lab experiments: local LLMs, shaders, kinetic type, and spring physics.
- `/contact` - Inquiry form (opens a pre-filled email), direct channels, and availability.
- `/capabilities` - Capabilities and stack spec sheet.
- `/frontend` - Frontend architecture deep dive.
- `/backend` - Backend systems deep dive.
- `/documents/laxmikant-karwa.pdf` - Resume PDF, opened by Resume/CV actions in a new tab.

## Project Structure

```text
app/
  layout.tsx            # Root metadata, fonts, smooth scroll
  globals.css           # Tailwind entry, Stitch design tokens, theme scopes, Material Symbols
  page.tsx              # Home route
  about/ work/ playground/ contact/ capabilities/ frontend/ backend/   # Route entry points

components/
  site/
    chrome.tsx          # SiteFrame: Stitch header, desktop nav, mobile bottom tab bar
    site-data.ts        # Real contact links, navigation, case-study routes
    copy-button.tsx     # Clipboard button with Stitch feedback states
  pages/                # One component per Stitch screen (+ small client islands)
  stack-pages.tsx       # Frontend/backend deep-dive pages
  portfolio-data.ts     # Shared portfolio content
  smooth-scroll.tsx     # Lenis smooth-scroll controller

public/
  documents/            # Resume PDF
  stitch/               # Downloaded Stitch design assets
```

## Interaction Details

- The Home page has a fixed looping Earth video backdrop (`components/site/video-backdrop.tsx`, enabled via `SiteFrame backdropVideo`); reduced-motion users see its poster frame.
- Lenis smooth scrolling on every page, including in-page anchors and cross-page `#hash` links (header-offset aware).
- Pages glide in on load/navigation; content below the fold reveals with a staggered fade, lift, and blur
  (`components/site/motion-layer.tsx`), and a scroll-progress bar runs along the header.
- Accordions, filtered cards, and the contact success banner animate in; card images zoom and CTA arrows nudge on hover.
- All motion is disabled when the OS "reduce motion" setting is on.
- Fixed Stitch header with live availability badge; below `768px` navigation moves to the bottom tab bar.
- Home hero wireframe cycles through poses; email rows copy to the clipboard.
- About principles open as an accordion; Work and Playground filter by category.
- Playground kinetic type cells re-weight on tap; capability cards and case-study architecture nodes are interactive.
- The contact form validates required fields and opens a pre-filled email to `lkkarwa95@gmail.com`.
- Resume links open the PDF in a new tab; GitHub, LinkedIn, and WhatsApp open externally.

## Contact

- WhatsApp: [wa.me/919665511207](https://wa.me/919665511207)
- LinkedIn: [linkedin.com/in/laxmikant-karwa-406606157](https://www.linkedin.com/in/laxmikant-karwa-406606157/)
- Email: `lkkarwa95@gmail.com`
- Location: Pune, Maharashtra, India
