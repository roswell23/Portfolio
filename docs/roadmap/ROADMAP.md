<!-- Generated from docs/roadmap/roadmap.yaml by 'atool roadmap render'. Do not hand-edit statuses. -->

# Development Roadmap

- **Roadmap Status:** `approved` (v2)
- **Progress:** 22/24 specifications implemented (92%)

| Status | Count |
|---|---:|
| IMPLEMENTED | 22 |
| IN PROGRESS | 2 |
| PLANNED | 0 |
| BLOCKED | 0 |
| SUPERSEDED | 0 |

## Overview

```text
PHASE-1 — Core Foundation, Theme System & Layout Shell  [STATUS: IMPLEMENTED]
    [IMPLEMENTED] P1-S1 — Vite + React Scaffold & Design Token Stylesheets
    [IMPLEMENTED] P1-S2 — Flash-Free Light/Dark Theme System & Toggle
    [IMPLEMENTED] P1-S3 — Responsive Navbar, Mobile Menu, SectionTitle & Footer

PHASE-2 — Portfolio Content Sections & Client-Side Data Modules  [STATUS: IMPLEMENTED]
    [IMPLEMENTED] P2-S1 — Hero & About Sections + Owner Data Module
    [IMPLEMENTED] P2-S2 — Tech Stack (Skills) Section & Data Module
    [IMPLEMENTED] P2-S3 — Projects Showcase, Client-Side Filtering & ProjectCard
    [IMPLEMENTED] P2-S4 — Development Journey & Contact Sections

PHASE-3 — SEO, Accessibility & Static Production Build  [STATUS: IMPLEMENTED]
    [IMPLEMENTED] P3-S1 — SEO Metadata, Accessibility Polish & Static Production Build

FEATURES — Post-MVP Features & Enhancements  [STATUS: IMPLEMENTED]
    [IMPLEMENTED] FEAT-001 — Web-Dev Native UI/UX Redesign (ADR-003)
    [IMPLEMENTED] FEAT-002 — Black & Yellow Diagonal Split-Screen Redesign (ADR-004)
    [IMPLEMENTED] FEAT-003 — Editorial Bento-Grid Redesign (ADR-005)
    [IMPLEMENTED] FEAT-004 — Hero & Navbar Editorial Redesign (ADR-006 / ADR-007)
    [IMPLEMENTED] FEAT-005 — Working Contact Form with Supabase & Resend Email Notification
    [IMPLEMENTED] FEAT-006 — Favicon RC Hexagon Preloader

FIXES — Bug Fixes & Maintenance  [STATUS: IN PROGRESS]
    [IMPLEMENTED] FIX-001 — Refactor Development Journey Section UI/UX
    [IMPLEMENTED] FIX-002 — Rebuild About Section with Client-Focused Terminal, Services, PERN & Process
    [IN PROGRESS] FIX-003 — Restructure project into client and server directories
    [IN PROGRESS] FIX-004 — Refactor Projects section and card layout
    [IMPLEMENTED] FIX-005 — Restore approved Skills category rendering
    [IMPLEMENTED] FIX-006 — Centralize Skills CSS colors
    [IMPLEMENTED] FIX-007 — Replace Skills static category grid with two-row logo marquees
    [IMPLEMENTED] FIX-008 — Fix skills marquee visual defects
    [IMPLEMENTED] FIX-009 — Fix unconfigured Supabase contact service error
    [IMPLEMENTED] FIX-010 — Slow down RC hexagon preloader duration

```

## Phase Details

### PHASE-1 — Core Foundation, Theme System & Layout Shell (`IMPLEMENTED`)
**Milestone:** Vite + React static scaffold, flash-free Light/Dark theme system, and responsive navigation shell ready

