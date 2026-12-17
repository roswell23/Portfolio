import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../App.jsx';
import Footer from '../components/Footer.jsx';
import Navbar, { NAV_LINKS } from '../components/Navbar.jsx';
import SectionTitle from '../components/SectionTitle.jsx';

function createStorageMock() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

describe('P1-S3 Navigation Shell, SectionTitle & Footer', () => {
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

  it('renders desktop anchor links, brand link, and ThemeToggle in Navbar', () => {
    render(<Navbar theme="dark" onToggle={vi.fn()} />);

    const brand = screen.getByRole('link', { name: 'Roswell Cruz' });
    expect(brand.getAttribute('href')).toBe('#hero');

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    for (const item of NAV_LINKS) {
      const link = within(primaryNav).getByRole('link', { name: item.label });
      expect(link.getAttribute('href')).toBe(item.href);
    }

    const cvLink = screen.getAllByRole('link', { name: /Download CV/i })[0];
    expect(cvLink.getAttribute('href')).toBe('/roswell-cv.pdf');
    expect(cvLink.getAttribute('download')).toBe('Roswell-Cruz-CV.pdf');

    expect(screen.getByRole('button', { name: /switch to light theme/i })).toBeTruthy();
  });

  it('opens mobile drawer, closes on Escape with focus return, and closes on link click', () => {
    render(<Navbar theme="dark" onToggle={vi.fn()} />);

    const menuBtn = screen.getByRole('button', { name: /open navigation menu/i });
    const drawer = document.getElementById('mobile-nav-drawer');
    expect(menuBtn.getAttribute('aria-expanded')).toBe('false');
    expect(drawer.hasAttribute('hidden')).toBe(true);

    fireEvent.click(menuBtn);
    expect(menuBtn.getAttribute('aria-expanded')).toBe('true');
    expect(drawer.hasAttribute('hidden')).toBe(false);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(menuBtn.getAttribute('aria-expanded')).toBe('false');
    expect(drawer.hasAttribute('hidden')).toBe(true);
    expect(document.activeElement).toBe(menuBtn);

    fireEvent.click(menuBtn);
    expect(drawer.hasAttribute('hidden')).toBe(false);

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' });
    fireEvent.click(within(mobileNav).getByRole('link', { name: 'Projects' }));
    expect(drawer.hasAttribute('hidden')).toBe(true);
  });

  it('renders SectionTitle with optional eyebrow and lead without empty nodes when omitted', () => {
    const { container, rerender } = render(
      <SectionTitle eyebrow="01 / About" title="About" lead="Summary copy" titleId="about-heading" />,
    );

    expect(container.querySelector('.section-eyebrow')?.textContent).toBe('01 / About');
    expect(screen.getByRole('heading', { level: 2, name: 'About' }).id).toBe('about-heading');
    expect(container.querySelector('.section-lead')?.textContent).toBe('Summary copy');

    rerender(<SectionTitle title="Minimal" />);
    expect(container.querySelector('.section-eyebrow')).toBeNull();
    expect(container.querySelector('.section-lead')).toBeNull();
  });

  it('renders semantic Footer with attribution and internal anchor links', () => {
    render(<Footer />);
    const footer = screen.getByRole('contentinfo');
    expect(footer.textContent).toContain('Roswell Cruz');
    expect(within(footer).getByRole('link', { name: 'Top' }).getAttribute('href')).toBe('#hero');
    expect(within(footer).getByRole('link', { name: 'Contact' }).getAttribute('href')).toBe('#contact');
  });

  it('renders skip-to-content link and all six section anchor landmarks in App', () => {
    render(<App />);

    const allLinks = screen.getAllByRole('link');
    expect(allLinks[0].textContent).toBe('Skip to main content');
    expect(allLinks[0].getAttribute('href')).toBe('#main-content');

    const main = screen.getByRole('main');
    expect(main.id).toBe('main-content');

    for (const id of ['hero', 'about', 'skills', 'projects', 'journey', 'contact']) {
      expect(main.querySelector(`section#${id}`)).not.toBeNull();
    }
  });
});
