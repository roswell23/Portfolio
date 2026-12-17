import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  Folder,
  Mail,
  Star,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/profile.js';

const HERO_STATS = [
  { value: '4+', label: 'Projects Built', icon: Folder },
  { value: '100%', label: 'Dedication', icon: Star },
  { value: 'Always', label: 'Learning', icon: Zap },
];

/**
 * Editorial Black & Gold/Yellow Hero section (ADR-006):
 * Left column with availability pill, glowing name + blinking cursor, CTAs, and 3-column stats bar;
 * Right column with a vertical editorial portrait card and a clean fallback frame.
 */
function Hero({ profile = PROFILE }) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="hero" className="section hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-status-pill hero-animate">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>Available for Opportunities</span>
            </div>

            <h1 id="hero-heading" className="hero-headline hero-animate hero-delay-1">
              <span className="hero-headline-intro">Hi, I&apos;m</span>
              <span className="hero-headline-name">
                {profile.name}
                <span className="hero-cursor" aria-hidden="true">
                  |
                </span>
              </span>
            </h1>

            <p className="hero-subheadline hero-animate hero-delay-2">
              {profile.title} —{' '}
              <span className="hero-subheadline-muted">
                Building responsive, user-focused web experiences.
              </span>
            </p>

            <p className="hero-summary hero-animate hero-delay-2">
              I craft modern and performant web applications with clean code and great design.
            </p>

            <div className="hero-actions hero-animate hero-delay-3">
              <a href="#projects" className="btn btn-primary hero-primary-pill">
                <Code2 size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>View My Projects</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="hero-cta-arrow"
                  aria-hidden="true"
                />
              </a>

              <a href="#contact" className="btn hero-outline-pill">
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-stats-row hero-animate hero-delay-4" aria-label="Portfolio highlights">
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="hero-stat-item">
                    <div className="hero-stat-value-row">
                      <Icon size={15} strokeWidth={1.75} className="hero-stat-icon" aria-hidden="true" />
                      <span className="hero-stat-value">{stat.value}</span>
                    </div>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hero-portrait-stage hero-animate hero-delay-2">
            {!portraitError ? (
              <img
                src="/34.jpg"
                alt={profile.name}
                className="hero-portrait-img"
                onError={() => setPortraitError(true)}
              />
            ) : (
              <div className="hero-portrait-fallback" role="img" aria-label={`${profile.name} portrait placeholder`}>
                <div className="hero-portrait-avatar">
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.5rem' }}>
                    RC
                  </span>
                </div>
                <span className="hero-portrait-label">ROSWELL CRUZ // FULL-STACK DEV</span>
              </div>
            )}

            <div className="hero-portrait-fade" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
