# Raw Project Requirements

> Immutable archive of raw, unstructured project requirements captured during Phase 2 (`/agentic-context`).
> Append new timestamped sections below; never delete or overwrite prior entries.

<!-- Example:
## Raw Input — YYYY-MM-DD HH:MM UTC

Paste or write your raw project vision, problems, features, preferred stack, and constraints here...
-->


## Raw Input — 2026-12-14 10:43 UTC

# AGENTS.md — Full-Stack Developer Portfolio 2.0

## Project Identity

- Project: Personal Developer Portfolio
- Owner: Roswell Cruz
- Professional Title: Full-Stack Developer
- Project Type: Static Personal Portfolio Website
- Development Approach: Spec-Driven Development (SDD)
- Architecture: Static Frontend Application

## 1. Project Vision

Build a professional, modern, technology-inspired static portfolio website that showcases the developer's skills, projects, technical knowledge, and development journey.

The portfolio must communicate the developer's ability to design and build complete web applications across frontend, backend, and database technologies.

The portfolio itself must remain a static frontend application.

Core objectives:

- Professional personal branding.
- Modern technology-inspired design.
- Responsive user experience.
- Interactive Light and Dark themes.
- Well-organized project showcase.
- Maintainable and reusable frontend code.
- Fast loading and optimized performance.

Do not introduce unnecessary backend infrastructure.

## 2. Design Philosophy

Follow these design principles:

- Minimalist and premium.
- Modern technology-inspired aesthetic.
- Strong typography and visual hierarchy.
- Consistent spacing and alignment.
- Subtle borders and shadows.
- Carefully selected accent colors.
- Smooth micro-interactions.
- Clean and intentional animations.
- Avoid excessive gradients and glowing effects.
- Avoid overcrowded layouts.

Design inspiration:

- Linear
- Vercel
- GitHub
- Modern SaaS interfaces
- Contemporary developer portfolios

The website should feel like a professionally designed technology product.

## 3. Theme System

Implement a complete Light and Dark theme system.

### Dark Theme

- Near-black or charcoal background.
- Soft white typography.
- Muted secondary text.
- Subtle card borders.
- Carefully selected accent colors.

### Light Theme

- White or off-white background.
- Dark primary typography.
- Gray secondary text.
- Subtle shadows and borders.
- Matching accent colors.

### Functional Requirements

- Provide a visible theme toggle in the navigation.
- Support Light and Dark modes.
- Persist user preferences using LocalStorage.
- Detect the system theme preference on first visit.
- Prevent incorrect theme flashing during initial rendering.
- Ensure every component supports both themes.
- Use centralized CSS variables.
- Provide smooth theme transitions.
- Respect reduced-motion preferences.
- Ensure theme switching works without page reloads.

## 4. Website Sections

### Home / Hero

- Professional introduction.
- Name: Roswell Cruz.
- Professional title: Full-Stack Developer.
- Short personal description.
- Primary CTA buttons.
- GitHub and social links.
- Featured technologies.

Suggested headline:

"Building Modern Digital Experiences from Frontend to Backend."

### About

- Developer background.
- Educational background.
- Development interests.
- Personal development journey.
- Current learning objectives.

### Tech Stack

Organize technologies into categories.

Frontend:

- HTML5
- CSS3
- JavaScript
- React
- Responsive Web Design

Backend:

- Node.js
- Express.js
- REST API Development

Database:

- PostgreSQL
- Prisma ORM

Authentication and Security:

- JWT
- Argon2
- CORS
- Authentication and Authorization

Development Tools:

- Git
- GitHub
- VS Code
- Postman

Design:

- Figma
- UI/UX Design

Only display technologies the developer can reasonably explain or demonstrate.

### Projects

Display featured development projects with:

- Project name.
- Description.
- Project category.
- Technology stack.
- Project screenshots.
- GitHub repository link.
- Live deployment link, when available.
- Project status.
- Key features.
- Technical challenges and solutions.

Potential featured projects:

- TodoFlow — Full-stack task management and authentication application.
- Kapeniulit — Coffee shop website.
- Other verified projects.

Project categories:

- All Projects.
- Frontend.
- Full-Stack.
- Backend.

Use locally maintained JavaScript data objects to manage project information.

Project filtering must work entirely on the client side.

Do not invent project details, deployment links, or screenshots.

### Development Journey

- Learning milestones.
- Academic background.
- Development experience.
- Technical achievements.
- Future development goals.

Do not invent employment history or professional experience.

### Contact

