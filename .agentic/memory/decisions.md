# Architectural Decision Records (ADRs)

> Git-tracked project memory for durable architectural decisions.
> Add entries via `atool memory add decisions --title "..." --body "..."`.

## ADR-001: Portfolio 2.0 Static Architecture and Launch Scope

- **Date:** 2026-12-14

Single-page anchor-scrolling React+Vite static frontend deployed to Vercel/Netlify (root-relative). Contact section ships mailto + verified social links at launch (no third-party form yet). Featured projects TodoFlow (Full-Stack) and Kapeniulit (Frontend) render optional links/screenshots conditionally from local src/data/ modules so no personal/project details are invented.

## ADR-002: Design System: Minimalist Modular CSS & Light/Dark Tokens

- **Date:** 2026-12-14

Approved design-system.md (v1) and tokens.json: Linear/Vercel/GitHub minimalist aesthetic using modular vanilla CSS3 (variables.css, global.css, responsive.css) + Lucide React, indigo accent (#6366F1/#4F46E5), WCAG AA contrast, and flash-free [data-theme] initialization.

## ADR-003: Web-Dev Native UI/UX Redesign

- **Date:** 2026-12-14
- **Tags:** design, ui-ux

Upgraded design system to Linear/Vercel/Raycast web-dev native direction: glassmorphism scroll-spy Navbar with CTA, Hero dot-grid + pulsing availability pill, asymmetric 7/5 Bento About grid, Core Stack vs Tooling/Design matrix, Projects filter counts + dual CTAs, numbered 01-04 Journey spine, and actionable Contact card with Copy Email feedback.

## ADR-004: Black and Yellow Diagonal Split-Screen Redesign

- **Date:** 2026-12-14
- **Tags:** design, ui-ux

Approved design-system.md (v4) and tokens.json: Deep Matte Black (#0A0A0A), Charcoal (#141414/#262626), Vibrant Yellow (#FACC15/#EAB308) with Light/Dark theme support, diagonal split-screen Hero (#hero), RC monogram Navbar, SVG brand logo Tech Stack cards (#skills), and Trusted Partners & Collaborations (#partners) Coming Soon section.

## ADR-005: Editorial Bento-Grid & Minimalist Brutalist Redesign

- **Date:** 2026-12-14
- **Tags:** design, ui-ux

Approved design-system.md (v6) and tokens.json: keithponcardas.site-inspired editorial bento-grid architecture on #0A0A0A matte black & #FACC15 yellow palette with #111111/#222222 bento containers, 12-col Hero Bento (Bio 8-col, Portrait 4-col with corner crosshairs & General Trias, PH badge, Core Stack strip 12-col), uniform 48px Tech Stack chips with 14 authentic SVG brand logos + Lucide conceptual icons, editorial case-study Project cards, and 4-col Partners bento.

## ADR-006: Black & Gold/Yellow Editorial Hero & Navbar

- **Date:** 2026-12-15

Updated Hero & Navbar in design-system.md (v8, hash 12423989) with RC monogram + vertical divider, Lucide nav icons, Download CV pill, pulsing availability pill, glowing Roswell Cruz with blinking cursor, 3-column mini stats bar, and right-side /roswell-portrait.png stage with golden backlight and fallback frame.

## ADR-007: Spacing Polish, Navbar Grouping & Portrait Fallback Cleanup

- **Date:** 2026-12-15

Tightened Hero (2rem/3rem mobile, 2.5rem/3.5rem desktop, 360px/420px portrait stage, mt-8 pt-6 stats bar) and global section spacing (3rem/4rem, scroll-margin-top 5rem), moved Contact into center Navbar links with Mail icon, and cleaned up /roswell-portrait.png object-cover fill and RC monogram fallback.

## ADR-008: Contact Section 2-Column Top + 3-Card Bottom Grid

- **Date:** 2026-12-15

Updated Contact Section (#contact) in design-system.md (v10) reusing existing variables.css palette/tokens: asymmetric 2-column top row (Get in Touch intro, 3 trust bullets, GitHub/LinkedIn/Email icon buttons + contact form card with flat .btn-primary submit) and bottom 3-column quick contact cards (Email Me, Schedule a Call, Location).

## ADR-009: Supabase BaaS + Brevo Email for Full-Stack Contact Form

- **Date:** 2026-12-16

Enabled database workflow (PostgreSQL via Supabase) with public.contact_messages table, write-only anon RLS, and Supabase Edge Function calling Brevo transactional email API to notify personal email.

## ADR-010: Switch Contact Notification Email Provider from Brevo to Resend

- **Date:** 2026-12-16

Switched submit-contact Edge Function email delivery from Brevo to Resend (POST https://api.resend.com/emails) using RESEND_API_KEY, RESEND_FROM_EMAIL, and CONTACT_NOTIFY_EMAIL because Brevo Authorized IPs blocked Supabase Edge Function dynamic cloud IPs; styled HTML notification in Obsidian & Amber portfolio theme.

## ADR-007: Client and Server Directory Separation

- **Date:** 2026-12-16
- **Tags:** FIX-003, architecture, client-server

Separate Vite + React frontend into client/ (with envDir '..' reading unified root .env and outputting to client/dist) and Supabase assets into server/supabase/ (with server/package.json --workdir scripts), keeping root package.json delegation and .agentic/docs/specs at repository root.
