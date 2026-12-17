import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import App from '../App.jsx';
import { SKILL_CATEGORIES } from '../data/skills.js';
import Skills from '../sections/Skills.jsx';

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

  it('renders Skills section with proper heading hierarchy, decorative icons, and semantic lists', () => {
    const { container } = render(<Skills />);

    const section = container.querySelector('#skills');
    expect(section).toBeTruthy();
    expect(section.getAttribute('aria-labelledby')).toBe('skills-heading');
    expect(screen.getByRole('heading', { level: 2, name: 'Tech Stack' })).toBeTruthy();

    const decorativeIcons = container.querySelectorAll('.skill-card-icon[aria-hidden="true"]');
    expect(decorativeIcons).toHaveLength(6);

    for (const category of SKILL_CATEGORIES) {
      expect(screen.getByRole('heading', { level: 3, name: category.title })).toBeTruthy();
      expect(screen.getByRole('list', { name: `${category.title} technologies` })).toBeTruthy();
      for (const tech of category.items) {
        expect(screen.getByText(tech)).toBeTruthy();
      }
    }
  });

  it('guards gracefully when a category has no items', () => {
    render(<Skills categories={[{ id: 'empty', title: 'Empty Category', iconKey: 'layout', items: [] }]} />);
    expect(screen.getByRole('heading', { level: 3, name: 'Empty Category' })).toBeTruthy();
    expect(screen.queryByRole('list', { name: 'Empty Category technologies' })).toBeNull();
  });

  it('integrates Skills into App while preserving remaining section landmarks', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: 'Tech Stack' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Authentication and Security' })).toBeTruthy();

    for (const id of ['hero', 'about', 'skills', 'projects', 'journey', 'contact']) {
      expect(container.querySelector(`#${id}`)).toBeTruthy();
    }
  });
});
