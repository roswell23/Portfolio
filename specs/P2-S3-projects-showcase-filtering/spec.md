---
artifact: spec
status: approved
version: 2
updated_at: '2026-12-14T12:14:29Z'
upstream_hashes:
  project_context: 8407c31f4d809982d8bef6e8781fc5e91fb6e1464adef6785c17c8d724261835
  design: 62d57d83300c46b1f10717dc36b4d8be41917f443f43a1ac5ac81624c28dbf17
---

# Specification: P2-S3 — Projects Showcase, Client-Side Filtering & ProjectCard

## 1. Traceability
- **Roadmap Phase:** `PHASE-2` — Portfolio Content Sections & Client-Side Data Modules
- **Specification ID:** `P2-S3`
- **Depends On:** `P1-S3`
- **Project Context References:** Section 4.2 (Item 4: Projects), Section 4.3 (Content & Development Rules), Section 5 (Static Frontend Architecture)
- **Design System References:** Sections 3, 5, 6, 7, 8, 9 (ProjectCard, Category Filter Bar, Semantic Status Tokens, Responsive Grids, Accessibility)

## 2. Objective & Scope
### In Scope
- Create `src/data/projects.js` exporting `PROJECT_CATEGORIES` (`['All Projects', 'Frontend', 'Full-Stack', 'Backend']`), `PROJECTS` (starting with `TodoFlow` and `Kapeniulit` using strictly verified metadata and `null`/empty optional fields), and pure filtering helper `filterProjectsByCategory(projects, category)`.
- Create `src/components/ProjectCard.jsx` displaying project name, description, category badge, status badge, and conditionally rendering `techStack`, `keyFeatures`, `challenges` (technical challenges & solutions), `image` (`loading="lazy"`, 16:10 aspect ratio), `githubUrl`, and `liveUrl` only when verified data is present.
- Create `src/sections/Projects.jsx` rendering `#projects` (`section-alt` alternating surface, `aria-labelledby="projects-heading"`), `<SectionTitle />`, accessible category filter bar with `aria-pressed` state, responsive project card grid, and explicit empty-state card when a category has zero matching projects.
- Wire `<Projects />` into `src/App.jsx`, replacing the `projects` placeholder in `SHELL_SECTIONS` while preserving `#journey` and `#contact` landmarks.
- Add modular CSS rules in `src/styles/global.css` and `src/styles/responsive.css` using centralized CSS variables only.
- Add Vitest + React Testing Library tests in `src/test/projects.test.jsx` covering client-side filtering, empty-state fallback, conditional field rendering, safe external link attributes, and `<App />` integration.

### Out of Scope
- Fabricating project screenshots, GitHub repository URLs, live deployment URLs, unverified feature lists, or technical challenge write-ups.
- Backend API calls, URL query-string routing, or server-side filtering.
- Implementing `#journey` or `#contact` (covered in `P2-S4` and `P3-S1`).

## 3. Functional Requirements
1. **Static Projects Data (`src/data/projects.js`):**
   - Export `PROJECT_CATEGORIES = ['All Projects', 'Frontend', 'Full-Stack', 'Backend']`.
   - Export `PROJECTS` with the verified initial projects from `project-context.md`:
     - `TodoFlow`: `id: 'todoflow'`, `name: 'TodoFlow'`, `category: 'Full-Stack'`, `description: 'Full-stack task management and authentication application.'`, `status: 'Verified Concept'`, `techStack: []`, `keyFeatures: []`, `challenges: null`, `image: null`, `imageAlt: null`, `githubUrl: null`, `liveUrl: null`.
     - `Kapeniulit`: `id: 'kapeniulit'`, `name: 'Kapeniulit'`, `category: 'Frontend'`, `description: 'Coffee shop website.'`, `status: 'Verified Concept'`, `techStack: []`, `keyFeatures: []`, `challenges: null`, `image: null`, `imageAlt: null`, `githubUrl: null`, `liveUrl: null`.
   - Export `filterProjectsByCategory(projects, category)`: returns all projects when `category === 'All Projects'` or falsy, otherwise returns projects matching `project.category === category`.
