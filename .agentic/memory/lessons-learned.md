# Lessons Learned

> Accumulated gotchas, debugging insights, and workflow notes across sessions.
> Add entries via `atool memory add lessons-learned --title "..." --body "..."`.

## FIX-001: Interactive Milestone Switcher for Development Journey

- **Date:** 2026-12-15
- **Tags:** bugfix, ui

Replaced linear vertical timeline with an accessible tablist/tabpanel Interactive Milestone Switcher defaulting to the Present phase, using existing CSS variables only and preserving verified milestone copy.

## FIX-002: Scoped About CSS tokens and single H1 invariant

- **Date:** 2026-12-16
- **Tags:** FIX-002, css-variables, a11y

Define section-specific warm-amber palette tokens inside src/styles/variables.css for both dark and light themes so global.css and responsive.css remain free of hardcoded hex/rgb values, and render the About heading as h2 to preserve the single H1 per page invariant.

## FIX-004: Keep Projects cards filter-free and compact

- **Date:** 2026-12-17
- **Tags:** bugfix, projects, ui

Root cause: category filtering and an extra preview frame pushed project CTAs below the fold and added redundant UI for a fixed three-project showcase. Fix pattern: render projects directly, keep a 16:10 object-top media area with a 300ms zoom, compact metadata and tech pills, and bottom-anchored dual CTAs. Prevention: keep showcase filtering only when the data set needs category navigation, and cover direct rendering, media geometry, safe CTA fallbacks, and absence of obsolete filter UI in regression tests.

## FIX-005: Preserve approved Skills category contract

- **Date:** 2026-12-17
- **Tags:** bugfix, skills, ui

Root cause: Skills.jsx replaced the P2-S2 approved six-category card contract with two marquee rows, causing category headings and named technology lists to disappear. Fix pattern: render SKILL_CATEGORIES into semantic article cards with H3 headings, decorative category icons, named technology lists, and empty-item guards; retain 1/2/3-column responsive CSS using centralized variables. Prevention: keep section implementations tied to the approved data module and P2-S2 contract, and retain focused category/heading/list regression tests.

## FIX-007: Replace static skill cards by duplicate marquee groups

- **Date:** 2026-12-17
- **Tags:** bugfix

Root cause: FIX-005's static category contract remained in Skills.jsx and tests even though the requested presentation changed to a two-row marquee. Fix pattern: preserve the underlying SKILL_CATEGORIES inventory, render compact duplicated opposite-direction logo groups, scope CSS animations and reduced-motion fallbacks, and update regression tests for duplicate accessibility and section labels. Prevention: when replacing a UI presentation, update the component, scoped CSS, regression tests, and verification evidence together.

## FIX-006: Prevent stylesheet palette literals

- **Date:** 2026-12-17
- **Tags:** bugfix, css, tokens, regression

A planned CSS-centralization fix is better protected by a read-only regression test in the owning section suite. Scan global.css and responsive.css for hex and rgb/rgba literals so future maintenance cannot bypass semantic theme tokens; keep literal palette values in variables.css.

## FIX-008: Theme-aware marquee surface regression

- **Date:** 2026-12-17
- **Tags:** bugfix, skills, ui, marquee

Root cause: the Skills marquee used fixed mask stops and indirectly mixed card surfaces, while duplicate icon mappings needed stronger regression coverage. Fix pattern: apply the exact alpha mask directly to the marquee viewport, use centralized bg/border/text tokens for Light/Dark cards, preserve amber accents, and assert distinct SVG markup for paired skills. Prevention: keep UI fixes scoped with CSS source assertions and focused browser/theme checks.

## FIX-009: Reject placeholder Supabase env vars and configure build-time keys on deploy

- **Date:** 2026-12-19
- **Tags:** bugfix

Root cause: Deployed site lacked VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY at Vite build time because .env is gitignored, and local .env still held .env.example placeholders while server-side Resend keys were present locally. Fix pattern: Export isValidSupabaseConfig(url, anonKey) in client/src/lib/supabase.js to reject empty, whitespace-only, and .env.example placeholder strings; keep RESEND_API_KEY/RESEND_FROM_EMAIL/CONTACT_NOTIFY_EMAIL exclusively in Supabase Edge Function Secrets (never root .env); update stale Brevo JSDoc to Resend (ADR-010); add unit tests in client/src/test/supabase.test.js. Prevention: Always set VITE_* public keys in the hosting provider build env vars and redeploy, and verify Supabase Edge Function Secrets via Dashboard/CLI.

## FIX-010: Keep JS preloader display timer and CSS trace animation in sync

- **Date:** 2026-12-20
- **Tags:** bugfix

PRELOADER_DISPLAY_MS (client/src/components/Preloader.jsx) and .preloader-hexagon-trace animation duration (client/src/styles/global.css) were both hardcoded to 1s. Updated display duration to 2500ms with a 1.25s infinite trace loop (2 clean loops) while keeping PRELOADER_FADE_MS at 300ms (var(--duration-card)). Always update JS timer, CSS animation, and Preloader.test.jsx assertions together when tuning preloader timing.
