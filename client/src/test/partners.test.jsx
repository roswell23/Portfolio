import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Partners from '../sections/Partners.jsx';

describe('Partners section (ADR-005)', () => {
  it('renders the partners heading and a duplicated six-slot marquee', () => {
    render(<Partners />);

    expect(screen.getByText('[ 04 // NETWORK ]')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Trusted Partners & Collaborations', level: 2 })
    ).toBeInTheDocument();

    for (const label of ['Agency', 'Product Team', 'Security & API', 'Startup Venture', 'Open Source', 'UI/UX Collab']) {
      expect(screen.getAllByText(label)).toHaveLength(2);
    }

    expect(document.querySelector('.partners-grid')).toBeNull();
    expect(document.querySelectorAll('.partner-slot-card')).toHaveLength(12);
    expect(document.querySelectorAll('.partner-marquee-group')[1]).toHaveAttribute('aria-hidden', 'true');
    expect(document.querySelector('.partner-marquee')).toHaveAttribute('aria-label', 'Collaboration categories');
  });

  it('renders Open for Agency & Startup Partnerships pill and Become a Partner CTA scrolling to #contact', () => {
    render(<Partners />);

    expect(
      screen.getByText(/Open for Agency & Startup Partnerships/i)
    ).toBeInTheDocument();

    const partnerCta = screen.getByRole('link', { name: /Become a Partner/i });
    expect(partnerCta).toHaveAttribute('href', '#contact');
    expect(partnerCta.parentElement).toHaveClass('mt-10');
    expect(screen.getByRole('heading', { name: 'Interested in collaborating on a product?' })).toBeInTheDocument();
  });
});
