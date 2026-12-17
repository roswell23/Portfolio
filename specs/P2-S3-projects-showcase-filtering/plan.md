# Implementation Plan: P2-S3 — Projects Showcase, Client-Side Filtering & ProjectCard

## 1. Technical Approach
- **Static Projects Data (`src/data/projects.js`):** Define `PROJECT_CATEGORIES` (`['All Projects', 'Frontend', 'Full-Stack', 'Backend']`), `PROJECTS` (verified `TodoFlow` and `Kapeniulit` entries with `null`/empty optional fields), and pure `filterProjectsByCategory(projects, category)` helper.
- **ProjectCard (`src/components/ProjectCard.jsx`):** Render `<article className="project-card">` with conditional screenshot (`loading="lazy"`, 16:10 `.project-card-media`), category + optional status badges, `<h3>` title, description, conditional `techStack` pills, conditional `keyFeatures` list, conditional `challenges` note, and conditional external links (`githubUrl`, `liveUrl`) using `lucide-react` icons (`Github`, `ExternalLink`) and `target="_blank" rel="noopener noreferrer"`.
- **Projects Section (`src/sections/Projects.jsx`):** Reuse `<SectionTitle />` on `#projects` (`section section-alt`, `aria-labelledby="projects-heading"`), manage `activeCategory` in React `useState('All Projects')`, render accessible filter buttons (`type="button"`, `aria-pressed`), render `.projects-grid` when matches exist, and render `.empty-state-card` (`role="status"`) when 0 projects match.
- **Styling (`src/styles/global.css`, `src/styles/responsive.css`):** Use CSS custom properties only (`--bg-elevated`, `--bg-subtle`, `--border-subtle`, `--border-strong`, `--accent-muted`, `--accent-text`, `--accent-primary`, `--radius-lg`, `--radius-md`, `--radius-full`, `--shadow-sm`). Mobile-first 1-column `.projects-grid`, expanding to 2 columns at `>= 768px`.
- **App Integration (`src/App.jsx`):** Render `<Projects />` directly after `<Skills />` and remove `projects` from `SHELL_SECTIONS`.

## 2. Planned File Changes
### Create
- `src/data/projects.js` — `PROJECT_CATEGORIES`, `PROJECTS`, and `filterProjectsByCategory()`
- `src/components/ProjectCard.jsx` — Reusable project card with conditional media, details, and safe external links
- `src/sections/Projects.jsx` — `#projects` section with client-side filter bar and empty-state fallback
- `src/test/projects.test.jsx` — Unit and integration tests covering filtering, empty state, conditional rendering, and `<App />`

### Modify
- `src/App.jsx` — Render `<Projects />` and remove `projects` from `SHELL_SECTIONS`
- `src/styles/global.css` — Add `.filter-bar`, `.filter-btn`, `.projects-grid`, `.project-card*`, and `.empty-state-card` styles using CSS variables
- `src/styles/responsive.css` — Add 2-column `.projects-grid` rule at `>= 768px`

## 3. Data & Migration Plan
None — static frontend JavaScript data module only.

## 4. Verification & Test Strategy
- **AC 1 & 2 (Client-side filtering & empty state):** Tests click `All Projects`, `Frontend`, `Full-Stack`, and `Backend`, asserting `aria-pressed` state, filtered card visibility, and `.empty-state-card` rendering when `Backend` has 0 verified projects.
- **AC 3 & 4 (`ProjectCard` conditional rendering & safety):** Tests verify default `TodoFlow`/`Kapeniulit` cards omit `<img>`, GitHub link, Live link, tech stack, features, and challenges, while populated fixture props render `loading="lazy"` image, `techStack`, `keyFeatures`, `challenges`, and `target="_blank" rel="noopener noreferrer"` links.
- **AC 5 & 6 (`App.jsx` integration & build):** App test verifies `#projects` renders real content alongside `#journey` and `#contact`; `atool verify P2-S3 --json` confirms `npm test` and `npm run build` pass.