#### `[IMPLEMENTED]` P1-S1: Vite + React Scaffold & Design Token Stylesheets
- **Objective:** Initialize the static React + Vite frontend application and centralize all Light/Dark CSS custom properties and responsive base styles.
- **Depends on:** None
- **Completed at:** `2026-12-14T11:14:14Z`
- **Acceptance Criteria:**
  - [x] npm install and Vite dev/build commands run cleanly without backend dependencies
  - [x] All color, typography, spacing, radius, and shadow tokens in src/styles/variables.css match docs/design/tokens.json for both [data-theme="dark"] and [data-theme="light"]
  - [x] No Express, Node backend, database, or server-side API dependencies exist in package.json

#### `[IMPLEMENTED]` P1-S2: Flash-Free Light/Dark Theme System & Toggle
- **Objective:** Implement persistent Light/Dark theme switching with first-visit system preference detection, zero FOUC on initial load, and reduced-motion support.
- **Depends on:** P1-S1
- **Completed at:** `2026-12-14T11:22:52Z`
- **Acceptance Criteria:**
  - [x] First visit with no localStorage value applies system prefers-color-scheme before first paint without flashing
  - [x] Toggling theme updates documentElement.dataset.theme and localStorage immediately without page reload
  - [x] ThemeToggle exposes accessible aria-label/aria-pressed attributes and meets 44x44px touch target sizing
  - [x] Unit tests verify theme initialization, persistence, and toggle behavior

#### `[IMPLEMENTED]` P1-S3: Responsive Navbar, Mobile Menu, SectionTitle & Footer
- **Objective:** Build the single-page anchor navigation shell, mobile drawer, reusable SectionTitle primitive, and semantic Footer.
- **Depends on:** P1-S2
- **Completed at:** `2026-12-14T11:38:49Z`
- **Acceptance Criteria:**
  - [x] Desktop navigation renders horizontal anchor links and ThemeToggle; mobile (<768px) collapses into a keyboard-accessible menu drawer that closes on Escape or link selection
  - [x] Skip-to-content link is keyboard-focusable and jumps to <main>
  - [x] No horizontal overflow occurs across 375px, 768px, and 1280px viewports

### PHASE-2 — Portfolio Content Sections & Client-Side Data Modules (`IMPLEMENTED`)
**Milestone:** All six portfolio sections implemented with verified data modules and client-side project filtering

