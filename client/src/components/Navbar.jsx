import { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Download,
  FolderGit2,
  Handshake,
  Home,
  Layers,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export const NAV_LINKS = [
  { href: '#hero', label: 'Home', icon: Home },
  { href: '#about', label: 'About', icon: User },
  { href: '#skills', label: 'Skills', icon: Layers },
  { href: '#projects', label: 'Projects', icon: FolderGit2 },
  { href: '#partners', label: 'Partners', icon: Handshake },
  { href: '#journey', label: 'Journey', icon: Compass },
  { href: '#contact', label: 'Contact', icon: Mail },
];

/**
 * Geometric RC monogram SVG mark in gold/yellow accent.
 */
function BrandMonogram() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="16,2 28,9 28,23 16,30 4,23 4,9"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="var(--accent-muted)"
      />
      <text
        x="16"
        y="19.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11"
        fontWeight="800"
        fontFamily="var(--font-mono)"
      >
        RC
      </text>
    </svg>
  );
}

/**
 * Sticky glassmorphism navigation header with RC monogram, Lucide icon nav links,
 * scroll-spy active section highlighting, Download CV pill, theme toggle, and mobile drawer.
 */
function Navbar({ theme, onToggle }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#hero');
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <a href="#hero" className="navbar-brand" onClick={closeMenu} aria-label="Roswell Cruz">
          <span className="navbar-brand-mark" aria-hidden="true">
            <BrandMonogram />
          </span>
          <span className="navbar-brand-text">
            <span className="navbar-brand-name">Roswell Cruz</span>
            <span className="navbar-brand-role">Full-Stack Developer</span>
          </span>
        </a>

        <nav aria-label="Primary">
          <ul className="navbar-links">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeHash === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`navbar-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a
            href="/roswell-cv.pdf"
            download="Roswell-Cruz-CV.pdf"
            className="navbar-cv-btn"
          >
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <ThemeToggle theme={theme} onToggle={onToggle} />

          <button
            ref={menuButtonRef}
            type="button"
            className="navbar-menu-btn"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div id="mobile-nav-drawer" className="mobile-drawer" hidden={!isMenuOpen}>
        <nav aria-label="Mobile navigation" className="container">
          <ul className="mobile-drawer-links">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.href}>
                  <a href={link.href} className="mobile-drawer-link" onClick={closeMenu} style={{ gap: '0.5rem' }}>
                    <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/roswell-cv.pdf"
                download="Roswell-Cruz-CV.pdf"
                className="mobile-drawer-link"
                onClick={closeMenu}
                style={{ gap: '0.5rem', color: 'var(--accent-text)' }}
              >
                <Download size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