- Contact information.
- Email link using mailto.
- GitHub profile.
- Social media links.
- Optional static contact form integration through a third-party form service.

Contact form requirements:

- Client-side validation.
- Clear error messages.
- Success and failure feedback when supported by the selected form service.
- Never expose private API keys or credentials in frontend code.

A contact form must not require building a custom backend.

## 5. Technical Architecture

### Required Technologies

- React.
- Vite.
- JavaScript.
- HTML5.
- CSS3.
- Lucide React.

### Architecture

- Static frontend application.
- Component-based architecture.
- Reusable UI components.
- Centralized theme management.
- Locally maintained project data.
- Modular CSS organization.
- Client-side interactions.

### Suggested Folder Structure

src/
assets/
images/
icons/

components/
Navbar.jsx
Footer.jsx
ThemeToggle.jsx
ProjectCard.jsx
SectionTitle.jsx

sections/
Hero.jsx
About.jsx
Skills.jsx
Projects.jsx
Journey.jsx
Contact.jsx

data/
projects.js
skills.js
socialLinks.js

hooks/
useTheme.js

styles/
variables.css
global.css
responsive.css

App.jsx
main.jsx

public/
favicon.svg

AGENTS.md
specs/
package.json

Adjust the structure when necessary without introducing unnecessary complexity.

## 6. Static Website Restrictions

The portfolio must remain a static website.

Strictly avoid:

- Express.js server.
- Node.js backend application.
- PostgreSQL database.
- Prisma ORM.
- Custom authentication system.
- JWT implementation.
- Argon2 implementation.
- Server-side API routes.
- Custom backend services.
- Unnecessary server infrastructure.

Node.js may still be used as a local development and build environment through Vite and npm.

React state and browser APIs may be used for client-side interactions.

All portfolio content must be maintained through static files and JavaScript data objects.

The final production build must be deployable to static hosting platforms such as Netlify, Vercel, or GitHub Pages.

## 7. Responsive Design

Support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Requirements:

- Responsive navigation.
- Mobile navigation menu.
- Flexible project grids.
- Responsive typography.
- Proper image scaling.
- No horizontal overflow.
- Touch-friendly controls.

Use a mobile-first approach.

## 8. Accessibility

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Appropriate color contrast.
- Accessible theme controls.
- Descriptive image alt text.
- Respect reduced-motion preferences.
- Proper heading hierarchy.

## 9. Performance and SEO

- Optimize images.
- Lazy-load appropriate media.
- Avoid unnecessary re-renders.
- Minimize dependencies.
- Use semantic page structure.
- Add appropriate metadata.
- Optimize page loading.
- Maintain good Core Web Vitals.
- Generate optimized static production assets.

## 10. Development Rules

Follow Spec-Driven Development (SDD).

Before implementing any feature:

1. Understand the requirement.
2. Review existing project architecture.
3. Define the feature specification.
4. Identify acceptance criteria.
5. Plan implementation.
6. Implement the feature.
7. Test functionality.
8. Review design consistency.
9. Update documentation.

Never implement features based on assumptions when requirements are unclear.

Do not rewrite unrelated working components.

Do not introduce unnecessary libraries.

Do not use placeholder information as verified personal information.

Do not add backend functionality to solve problems that can be handled by the static frontend.

## 11. Definition of Done

A feature is complete only when:

- It meets its specification.
- It works correctly.
- It supports Light and Dark themes.
- It is responsive.
- It is accessible.
- It has no obvious visual inconsistencies.
- It has been tested.
- It does not require a custom backend.
- Documentation is updated when necessary.

## 12. Primary Objective

Create a professional Full-Stack Developer Portfolio using a static frontend architecture.

The portfolio should demonstrate the developer's capabilities through the projects and technologies presented.

The website must showcase:

- Frontend development capabilities.
- Backend development knowledge through project showcases.
- Database experience through project showcases.
- API development knowledge.
- Authentication and security knowledge.
- UI/UX design principles.
- Clean and maintainable frontend code.

The final result must be professional, responsive, fast, accessible, and deployable as a static website.

The portfolio's architecture must remain simple while its visual quality and user experience meet modern professional standards.


## Raw Input — 2026-12-16 10:36 UTC (Day-2 Fullstack Expansion)

- **Pivot / Expansion:** Upgrade the portfolio from strictly static to a full-stack application using **Supabase** (BaaS / PostgreSQL).
- **Initial Fullstack Feature:** Working Contact Form that validates visitor inquiries and persists them to a Supabase PostgreSQL table (`contact_messages`) with Row-Level Security (RLS), without needing a separate custom Express/Node backend server.
