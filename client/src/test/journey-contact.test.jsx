import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '../App.jsx';
import { JOURNEY_MILESTONES } from '../data/journey.js';
import { submitContactMessage } from '../lib/supabase.js';
import Contact from '../sections/Contact.jsx';
import Journey from '../sections/Journey.jsx';

vi.mock('../lib/supabase.js', () => ({
  isSupabaseConfigured: true,
  supabase: null,
  submitContactMessage: vi.fn(),
}));

function createStorageMock() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

describe('P2-S4 / FEAT-001 Development Journey & Contact Sections', () => {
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
    vi.clearAllMocks();
  });

  it('renders Interactive Milestone Switcher with Present active badge, tech badges, and tab switching', () => {
    render(<Journey />);

    expect(screen.getByRole('heading', { level: 2, name: 'Development Journey' })).toBeTruthy();
    expect(JOURNEY_MILESTONES.length).toBe(4);

    const tabs = screen.getAllByRole('tab');
    expect(tabs.length).toBe(4);

    const presentMilestone = JOURNEY_MILESTONES.find((m) => m.isCurrent);
    expect(presentMilestone).toBeTruthy();
    expect(presentMilestone.period).toBe('Present');

    const presentTab = screen.getByRole('tab', { name: /Present/i });
    expect(presentTab.getAttribute('aria-selected')).toBe('true');

    expect(screen.getByRole('heading', { level: 3, name: presentMilestone.title })).toBeTruthy();
    expect(screen.getByText(presentMilestone.summary)).toBeTruthy();
    for (const tech of presentMilestone.techs) {
      expect(screen.getByText(tech)).toBeTruthy();
    }

    const foundationMilestone = JOURNEY_MILESTONES[0];
    const foundationTab = screen.getByRole('tab', { name: new RegExp(foundationMilestone.period, 'i') });
    fireEvent.click(foundationTab);

    expect(foundationTab.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('heading', { level: 3, name: foundationMilestone.title })).toBeTruthy();
    expect(screen.getByText(foundationMilestone.summary)).toBeTruthy();
    for (const tech of foundationMilestone.techs) {
      expect(screen.getByText(tech)).toBeTruthy();
    }
  });

  it('renders Email, Facebook, Instagram, and GitHub fallbacks when profiles are unverified', () => {
    render(<Contact />);

    expect(screen.getByRole('heading', { level: 2, name: 'Get in Touch' })).toBeTruthy();
    expect(screen.queryByText(/src\/data\/socialLinks\.js/i)).toBeNull();

    const emailIconLink = screen.getByRole('link', { name: 'Send email' });
    expect(emailIconLink.getAttribute('href')).toBe('#contact-name');

    for (const label of ['Facebook', 'Instagram', 'GitHub']) {
      const profileLink = screen.getByRole('link', { name: label });
      expect(profileLink.getAttribute('href')).toBe('#');
      expect(profileLink.getAttribute('aria-disabled')).toBe('true');
    }
  });

  it('renders Get in Touch 2-col top + 3-card bottom layout, Copy Email feedback, and form submission', async () => {
    render(<Contact />);

    expect(screen.getByRole('heading', { level: 2, name: 'Get in Touch' })).toBeTruthy();
    expect(screen.getByText('Replies within 24 hours')).toBeTruthy();
    expect(screen.getByText('Available for freelance & full-time roles')).toBeTruthy();
    expect(screen.getByText('Direct collaboration — no middlemen')).toBeTruthy();

    expect(screen.getByRole('heading', { level: 3, name: 'Email Me' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Schedule a Call' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Location' })).toBeTruthy();
    expect(screen.getByText('General Trias, PH (UTC+8)')).toBeTruthy();

    const copyBtn = screen.getByRole('button', { name: /Copy Email/i });
    fireEvent.click(copyBtn);
    expect(await screen.findByRole('button', { name: /Copied!/i })).toBeTruthy();

    submitContactMessage.mockResolvedValueOnce({ ok: true, emailSent: true });

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Alex' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello!' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(submitContactMessage).toHaveBeenCalledWith({
        name: 'Alex',
        email: 'alex@example.com',
        message: 'Hello!',
      });
      expect(screen.getByRole('status').textContent).toContain('Thanks for reaching out!');
    });
  });

  it('shows accessible error feedback and preserves form values when submission fails', async () => {
    submitContactMessage.mockRejectedValueOnce(new Error('Network unavailable'));

    render(<Contact />);

    const nameInput = screen.getByLabelText('Name');
    const emailInput = screen.getByLabelText('Email');
    const messageInput = screen.getByLabelText('Message');

    fireEvent.change(nameInput, { target: { value: 'Alex' } });
    fireEvent.change(emailInput, { target: { value: 'alex@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Important inquiry' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent).toContain('Network unavailable');
    });

    expect(nameInput.value).toBe('Alex');
    expect(emailInput.value).toBe('alex@example.com');
    expect(messageInput.value).toBe('Important inquiry');
  });

  it('rejects whitespace-only inputs without calling submitContactMessage', () => {
    render(<Contact />);

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: '   ' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: '   ' } });
    fireEvent.submit(document.getElementById('contact-form'));

    expect(submitContactMessage).not.toHaveBeenCalled();
    expect(screen.getByRole('alert').textContent).toContain('Please fill out your name, email, and message.');
  });

  it('renders mailto and verified social links with safe external attributes when provided', () => {
    render(
      <Contact
        email="roswell@example.com"
        socialLinks={[
          { id: 'github', label: 'GitHub', url: 'https://github.com/roswellcruz', iconKey: 'github' },
          { id: 'facebook', label: 'Facebook', url: 'https://facebook.com/roswellcruz', iconKey: 'facebook' },
          { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/roswellcruz', iconKey: 'instagram' },
        ]}
      />
    );

    const emailLink = screen.getByRole('link', { name: 'Send email' });
    expect(emailLink.getAttribute('href')).toBe('mailto:roswell@example.com');

    const githubLink = screen.getByRole('link', { name: 'GitHub' });
    expect(githubLink.getAttribute('href')).toBe('https://github.com/roswellcruz');
    expect(githubLink.getAttribute('target')).toBe('_blank');
    expect(githubLink.getAttribute('rel')).toBe('noopener noreferrer');

    for (const [label, url] of [
      ['Facebook', 'https://facebook.com/roswellcruz'],
      ['Instagram', 'https://instagram.com/roswellcruz'],
    ]) {
      const profileLink = screen.getByRole('link', { name: label });
      expect(profileLink.getAttribute('href')).toBe(url);
      expect(profileLink.getAttribute('target')).toBe('_blank');
      expect(profileLink.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  it('renders all six portfolio sections in App without shell placeholders', () => {
    const { container } = render(<App />);

    for (const id of ['hero', 'about', 'skills', 'projects', 'journey', 'contact']) {
      expect(container.querySelector(`#${id}`)).toBeTruthy();
    }

    expect(screen.getByRole('heading', { level: 2, name: 'Development Journey' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Get in Touch' })).toBeTruthy();
  });
});
