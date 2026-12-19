import { afterEach, describe, expect, it, vi } from 'vitest';
import { isValidSupabaseConfig } from '../lib/supabase.js';

describe('supabase client configuration', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('rejects missing or whitespace-only environment values', () => {
    expect(isValidSupabaseConfig(undefined, undefined)).toBe(false);
    expect(isValidSupabaseConfig('', 'real-anon-key')).toBe(false);
    expect(isValidSupabaseConfig('https://example.supabase.co', '   ')).toBe(false);
  });

  it('rejects .env.example placeholder values', () => {
    expect(
      isValidSupabaseConfig('https://your-project-ref.supabase.co', 'your-supabase-anon-key')
    ).toBe(false);
    expect(
      isValidSupabaseConfig('https://your-project-ref.supabase.co', 'real-anon-key')
    ).toBe(false);
    expect(
      isValidSupabaseConfig('https://example.supabase.co', 'your-supabase-anon-key')
    ).toBe(false);
  });

  it('accepts valid non-placeholder Supabase URL and anon key', () => {
    expect(
      isValidSupabaseConfig('https://example.supabase.co', 'real-anon-key')
    ).toBe(true);
  });

  it('sets isSupabaseConfigured to false and throws clear error for placeholders', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://your-project-ref.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'your-supabase-anon-key');
    vi.resetModules();

    const mod = await import('../lib/supabase.js');
    expect(mod.isSupabaseConfigured).toBe(false);
    expect(mod.supabase).toBeNull();
    await expect(
      mod.submitContactMessage({
        name: 'Test User',
        email: 'test@example.com',
        message: 'Hello',
      })
    ).rejects.toThrow('Contact service is not configured yet. Please reach out via email directly.');
  });

  it('sets isSupabaseConfigured to true when valid env values are provided', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'real-anon-key');
    vi.resetModules();

    const mod = await import('../lib/supabase.js');
    expect(mod.isSupabaseConfigured).toBe(true);
    expect(mod.supabase).not.toBeNull();
  });
});
