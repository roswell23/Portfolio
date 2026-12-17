---
artifact: project-context
status: approved
version: 3
updated_at: '2026-12-16T14:43:46Z'
---

# Project Context

## 1. Vision & Purpose
Build **Full-Stack Developer Portfolio 2.0**, a modern, minimalist, technology-inspired full-stack personal portfolio website for **Roswell Cruz** (Full-Stack Developer). The site must communicate Roswell's ability to design and build complete web applications across frontend, backend/BaaS, database, API, authentication/security, and UI/UX design, pairing a fast React + Vite frontend with **Supabase** (PostgreSQL + RLS) for persistent full-stack capabilities.

## 2. Problem Statement & Proposed Solution
- **Problem:** Present Roswell Cruz's full-stack engineering capabilities, verified projects, technical stack, development journey, and live inquiry handling in a cohesive, product-grade web experience without maintaining a separate custom backend server.
- **Proposed Solution:** A component-based React + Vite frontend application styled with modular CSS and centralized CSS variables, featuring a flash-free Light/Dark theme system, client-side project category filtering backed by local JavaScript data objects, responsive mobile-first layouts, accessible UI, and **Supabase** integration (`@supabase/supabase-js` + PostgreSQL with Row-Level Security) starting with a working Contact Form.

## 3. Target Users & Roles
- **Visitors (Recruiters, Hiring Managers, Clients, Collaborators):** Browse Roswell Cruz's background, tech stack, filtered project showcases, development journey, and contact options on desktop, laptop, tablet, or mobile devices.
- **Owner / Maintainer (Roswell Cruz):** Maintains portfolio content (projects, skills, social links, journey) via static files and local JavaScript data objects without needing a CMS or custom backend.
- **Authentication:** None — public static site with no user accounts or login flows.

## 4. Core Features & Business Rules

### 4.1 Theme System
- Visible theme toggle in the navigation bar supporting **Light** and **Dark** modes without page reloads.
- Persist user preference in `localStorage`; detect system preference (`prefers-color-scheme`) on first visit.
- Prevent incorrect theme flashing (FOUC) during initial rendering.
- Centralized CSS variables supporting both themes across every component, with smooth transitions that respect `prefers-reduced-motion`.
- **Dark Theme:** Near-black/charcoal background, soft white typography, muted secondary text, subtle card borders, carefully selected accent colors.
- **Light Theme:** White/off-white background, dark primary typography, gray secondary text, subtle shadows/borders, matching accent colors.

### 4.2 Website Sections & Navigation
- **Navigation Architecture:** Single-page scrolling layout with anchor links (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`) and smooth scrolling (respecting `prefers-reduced-motion`).
1. **Home / Hero:** Professional introduction for Roswell Cruz (Full-Stack Developer), suggested headline (*"Building Modern Digital Experiences from Frontend to Backend."*), short personal description, primary CTA buttons, GitHub and social links, and featured technologies.
2. **About:** Developer background, educational background, development interests, personal development journey, and current learning objectives (populated from owner-verified copy; no invented history).
3. **Tech Stack (`Skills`):** Confirmed 6 categories:
   - **Frontend:** HTML5, CSS3, JavaScript, React, Responsive Web Design
   - **Backend:** Node.js, Express.js, REST API Development
   - **Database:** PostgreSQL, Prisma ORM
   - **Authentication and Security:** JWT, Argon2, CORS, Authentication and Authorization
   - **Development Tools:** Git, GitHub, VS Code, Postman
   - **Design:** Figma, UI/UX Design
   - *Rule:* Only display technologies the developer can reasonably explain or demonstrate.
4. **Projects:**
   - Client-side category filtering: `All Projects`, `Frontend`, `Full-Stack`, `Backend`.
   - Managed via locally maintained JavaScript data objects (`src/data/projects.js`).
   - Initial featured projects: `TodoFlow` (`Full-Stack`) and `Kapeniulit` (`Frontend`), plus any additional owner-verified projects.
   - Each project displays: name, description, category, technology stack, status, key features, technical challenges & solutions, and conditional fields (screenshots, GitHub repository link, live deployment link) rendered only when verified data is present.
   - *Rule:* Do not invent project details, deployment links, or screenshots.
5. **Development Journey:** Learning milestones, academic background, development experience, technical achievements, and future development goals (populated from owner-verified milestones).
   - *Rule:* Do not invent employment history or professional experience.
6. **Contact:** `mailto:` email link, GitHub profile, verified social media links, and a **Working Contact Form** that validates visitor inquiries on the client and persists submissions directly to Supabase PostgreSQL (`contact_messages`) with Row-Level Security (RLS).

### 4.3 Content & Development Rules
- Never use placeholder information as verified personal information.
- Do not rewrite unrelated working components or introduce unnecessary libraries.

## 5. Technology Stack & Architectural Constraints
- **Frontend Stack:** React, Vite, JavaScript (ES6+), HTML5, CSS3, Lucide React.
- **Backend & Database (BaaS):** Supabase (`@supabase/supabase-js`) with PostgreSQL and Row-Level Security (RLS) policies; public environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) configured via `.env`.
- **Architecture:** Component-based React frontend (`components/`, `sections/`, `data/`, `hooks/`, `lib/`, `styles/`) paired with Supabase BaaS for database persistence. Portfolio showcase content (`projects.js`, `skills.js`, `socialLinks.js`) remains in local JS modules unless migrated to Supabase in a future spec.
- **Backend Server Restrictions (Avoid Custom Server):**
  - No separate custom Express.js/Node.js backend server, custom Prisma ORM server, or custom JWT/Argon2 auth server in this repository; leverage Supabase's managed PostgreSQL, PostgREST API, RLS, and (when needed) Supabase Auth/Edge Functions.
- **Deployment Target:** Frontend hosted on Vercel or Netlify using a standard root-relative Vite production build, connected to a hosted Supabase project.

## 6. External Integrations & Interfaces
- **Supabase:** Managed PostgreSQL database and REST API accessed via `@supabase/supabase-js` using only the public anon key (`VITE_SUPABASE_ANON_KEY`) enforced by strict RLS policies (never expose `service_role` keys in frontend code).
- **External Links:** GitHub profile, project repositories, live project deployments (when available), social media profiles, and `mailto:` email link.

## 7. Non-Functional Requirements
- **Design Aesthetic:** Minimalist, premium, modern technology-inspired aesthetic (inspired by Linear, Vercel, GitHub, modern SaaS); strong typography and visual hierarchy; subtle borders/shadows; avoid excessive gradients, glowing effects, and overcrowded layouts.
- **Responsiveness:** Mobile-first approach supporting Desktop, Laptop, Tablet, and Mobile; responsive navigation + mobile menu; flexible project grids; no horizontal overflow; touch-friendly controls.
- **Accessibility:** Semantic HTML, full keyboard navigation, visible focus states, appropriate color contrast in both themes, accessible theme controls, descriptive image `alt` text, proper heading hierarchy, `prefers-reduced-motion` support.
- **Performance & SEO:** Optimized/lazy-loaded images, minimal dependencies, avoid unnecessary re-renders, semantic structure, appropriate SEO metadata, good Core Web Vitals, optimized static production build.

## 8. Open Questions & Ambiguities
None — architectural decisions are resolved. Owner-verified personal content (email, GitHub/social URLs, `TodoFlow`/`Kapeniulit` copy/links/screenshots, and About/Journey milestones) will be supplied by Roswell Cruz into the static `src/data/` modules and omitted/rendered conditionally until provided.
