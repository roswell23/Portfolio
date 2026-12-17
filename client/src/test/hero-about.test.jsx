import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '../App.jsx';
import { PROFILE } from '../data/profile.js';
import { CONTACT_EMAIL, SOCIAL_LINKS, getVerifiedSocialLinks } from '../data/socialLinks.js';
import About from '../sections/About.jsx';
import Hero from '../sections/Hero.jsx';

function createStorageMock() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

describe('P2-S1 Hero & About Sections + Owner Data Module', () => {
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

  it('omits unverified email and social URLs by default', () => {
    expect(CONTACT_EMAIL).toBeNull();
    expect(SOCIAL_LINKS.every((item) => item.url === null)).toBe(true);
    expect(getVerifiedSocialLinks()).toEqual([]);
  });

  it('renders Hero with single H1, availability pill, CTAs, 3-column stats, and portrait stage with fallback', () => {
    render(<Hero />);

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent).toContain("Hi, I'm");
    expect(headings[0].textContent).toContain('Roswell Cruz');

    expect(screen.getByText('Available for Opportunities')).toBeTruthy();
    expect(screen.getByText(/Full-Stack Developer —/)).toBeTruthy();

    expect(screen.getByRole('link', { name: /View My Projects/i }).getAttribute('href')).toBe('#projects');
    expect(screen.getByRole('link', { name: /Contact Me/i }).getAttribute('href')).toBe('#contact');

    expect(screen.getByText('4+')).toBeTruthy();
    expect(screen.getByText('Projects Built')).toBeTruthy();
    expect(screen.getByText('100%')).toBeTruthy();
    expect(screen.getByText('Dedication')).toBeTruthy();
    expect(screen.getByText('Always')).toBeTruthy();
    expect(screen.getByText('Learning')).toBeTruthy();

    const portrait = screen.getByRole('img', { name: 'Roswell Cruz' });
    expect(portrait.getAttribute('src')).toBe('/34.jpg');

    fireEvent.error(portrait);
    expect(screen.getByRole('img', { name: 'Roswell Cruz portrait placeholder' })).toBeTruthy();
  });

  it('renders About section with terminal, availability, services, PERN strip, process, and CTA', () => {
    render(<About />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Web experiences that look good and work well.' })
    ).toBeTruthy();
    expect(screen.getByText('about.sh')).toBeTruthy();
    expect(screen.getByText('availability.json')).toBeTruthy();
    expect(screen.getByText('Open for projects')).toBeTruthy();
    expect(screen.getByText('Cavite State University–Tanza')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'What I can build for you' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Built with the PERN stack' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: "How we'll work together" })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Let's talk/i }).getAttribute('href')).toBe('#contact');
  });

  it('renders exactly one H1 across the entire App shell', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
