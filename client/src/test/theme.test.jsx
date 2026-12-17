import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { THEME_STORAGE_KEY, useTheme } from '../hooks/useTheme.js';

function createMatchMediaMock(initialMatches = true) {
  let matches = initialMatches;
  const listeners = new Set();

  const mql = {
    get matches() {
      return matches;
    },
    media: '(prefers-color-scheme: dark)',
    addEventListener: vi.fn((event, cb) => {
      if (event === 'change') {
        listeners.add(cb);
      }
    }),
    removeEventListener: vi.fn((event, cb) => {
      if (event === 'change') {
        listeners.delete(cb);
      }
    }),
    dispatchChange(nextMatches) {
      matches = nextMatches;
      listeners.forEach((cb) => cb({ matches: nextMatches, media: mql.media }));
    },
  };

  return mql;
}

function createStorageMock() {
  let store = {};
  return {
    getItem: (key) => (Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null),
    setItem: (key, value) => {
      store[key] = String(value);
    },
    removeItem: (key) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
}

describe('P1-S2 Theme System', () => {
  let matchMediaMock;
  let storageMock;

  beforeEach(() => {
    storageMock = createStorageMock();
    Object.defineProperty(window, 'localStorage', {
      value: storageMock,
      configurable: true,
      writable: true,
    });
    delete document.documentElement.dataset.theme;
    document.documentElement.style.colorScheme = '';
    matchMediaMock = createMatchMediaMock(true);
    window.matchMedia = vi.fn().mockImplementation(() => matchMediaMock);
  });

  it('includes blocking inline theme bootstrap script in index.html head', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf-8');
    const headMatch = html.match(/<head>[\s\S]*?<\/head>/i);
    expect(headMatch).not.toBeNull();
    expect(headMatch[0]).toContain("localStorage.getItem('theme')");
    expect(headMatch[0]).toContain('prefers-color-scheme: dark');
    expect(headMatch[0]).toContain('document.documentElement.dataset.theme');
  });

  it('initializes from system prefers-color-scheme on first visit when localStorage is empty', () => {
    matchMediaMock = createMatchMediaMock(false);
    window.matchMedia = vi.fn().mockImplementation(() => matchMediaMock);

    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });

  it('prefers stored localStorage theme over system preference', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    matchMediaMock = createMatchMediaMock(true);
    window.matchMedia = vi.fn().mockImplementation(() => matchMediaMock);

    const { result } = renderHook(() => useTheme());

    expect(result.current.theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('updates dataset.theme and localStorage immediately on toggleTheme', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('dark');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('tracks OS prefers-color-scheme changes only when no explicit preference is saved', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('dark');

    act(() => {
      matchMediaMock.dispatchChange(false);
    });
    expect(result.current.theme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');

    // Explicit toggle saves preference in localStorage and stops OS overrides
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    act(() => {
      matchMediaMock.dispatchChange(false);
    });
    expect(result.current.theme).toBe('dark');
  });

  it('renders ThemeToggle with accessible aria-label, aria-pressed, and click handling', () => {
    const handleToggle = vi.fn();
    const { rerender } = render(<ThemeToggle theme="dark" onToggle={handleToggle} />);

    const button = screen.getByRole('button', { name: 'Switch to light theme' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('theme-toggle');

    fireEvent.click(button);
    expect(handleToggle).toHaveBeenCalledTimes(1);

    rerender(<ThemeToggle theme="light" onToggle={handleToggle} />);
    const lightButton = screen.getByRole('button', { name: 'Switch to dark theme' });
    expect(lightButton).toHaveAttribute('aria-pressed', 'false');
  });
});
