# Implementation Tasks: P2-S3 — Projects Showcase, Client-Side Filtering & ProjectCard

- [x] Task 1: Create `src/data/projects.js` exporting `PROJECT_CATEGORIES`, `PROJECTS` (`TodoFlow`, `Kapeniulit`), and `filterProjectsByCategory()`
- [x] Task 2: Create `src/components/ProjectCard.jsx` with conditional screenshot (`loading="lazy"`), tech stack, key features, challenges, and safe external links
- [x] Task 3: Create `src/sections/Projects.jsx` with client-side category filter bar (`aria-pressed`), `.projects-grid`, and `.empty-state-card` fallback
- [x] Task 4: Add `.filter-bar`, `.projects-grid`, `.project-card*`, and `.empty-state-card` styles to `src/styles/global.css` and 2-column breakpoint to `src/styles/responsive.css`
- [x] Task 5: Wire `<Projects />` into `src/App.jsx` and remove `projects` from `SHELL_SECTIONS`
- [x] Task 6: Add `src/test/projects.test.jsx` covering filtering, empty state, conditional rendering, and App integration
- [x] Task 7: Run `atool verify P2-S3 --json` (`npm test` and `npm run build`) and resolve any issues
