import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import App from '../App.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { PROJECTS } from '../data/projects.js';
import Projects from '../sections/Projects.jsx';

function createStorageMock() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

describe('Projects Showcase & ProjectCard', () => {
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

  it('defines the three projects and their verified links and images', () => {
    expect(PROJECTS.map((p) => p.name)).toEqual(['TodoFlow', 'Kapeniulit', 'Velora']);

    for (const project of PROJECTS) {
      expect(project.image === null || (typeof project.image === 'string' && project.image.trim().length > 0)).toBe(true);
      expect(project.githubUrl === null || (typeof project.githubUrl === 'string' && project.githubUrl.trim().length > 0)).toBe(true);
      expect(project.liveUrl === null || (typeof project.liveUrl === 'string' && project.liveUrl.trim().length > 0)).toBe(true);
    }

  });

  it('renders every project directly with the updated section subtitle and no filter bar', () => {
    render(<Projects />);

    expect(screen.getByText('Selected web applications and frontend builds.')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'TodoFlow' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Kapeniulit' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Velora' })).toBeTruthy();
    expect(document.querySelector('.filter-bar')).toBeNull();
    expect(document.querySelectorAll('.project-card')).toHaveLength(3);
  });

  it('renders dual CTAs with safe fallbacks when null and external attributes when verified', () => {
    const { rerender } = render(<ProjectCard project={PROJECTS[0]} />);

    const todoImg = screen.getByRole('img', { name: 'TodoFlow' });
    expect(todoImg.getAttribute('src')).toBe('./public/TodoFlow.png');
    expect(screen.getByText('JWT')).toBeTruthy();

    const fallbackLive = screen.getByRole('link', { name: 'Live deployment for TodoFlow' });
    expect(fallbackLive.getAttribute('href')).toBe('#');
    expect(fallbackLive.getAttribute('aria-disabled')).toBe('true');

    const fallbackGh = screen.getByRole('link', { name: 'GitHub repository for TodoFlow' });
    expect(fallbackGh.getAttribute('href')).toBe('#');
    expect(fallbackGh.getAttribute('aria-disabled')).toBe('true');

    rerender(
      <ProjectCard
        project={{
          id: 'sample',
          name: 'Sample App',
          category: 'Full-Stack',
          description: 'Sample description.',
          techStack: ['React', 'Node.js'],
          keyFeatures: [],
          challenges: null,
          image: '/sample.png',
          imageAlt: 'Sample screenshot',
          githubUrl: 'https://github.com/roswellcruz/sample',
          liveUrl: 'https://sample.example.com',
        }}
      />
    );

    const img = screen.getByRole('img', { name: 'Sample screenshot' });
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(screen.getByText('React')).toBeTruthy();
    expect(screen.getByText('01')).toBeTruthy();

    const ghLink = screen.getByRole('link', { name: 'GitHub repository for Sample App' });
    expect(ghLink.getAttribute('target')).toBe('_blank');
    expect(ghLink.getAttribute('rel')).toBe('noopener noreferrer');

    const liveLink = screen.getByRole('link', { name: 'Live deployment for Sample App' });
    expect(liveLink.getAttribute('target')).toBe('_blank');
    expect(liveLink.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('integrates Projects into App while preserving remaining section landmarks', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'TodoFlow' })).toBeTruthy();

    for (const id of ['hero', 'about', 'skills', 'projects', 'journey', 'contact']) {
      expect(container.querySelector(`#${id}`)).toBeTruthy();
    }
  });
});
