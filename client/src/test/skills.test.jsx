import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import App from '../App.jsx';
import { SKILL_CATEGORIES } from '../data/skills.js';
import Skills from '../sections/Skills.jsx';

const clientDir = resolve(import.meta.dirname, '..', '..');

function createStorageMock() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

describe('P2-S2 Tech Stack (Skills) Section & Data Module', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: createStorageMock(),
      configurable: true,
    });
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      media: '(prefers-color-scheme: dark)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('defines all six approved categories and exact approved technologies', () => {
    expect(SKILL_CATEGORIES).toHaveLength(6);

    const byTitle = Object.fromEntries(SKILL_CATEGORIES.map((cat) => [cat.title, cat.items]));

    expect(byTitle['Frontend']).toEqual([
      'HTML5',
      'CSS3',
      'JavaScript',
      'React',
      'Responsive Web Design',
    ]);
    expect(byTitle['Backend']).toEqual(['Node.js', 'Express.js', 'REST API Development']);
    expect(byTitle['Database']).toEqual(['PostgreSQL', 'Prisma ORM']);
    expect(byTitle['Authentication and Security']).toEqual([
      'JWT',
      'Argon2',
      'CORS',
      'Authentication and Authorization',
    ]);
    expect(byTitle['Development Tools']).toEqual(['Git', 'GitHub', 'VS Code', 'Postman']);
    expect(byTitle['Design']).toEqual(['Figma', 'UI/UX Design']);
  });

  it('renders the two-row opposite-direction Skills marquees with duplicated groups', () => {
    const { container } = render(<Skills />);

    const section = container.querySelector('#skills');
    expect(section).toBeTruthy();
    expect(section.getAttribute('aria-labelledby')).toBe('skills-heading');
    expect(screen.getByRole('heading', { level: 2, name: 'Tech Stack' })).toBeTruthy();

    const leftTrack = container.querySelector('.skills-marquee-track--left');
    const rightTrack = container.querySelector('.skills-marquee-track--right');
    expect(leftTrack).toBeTruthy();
    expect(rightTrack).toBeTruthy();
    expect(leftTrack.querySelectorAll('.skills-marquee-group')).toHaveLength(2);
    expect(rightTrack.querySelectorAll('.skills-marquee-group')).toHaveLength(2);

    const duplicateGroups = container.querySelectorAll('.skills-marquee-group[aria-hidden="true"]');
    expect(duplicateGroups).toHaveLength(2);

    expect(screen.getByText('CORE STACK')).toBeTruthy();
    expect(screen.getByText('SECURITY, TOOLING & DESIGN')).toBeTruthy();
    for (const label of [
      'HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Web Design',
      'Node.js', 'Express.js', 'REST API', 'PostgreSQL', 'Prisma ORM',
      'JWT', 'Argon2', 'CORS', 'Auth & Authz', 'Git', 'GitHub',
      'VS Code', 'Postman', 'Figma', 'UI/UX Design',
    ]) {
      expect(screen.getAllByText(label).length).toBeGreaterThanOrEqual(1);
    }

    expect(container.querySelector('.skills-grid')).toBeNull();

    const htmlCard = [...container.querySelectorAll('.skills-logo-card')]
      .find((card) => card.textContent.includes('HTML5'));
    const cssCard = [...container.querySelectorAll('.skills-logo-card')]
      .find((card) => card.textContent.includes('CSS3'));
    const corsCard = [...container.querySelectorAll('.skills-logo-card')]
      .find((card) => card.textContent.includes('CORS'));
    const authCard = [...container.querySelectorAll('.skills-logo-card')]
      .find((card) => card.textContent.includes('Auth & Authz'));

    expect(htmlCard.querySelector('svg').innerHTML).not.toBe(cssCard.querySelector('svg').innerHTML);
    expect(corsCard.querySelector('svg').innerHTML).not.toBe(authCard.querySelector('svg').innerHTML);
  });

  it('keeps the Skills marquee mask and card surfaces theme-aware', () => {
    const css = readFileSync(resolve(clientDir, 'src/styles', 'global.css'), 'utf8');

    expect(css).toContain('transparent 0%, black 10%, black 90%, transparent 100%');
    expect(css).toContain('-webkit-mask-image: linear-gradient');

    const skillsCardStyles = css.slice(css.indexOf('.skills-logo-card'), css.indexOf('.skills-logo-card::before'));
    expect(skillsCardStyles).not.toContain('color-mix(in srgb, var(--bg-elevated) 70%, transparent)');
    expect(skillsCardStyles).toContain('background-color: var(--bg-elevated)');
  });

  it('keeps global and responsive stylesheet colors centralized', () => {
    const literalColor = /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba)\(/;

    for (const stylesheet of ['global.css', 'responsive.css']) {
      const css = readFileSync(resolve(clientDir, 'src/styles', stylesheet), 'utf8');
      expect(css, `${stylesheet} must not contain hardcoded palette literals`).not.toMatch(literalColor);
    }
  });

  it('integrates Skills into App while preserving remaining section landmarks', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: 'Tech Stack' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'CORE STACK' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'SECURITY, TOOLING & DESIGN' })).toBeTruthy();

    for (const id of ['hero', 'about', 'skills', 'projects', 'journey', 'contact']) {
      expect(container.querySelector(`#${id}`)).toBeTruthy();
    }
  });
});