#### `[IMPLEMENTED]` P2-S1: Hero & About Sections + Owner Data Module
- **Objective:** Implement the Hero introduction and About section backed by owner-verified static data modules with conditional rendering for unverified links.
- **Depends on:** P1-S3
- **Completed at:** `2026-12-14T11:54:44Z`
- **Acceptance Criteria:**
  - [x] Hero renders a single <h1>, suggested headline, primary CTA anchors (#projects,
  - [x] About section renders structured background and learning objective blocks without fabricated employment history or placeholder personal claims
  - [x] Both sections render cleanly in Light and Dark themes

#### `[IMPLEMENTED]` P2-S2: Tech Stack (Skills) Section & Data Module
- **Objective:** Implement the Skills section displaying all six confirmed technology categories in a responsive grid.
- **Depends on:** P1-S3
- **Completed at:** `2026-12-14T12:12:05Z`
- **Acceptance Criteria:**
  - [x] All 6 confirmed categories and their exact approved technologies from project-context.md are rendered
  - [x] Grid adapts cleanly from 1 column (mobile) to 2 columns (tablet) and 3 columns (laptop/desktop)

#### `[IMPLEMENTED]` P2-S3: Projects Showcase, Client-Side Filtering & ProjectCard
- **Objective:** Implement the Projects section with client-side category filtering and ProjectCard components rendering verified project details and conditional media/links.
- **Depends on:** P1-S3
- **Completed at:** `2026-12-14T12:23:37Z`
- **Acceptance Criteria:**
  - [x] Selecting All Projects, Frontend, Full-Stack, or Backend filters displayed cards purely on the client side with zero page reload
  - [x] Selecting a category with 0 matching projects renders a clear empty-state message instead of broken UI
  - [x] Optional screenshot (loading="lazy"), GitHub URL, and Live Deployment URL are omitted cleanly when null/empty (never fabricated)
  - [x] Component tests verify filtering behavior and conditional field rendering

#### `[IMPLEMENTED]` P2-S4: Development Journey & Contact Sections
- **Objective:** Implement the Development Journey timeline and launch Contact section (mailto + verified social links).
- **Depends on:** P2-S1
- **Completed at:** `2026-12-14T12:33:54Z`
- **Acceptance Criteria:**
  - [x] Journey renders verified learning milestones and goals without inventing employment history
  - [x] Contact renders mailto and social links conditionally from src/data/socialLinks.js with accessible link labels and external rel="noopener noreferrer"
  - [x] Both sections support Light and Dark themes and responsive mobile-first layouts

### PHASE-3 — SEO, Accessibility & Static Production Build (`IMPLEMENTED`)
**Milestone:** Portfolio verified for WCAG AA accessibility, SEO metadata, Core Web Vitals hygiene, and static deployment readiness

#### `[IMPLEMENTED]` P3-S1: SEO Metadata, Accessibility Polish & Static Production Build
- **Objective:** Finalize HTML metadata, verify semantic landmark/keyboard/contrast accessibility across both themes, and validate the root-relative static production build.
- **Depends on:** P2-S1, P2-S2, P2-S3, P2-S4
- **Completed at:** `2026-12-14T12:41:57Z`
- **Acceptance Criteria:**
  - [x] Automated test suite and production Vite build (npm run build) pass with zero errors
  - [x] Single <h1> and sequential heading hierarchy verified across all sections
  - [x] Production dist/ output contains strictly static assets with root-relative paths suitable for Vercel/Netlify

### FEATURES — Post-MVP Features & Enhancements (`IMPLEMENTED`)
**Milestone:** Incremental context-anchored product features.

#### `[IMPLEMENTED]` `[FEATURE]` FEAT-001: Web-Dev Native UI/UX Redesign (ADR-003)
- **Objective:** Upgrade all portfolio sections and design tokens to the approved Linear/Vercel/Raycast web-dev native UI/UX system.
- **Depends on:** None
- **Completed at:** `2026-12-14T13:15:54Z`

#### `[IMPLEMENTED]` `[FEATURE]` FEAT-002: Black & Yellow Diagonal Split-Screen Redesign (ADR-004)
- **Objective:** Implement the approved ADR-004 Black (#0A0A0A) & Yellow (#FACC15) design system with diagonal split-screen Hero, RC monogram Navbar, custom SVG logo Tech Stack cards, and Trusted Partners & Collaborations section.
- **Depends on:** None
- **Completed at:** `2026-12-14T17:41:23Z`

#### `[IMPLEMENTED]` `[FEATURE]` FEAT-003: Editorial Bento-Grid Redesign (ADR-005)
- **Objective:** Implement ADR-005 editorial bento-grid layout architecture on Black (#0A0A0A) & Yellow (#FACC15) palette with 12-col Hero Bento, 14 authentic SVG tech logos + uniform 48px skill chips, editorial Project cards, and Partners bento.
- **Depends on:** None
- **Completed at:** `2026-12-14T18:08:50Z`

#### `[IMPLEMENTED]` `[FEATURE]` FEAT-004: Hero & Navbar Editorial Redesign (ADR-006 / ADR-007)
- **Objective:** Hero & Navbar Editorial Redesign (ADR-006 / ADR-007)
- **Depends on:** FEAT-003
- **Completed at:** `2026-12-15T04:49:21Z`

#### `[IMPLEMENTED]` `[FEATURE]` FEAT-005: Working Contact Form with Supabase & Resend Email Notification
- **Objective:** Persist contact form inquiries in Supabase PostgreSQL and send instant email notifications via a Supabase Edge Function calling the Resend API.
- **Depends on:** None
- **Completed at:** `2026-12-16T12:18:03Z`

#### `[IMPLEMENTED]` `[FEATURE]` FEAT-006: Favicon RC Hexagon Preloader
- **Objective:** Add a fast, accessible initial page preloader featuring an animated version of the RC hexagon favicon mark.
- **Depends on:** None
- **Completed at:** `2026-12-19T11:58:43Z`

### FIXES — Bug Fixes & Maintenance (`IN PROGRESS`)
**Milestone:** Verified bug fixes and regression safeguards.

#### `[IMPLEMENTED]` `[FIX]` FIX-001: Refactor Development Journey Section UI/UX
- **Objective:** Replace generic student vertical timeline with client-focused Interactive Milestone Switcher or 2-column Bento layout reusing existing design tokens
- **Depends on:** None
- **Completed at:** `2026-12-15T12:18:00Z`

#### `[IMPLEMENTED]` `[FIX]` FIX-002: Rebuild About Section with Client-Focused Terminal, Services, PERN & Process
- **Objective:** Replace 4-card About Bento grid with client-focused terminal/availability hero row, 3 service cards, 4 PERN tiles, 4-step process timeline, and #contact CTA
- **Depends on:** None
- **Completed at:** `2026-12-16T09:36:54Z`

#### `[IN PROGRESS]` `[FIX]` FIX-003: Restructure project into client and server directories
- **Objective:** Vague client/server file structure request -> clarify and plan separation of Vite React frontend and Supabase/server backend without breaking build, tests, or CLI tooling
- **Depends on:** None

#### `[IN PROGRESS]` `[FIX]` FIX-004: Refactor Projects section and card layout
- **Objective:** Remove category filter bar and unused state, tighten header spacing, and redesign ProjectCard with 16:10 media zoom, compact eyebrow/badges, 2-line description, and bottom-aligned Live Demo / Source Code CTAs.
- **Depends on:** None

#### `[IMPLEMENTED]` `[FIX]` FIX-005: Restore approved Skills category rendering
- **Objective:** Restore all six approved Skills categories, exact headings, semantic lists, and empty-category fallback
- **Depends on:** None
- **Completed at:** `2026-12-17T13:29:05Z`

#### `[IMPLEMENTED]` `[FIX]` FIX-006: Centralize Skills CSS colors
- **Objective:** Remove hardcoded hex and rgb values from global.css and use centralized variables.css design tokens
- **Depends on:** None
- **Completed at:** `2026-12-17T14:24:28Z`

#### `[IMPLEMENTED]` `[FIX]` FIX-007: Replace Skills static category grid with two-row logo marquees
- **Objective:** Replace the static Skills category cards with a seamless two-row left/right logo marquee while preserving all 20 technologies and section copy
- **Depends on:** None
- **Completed at:** `2026-12-17T14:07:00Z`

#### `[IMPLEMENTED]` `[FIX]` FIX-008: Fix skills marquee visual defects
- **Objective:** Remove marquee edge artifacts and ensure theme-aware skill cards and distinct duplicate icons
- **Depends on:** None
- **Completed at:** `2026-12-17T15:10:08Z`

#### `[IMPLEMENTED]` `[FIX]` FIX-009: Fix unconfigured Supabase contact service error
- **Objective:** Contact form shows 'Contact service is not configured yet' -> VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY missing at Vite build/runtime (or left as placeholders in root .env)
- **Depends on:** None
- **Completed at:** `2026-12-19T10:50:25Z`

#### `[IMPLEMENTED]` `[FIX]` FIX-010: Slow down RC hexagon preloader duration
- **Objective:** Preloader plays too fast (1000ms display + 1s trace animation) -> adjust PRELOADER_DISPLAY_MS and preloader-trace CSS animation duration
- **Depends on:** None
- **Completed at:** `2026-12-20T08:39:56Z`
