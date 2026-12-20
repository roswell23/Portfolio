import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Preloader, {
  PRELOADER_DISPLAY_MS,
  PRELOADER_FADE_MS,
  PRELOADER_STORAGE_KEY,
} from '../components/Preloader.jsx';

function mockMatchMedia(reduced = false) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)' ? reduced : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('Preloader (FEAT-006)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.sessionStorage.clear();
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    window.sessionStorage.clear();
  });

  it('renders the RC hexagon mark with accessible loading status on first visit', () => {
    render(<Preloader />);

    const status = screen.getByRole('status', { name: 'Loading' });
    expect(status).toBeInTheDocument();
    expect(status).toHaveTextContent('RC');
    expect(status.querySelector('.preloader-hexagon-trace')).toBeInTheDocument();
    expect(status.querySelector('.preloader-hexagon-bg')).toBeInTheDocument();
    expect(status.textContent.trim()).toBe('RC');
  });

  it('fades out after 2500ms and unmounts after the 300ms fade transition', () => {
    expect(PRELOADER_DISPLAY_MS).toBe(2500);
    expect(PRELOADER_FADE_MS).toBe(300);

    render(<Preloader />);

    const status = screen.getByRole('status', { name: 'Loading' });
    expect(status).not.toHaveClass('is-fading');

    act(() => {
      vi.advanceTimersByTime(PRELOADER_DISPLAY_MS - 1);
    });
    expect(screen.getByRole('status', { name: 'Loading' })).not.toHaveClass('is-fading');

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole('status', { name: 'Loading' })).toHaveClass('is-fading');

    act(() => {
      vi.advanceTimersByTime(PRELOADER_FADE_MS);
    });
    expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument();
  });

  it('plays once per session using sessionStorage', () => {
    const first = render(<Preloader />);
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
    expect(window.sessionStorage.getItem(PRELOADER_STORAGE_KEY)).toBe('1');
    first.unmount();

    render(<Preloader />);
    expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument();
  });

  it('renders gracefully if sessionStorage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage blocked');
    });

    render(<Preloader />);
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
  });

  it('skips rendering when prefers-reduced-motion is reduce', () => {
    mockMatchMedia(true);

    render(<Preloader />);
    expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument();
  });
});
