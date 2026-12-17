---
artifact: design-system
status: approved
version: 11
updated_at: '2026-12-16T10:55:18Z'
upstream_hashes:
  project_context: 4a8c4c82d7e206dcff91cecb0edc560a92aadffe7b326fd833a95c008fc02ab3
---

# UI/UX Design System

## 1. Visual Direction & Preferred Design Skill
- **Aesthetic Direction:** **Editorial Bento-Grid & Minimalist Brutalist** architecture inspired by `keithponcardas.site`, translated into a high-contrast **Black (`#0A0A0A`) & Yellow (`#FACC15`)** color system. Structured by visible `1px solid #222222` architectural grid dividers, rounded bento containers (`16px` radius on `#111111` surface), oversized tight-tracking display typography, bracketed monospace eyebrows (`[ 01 // ABOUT ]`), crisp `lucide-react` icons, and authentic monochrome-to-yellow inline SVG brand logos. Preserves Light/Dark theme toggleability.
- **Preferred Design Skill:** Built-in `/agentic-design` (`workflow.design.preferred_skill` is unset in `.agentic/config.yaml`).
- **UI Framework / Component Library:** Custom modular CSS3 (`src/styles/variables.css`, `src/styles/global.css`, `src/styles/responsive.css`) driven by centralized CSS Custom Properties (`[data-theme="dark"]` and `[data-theme="light"]`), paired with `lucide-react` for all UI, navigation, social, and conceptual skill icons.

## 2. Custom References Index
- Structural reference: `keithponcardas.site` editorial bento-grid & minimalist brutalist layout architecture adapted to Roswell Cruz's Black & Yellow theme.

## 3. Color Palette & Semantic Tokens

Machine-readable tokens are stored in [tokens.json](tokens.json) and mapped directly to CSS custom properties in `src/styles/variables.css`.

### Dark Theme (`[data-theme="dark"]` — Signature Editorial Bento Palette)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#0A0A0A` | Deep Matte Black main page canvas |
| `--bg-secondary` | `#111111` | Rounded bento container surface (`border-radius: 16px`) |
| `--bg-elevated` | `#111111` | Bento tiles, editorial project cards, mobile drawer |
| `--bg-subtle` | `#0D0D0D` | Uniform `48px` skill chip surface (`border: 1px solid #1F1F1F`) |
| `--glass-bg` | `rgba(10, 10, 10, 0.84)` | Sticky hairline navbar (`backdrop-filter: blur(12px)`) |
| `--text-primary` | `#FAFAFA` | Oversized display headings and primary body copy |
| `--text-secondary` | `#A3A3A3` | Descriptions, subtitles, secondary labels |
| `--text-muted` | `#737373` | Metadata, timestamps, disabled labels |
| `--border-subtle` | `#222222` | Visible `1px` architectural grid dividers & bento borders |
| `--border-chip` | `#1F1F1F` | Uniform `48px` skill chip border |
| `--border-strong` | `#333333` | Elevated hover dividers |
| `--accent-primary` | `#FACC15` | Vibrant Yellow-400 focal triggers, active dots, CTA fills, hover borders |
| `--accent-text` | `#FACC15` | Bracketed monospace eyebrows (`[ 01 // ABOUT ]`) and highlights |
| `--accent-hover` | `#EAB308` | Yellow-500 hover state for primary CTAs |
| `--accent-muted` | `rgba(250, 204, 21, 0.12)` | Yellow-tinted `COMING SOON` pills & badge fills |
| `--accent-contrast` | `#0A0A0A` | High-contrast Deep Matte Black text on `#FACC15` buttons |
| `--spotlight-color` | `rgba(250, 204, 21, 0.08)` | Subtle radial highlight on interactive bento tiles |

