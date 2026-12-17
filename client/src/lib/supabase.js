import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Submits a validated contact inquiry to the `submit-contact` Supabase Edge Function,
 * which persists the row in `public.contact_messages` and triggers the Brevo email notification.
 */
export async function submitContactMessage({ name, email, message }) {
  if (!supabase) {
    throw new Error('Contact service is not configured yet. Please reach out via email directly.');
  }

  const { data, error } = await supabase.functions.invoke('submit-contact', {
    body: {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    },
  });

  if (error) {
    throw new Error(error.message || 'Failed to send message. Please try again.');
  }

  if (data && data.ok === false) {
    throw new Error(data.error || 'Failed to send message. Please try again.');
  }

  return data;
}
