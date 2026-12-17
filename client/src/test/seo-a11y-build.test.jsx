import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import App from '../App.jsx';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..', '..');

function createStorageMock() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

describe('P3-S1 SEO Metadata, Accessibility Polish & Static Production Build', () => {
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

  it('includes complete SEO, OpenGraph, and flash-free theme script in index.html', () => {
    const html = fs.readFileSync(path.join(PROJECT_ROOT, 'index.html'), 'utf8');

    expect(html).toContain('<title>Roswell Cruz | Full-Stack Developer</title>');
    expect(html).toContain('name="description"');
    expect(html).toContain('name="author" content="Roswell Cruz"');
    expect(html).toContain('name="color-scheme" content="dark light"');
    expect(html).toContain('property="og:type" content="website"');
    expect(html).toContain('property="og:title" content="Roswell Cruz | Full-Stack Developer"');
    expect(html).toContain('property="og:description"');
    expect(html).toContain('name="twitter:card" content="summary"');
    expect(html).toContain("window.localStorage.getItem('theme')");
  });

  it('renders semantic landmarks, skip-link, single H1, and sequential heading hierarchy', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('banner')).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeTruthy();
    expect(screen.getByRole('main')).toBeTruthy();
    expect(screen.getByRole('contentinfo')).toBeTruthy();

    const skipLink = screen.getByRole('link', { name: 'Skip to main content' });
    expect(skipLink.getAttribute('href')).toBe('#main-content');

    for (const id of ['hero', 'about', 'skills', 'projects', 'journey', 'contact']) {
      const section = container.querySelector(`section#${id}`);
      expect(section).toBeTruthy();
      expect(section.getAttribute('aria-labelledby')).toBe(`${id}-heading`);
    }

    const headings = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'));
    const h1Count = headings.filter((el) => el.tagName === 'H1').length;
    expect(h1Count).toBe(1);

    let previousLevel = 1;
    for (const heading of headings) {
      const level = Number(heading.tagName.slice(1));
      expect(level).toBeLessThanOrEqual(previousLevel + 1);
      previousLevel = level;
    }
  });

  it('uses zero hardcoded hex or rgb colors outside variables.css', () => {
    const targets = [
      ...listFiles(path.join(PROJECT_ROOT, 'src', 'components')),
      ...listFiles(path.join(PROJECT_ROOT, 'src', 'sections')),
      path.join(PROJECT_ROOT, 'src', 'styles', 'global.css'),
      path.join(PROJECT_ROOT, 'src', 'styles', 'responsive.css'),
    ];

    const hardcodedColorPattern = /#[0-9a-fA-F]{3,8}\b|rgba?\(/;

    for (const filePath of targets) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `Hardcoded color found in ${filePath}`).not.toMatch(hardcodedColorPattern);
    }
  });
});