### Light Theme (`[data-theme="light"]`)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#FAFAFA` | Crisp off-white main page canvas |
| `--bg-secondary` | `#F4F4F5` | Secondary bento surface |
| `--bg-elevated` | `#FFFFFF` | Elevated bento tiles and cards |
| `--bg-subtle` | `#F4F4F5` | Uniform `48px` skill chip surface |
| `--glass-bg` | `rgba(250, 250, 250, 0.88)` | Sticky hairline navbar (`backdrop-filter: blur(12px)`) |
| `--text-primary` | `#0A0A0A` | Display headings and primary body copy |
| `--text-secondary` | `#52525B` | Descriptions, subtitles, secondary labels |
| `--text-muted` | `#71717A` | Metadata, timestamps, disabled labels |
| `--border-subtle` | `#E4E4E7` | `1px` architectural grid dividers & bento borders |
| `--border-chip` | `#E4E4E7` | Uniform `48px` skill chip border |
| `--border-strong` | `#D4D4D8` | Elevated hover dividers |
| `--accent-primary` | `#FACC15` | Vibrant Yellow-400 solid CTAs & highlights (`#0A0A0A` text) |
| `--accent-text` | `#A16207` | High-contrast Amber-700 for monospace eyebrows & text links (WCAG AA >= 4.5:1) |
| `--accent-hover` | `#EAB308` | Yellow-500 hover state for solid yellow CTAs |
| `--accent-muted` | `rgba(234, 179, 8, 0.14)` | Yellow-tinted pills & badge fills |
| `--accent-contrast` | `#0A0A0A` | High-contrast Black text on `#FACC15` buttons |
| `--spotlight-color` | `rgba(234, 179, 8, 0.07)` | Subtle radial highlight on interactive tiles |

### Semantic Status Tokens
- **Success:** `#22C55E` (`--status-success-muted: rgba(34, 197, 94, 0.14)`) in dark / `#16A34A` (`rgba(22, 163, 74, 0.1)`) in light — `"Copied!"` feedback state.
- **Availability Indicator:** `#FACC15` pulsing dot (`Available for Roles`).
- **Warning / Info:** `#F59E0B` / `#38BDF8` (dark), `#D97706` / `#0284C7` (light).