2. **ProjectCard Component (`src/components/ProjectCard.jsx`):**
   - Render an `<article className="project-card">` with:
     - Optional screenshot wrapper (`.project-card-media`, `aspect-ratio: 16 / 10`) rendered **only** when `project.image` is a non-empty string, using `<img src={project.image} alt={project.imageAlt || `${project.name} screenshot`} loading="lazy" />`.
     - Header badges: category pill (`.project-category-badge`) and optional status badge (`.project-status-badge`) when `project.status` is present.
     - `<h3>` project title (`project.name`) and `<p>` description (`project.description`).
     - Conditional `techStack` list (`ul.project-tech-list`) rendered only when `Array.isArray(project.techStack) && project.techStack.length > 0`.
     - Conditional `keyFeatures` list (`ul.project-features-list`) rendered only when `Array.isArray(project.keyFeatures) && project.keyFeatures.length > 0`.
     - Conditional `challenges` block (`.project-challenges`) rendered only when `project.challenges` is a non-empty string.
     - Conditional footer links (`githubUrl`, `liveUrl`) rendered only when the respective URL is a non-empty string, with `target="_blank" rel="noopener noreferrer"` and accessible labels (e.g., `GitHub repository for ${project.name}`, `Live deployment for ${project.name}`).
3. **Projects Section (`src/sections/Projects.jsx`):**
   - Render `<section id="projects" className="section section-alt" aria-labelledby="projects-heading">` inside `.container`.
   - Use `<SectionTitle eyebrow="03 / Projects" title="Projects" lead="Selected web applications and frontend builds, filterable by stack." titleId="projects-heading" />`.
   - Render a filter bar (`<div className="filter-bar" role="group" aria-label="Filter projects by category">`) with buttons for each entry in `PROJECT_CATEGORIES`, each with `type="button"` and `aria-pressed={activeCategory === category}`.
   - Clicking a filter button updates `activeCategory` purely in React state with zero page reload.
   - When `filteredProjects.length > 0`, render `.projects-grid` (1 column mobile, 2 columns `>= 768px`).
   - When `filteredProjects.length === 0` (e.g., `Backend` when no verified Backend projects exist yet), render a clean bordered `.empty-state-card` (`role="status"`) stating that no verified projects are listed under that category yet.

## 4. Data & Interface Contracts
- `src/data/projects.js`:
  - `PROJECT_CATEGORIES`: `string[]`
  - `PROJECTS`: `Array<{ id: string, name: string, category: 'Frontend' | 'Full-Stack' | 'Backend', description: string, status: string | null, techStack: string[], keyFeatures: string[], challenges: string | null, image: string | null, imageAlt: string | null, githubUrl: string | null, liveUrl: string | null }>`
  - `filterProjectsByCategory(projects, category)`: returns filtered array.
- `src/components/ProjectCard.jsx`:
  - Default export `ProjectCard({ project })`
- `src/sections/Projects.jsx`:
  - Default export `Projects({ projects = PROJECTS, categories = PROJECT_CATEGORIES })`

## 5. Edge Cases, Error Handling & Security
- **Zero-match Category Filter:** Selecting `Backend` (currently 0 verified projects) displays `.empty-state-card` cleanly without empty grid collapse or errors.
- **Unverified Optional Fields:** `null`, `undefined`, `""`, or `[]` values for `image`, `githubUrl`, `liveUrl`, `techStack`, `keyFeatures`, and `challenges` are omitted cleanly.
- **External Link Security:** Any rendered external links use `target="_blank"` and `rel="noopener noreferrer"`.

## 6. Acceptance Criteria
- [ ] `src/data/projects.js` exports `PROJECT_CATEGORIES`, `PROJECTS` (including `TodoFlow` and `Kapeniulit` with zero fabricated links/screenshots), and `filterProjectsByCategory`
- [ ] Selecting `All Projects`, `Frontend`, `Full-Stack`, or `Backend` filters displayed cards purely on the client side with `aria-pressed` state and zero page reload
- [ ] Selecting a category with 0 matching projects renders a clear `.empty-state-card` message instead of broken UI
- [ ] `ProjectCard` omits optional screenshot (`loading="lazy"`), GitHub URL, Live Deployment URL, tech stack, key features, and challenges cleanly when `null`/empty, and renders them with safe external link attributes when provided
- [ ] `<Projects />` is integrated into `src/App.jsx` while preserving `#journey` and `#contact` landmarks
- [ ] `npm test` and `npm run build` pass with all new and existing tests green

## 7. Open Questions & Ambiguities
None — all ambiguities resolved.