## 4. Typography & Scale
- **Sans Font Family (`--font-sans`):** `'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` — ExtraBold (`800`) tight tracking (`-0.03em`) for oversized Hero & section display headings.
- **Monospace Font Family (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — uppercase `0.75rem` with `0.2em` letter-spacing for bracketed section eyebrows (`[ 01 // ABOUT ]`, `[ 02 // STACK ]`, `[ 03 // SELECTED WORK ]`, `[ 04 // NETWORK ]`, `[ 05 // JOURNEY ]`, `[ 06 // CONTACT ]`), index badges (`01`, `02`), and location/time metadata.
- **Type Scale:** Display `clamp(2.75rem, 6vw, 4.5rem)`, `<h2>` `clamp(1.75rem, 3.5vw, 2.5rem)`, `<h3>` `1.25rem`, Body `1rem`, Small `0.875rem`, Mono Label `0.75rem`.

## 5. Layout, Grid & Spacing
- **Container Max Width:** `1160px`, horizontal padding `1.25rem` (mobile) / `2rem` (tablet/desktop).
- **Global Section Spacing (`#about`, `#skills`, `#projects`, `#partners`, `#journey`, `#contact`):**
  - Compact uniform section padding (`3rem` mobile / `4rem` `>= 768px`, `py-12 md:py-16`) and `scroll-margin-top: 5rem` (`scroll-mt-20`).
  - Header block (`eyebrow` + `<h2>` + subtitle) to bento grid gap: `1.75rem` mobile / `2.25rem` `>= 768px` (`mb-7 md:mb-9`).
  - Bento card grids: `gap: 1rem` mobile / `1.25rem` `>= 768px` (`gap-4 md:gap-5`), card padding `1.25rem` mobile / `1.5rem` `>= 768px` (`p-5 md:p-6`).
- **Editorial Hero (`#hero`, `>= 1024px` 2-column asymmetric layout):**
  - Section padding: `2rem` top / `3rem` bottom mobile (`pt-8 pb-12`), `2.5rem` top / `3.5rem` bottom `>= 768px` (`md:pt-10 md:pb-14`), no `min-h-screen` or `justify-center` dead voids.
  - Columns aligned with `align-items: center; gap: 2rem` (`lg:gap-12` = `3rem`).
  - **Left Column (Content & Stats):**
    - Tight vertical rhythm (`1rem`–`1.25rem` gaps), availability pill (`Available for Opportunities`) with pulsing indicator dot.
    - Two-line headline: `Hi, I'm` (`--text-primary`, bold) above `Roswell Cruz` (`#FACC15` / `--accent-text`, ExtraBold with warm glow `0 0 28px rgba(250, 204, 21, 0.28)` and animated blinking `|` cursor).
    - Subheadline (`Full-Stack Developer — Building responsive, user-focused web experiences.`) and supporting bio (`I craft modern and performant web applications with clean code and great design.`).
    - Dual CTAs: solid yellow pill `View My Projects` (`Code2` + `ArrowRight` icons, `#0A0A0A` text on `#FACC15`) and outlined pill `Contact Me` (`Mail` icon, `1px solid rgba(250, 204, 21, 0.4)`).
    - Bottom 3-column mini stats row (`margin-top: 2rem; padding-top: 1.5rem`, `mt-8 pt-6`) separated by vertical hairline dividers (`border-right: 1px solid var(--border-subtle)`): `4+ Projects Built` (`Folder`), `100% Dedication` (`Star`), `Always Learning` (`Zap`).
  - **Right Column (Portrait Integration):**
    - Fixed-height stage (`360px` mobile / `420px` `>= 768px`) aligned cleanly with the left column, featuring ambient warm golden radial backlight, optional subtle architectural backdrop grid and warm top accent light bar.
    - `<img src="/roswell-portrait.png" alt="Roswell Cruz" />` (`width: 100%; height: 100%; object-fit: cover; object-position: top;`) with subtle bottom gradient fade (`linear-gradient(to top, rgba(10, 10, 10, 0.8), transparent)` via `--bg-primary`).
    - Clean `onError` fallback displaying only the `RC` monogram badge and `ROSWELL CRUZ // FULL-STACK DEV` label (no developer instruction copy).
- **About (`#about`):** 12-column asymmetric Bento grid (`7/5` and `5/7`).
- **Tech Stack (`#skills`):** Bento Category Cards with fixed `48px` (`h-12`) single-line uniform skill chips.
- **Partners (`#partners`):** 4-column dashed architectural placeholder row (`Partner 01`–`04`) + editorial CTA banner.
- **Contact (`#contact`):** Top asymmetric 2-column grid (left intro/trust/social column + right contact form card) above a bottom 3-column quick-contact card row (`Email Me`, `Schedule a Call`, `Location`), stacking to 1 column on mobile.

## 6. Component Patterns & Section Redesigns
- **Editorial Header (`Navbar`):**
  - **Left:** Custom gold/yellow geometric `RC` monogram + `Roswell Cruz` (bold primary text) and `Full-Stack Developer` subtitle (muted text), separated from center nav by a subtle vertical divider (`border-right: 1px solid var(--border-subtle)`).
  - **Center Nav Links (with `lucide-react` icons, `gap: 1.25rem` / `1.5rem`):** `Home` (`Home` icon, active yellow underline indicator -> `#hero`), `About` (`User` -> `#about`), `Skills` (`Layers` -> `#skills`), `Projects` (`FolderGit2` -> `#projects`), `Partners` (`Handshake` -> `#partners`), `Journey` (`Compass` -> `#journey`), and `Contact` (`Mail` -> `#contact`).
  - **Right Action (`gap: 0.75rem`):** Only the pill-shaped `Download CV` button (`border: 1px solid rgba(250, 204, 21, 0.6)`, `--accent-text` / `#FACC15`, hover fills `#FACC15` with `#0A0A0A` text, Lucide `Download` icon) and `ThemeToggle` button.
- **Tech Stack (`#skills`):**
  - Bento Category Cards (`Frontend`, `Backend`, `Database`, `Security & Auth`, `Tooling & Design`) with Lucide category badges (`Layers`, `Server`, `Database`, `ShieldCheck`, `Wrench`).
  - Crisp inline SVG brand logos for **HTML5, CSS3, JavaScript, React, Node.js, Express.js, PostgreSQL, Prisma ORM, JWT, Git, GitHub, VS Code, Postman, and Figma**, plus Lucide icons for conceptual items (`MonitorSmartphone`, `Webhook`, `KeyRound`, `GlobeLock`, `PenTool`).
  - Uniform `48px` (`h-12`) single-line flex row chips (`border: 1px solid var(--border-chip)`). Hover illuminates border and SVG in `#FACC15` with a subtle `translateX(4px)` shift.
- **Selected Projects (`#projects`):**
  - Editorial case-study cards for **TodoFlow** and **Kapeniulit** with index numbers (`01`, `02`), category filter pills (`All`, `Full-Stack`, `Frontend`, `Backend`), interactive preview mockup frame on hover, tech stack tags, and `Live Demo` (`ExternalLink`) + `Source Code` (`Github`) buttons.
- **Partners & Collaborations (`#partners`):**
  - `[ 04 // NETWORK ]` eyebrow, 4 dashed architectural slots (`Partner 01`–`04`) with `Building2`, `Globe`, `Shield`, and `Rocket` icons, yellow-tinted `COMING SOON` pills, and editorial CTA banner scrolling to `#contact`.
- **Contact (`#contact`):**
  - **Strict Token Reuse:** Uses only existing `variables.css` palette, `--bg-elevated` / `--bg-subtle` surfaces, `--border-subtle` / `--border-strong` borders, `--accent-primary` / `--accent-muted` / `--accent-text` accents, and `.btn-primary` / `.btn-secondary` styles (no new colors or glossy 3D shadows).
  - **Top 2-Column Asymmetric Row:**
    - Left column: `[ 06 // CONTACT ]` eyebrow, `"Get in Touch"` heading, `"Have a project in mind, a role to discuss, or just want to say hi? Feel free to reach out."` subtext, 3 trust bullets with accent icon badges (`"Replies within 24 hours"`, `"Available for freelance & full-time roles"`, `"Direct collaboration — no middlemen"`), and clean icon buttons (`GitHub`, `LinkedIn`, `Email`) styled with `.btn-secondary` tokens.
    - Right column: Contact form card (`Name`, `Email`, `Message` inputs using existing border & `focus-visible` ring tokens) + flat `.btn-primary` Submit button with client-side validation/feedback.
  - **Bottom 3-Column Quick Contact Cards:**
    - Card 1 (`Mail` icon): `"Email Me"` + clickable email address (or `Copy Email` fallback if `CONTACT_EMAIL` is `null`).
    - Card 2 (`Calendar` / `Phone` icon): `"Schedule a Call"` (focuses/scrolls to contact form or links when verified).
    - Card 3 (`MapPin` icon): `"Location"` + `"General Trias, PH (UTC+8)"`.

## 7. Accessibility & Responsiveness
- WCAG 2.1 AA contrast across Dark and Light themes, keyboard navigation, `focus-visible` yellow outlines, `44px+` touch targets, semantic landmarks, and responsive stacking on `< 1024px` / `< 768px` with zero horizontal overflow.

## 8. Motion & Micro-Interactions
- Staggered entrance animations on initial load (`cubic-bezier(0.16, 1, 0.3, 1)`), animated blinking `|` typing cursor on the Hero display name, subtle lift hover states (`translateY(-4px)`) on bento tiles, `translateX(4px)` on skill chips, and smooth scroll-reveal transitions honoring `@media (prefers-reduced-motion: reduce)`.

## 9. Explicit Anti-Patterns
- **No Hardcoded Colors:** All colors reference `variables.css` tokens.
- **No Broken Section IDs or Invented Content:** Preserve `#hero`, `#about`, `#skills`, `#projects`, `#partners`, `#journey`, `#contact` and never invent personal emails, URLs, or partner logos.
