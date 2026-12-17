import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function validatePayload(payload: unknown): {
  valid: true;
  data: { name: string; email: string; message: string };
} | {
  valid: false;
  error: string;
} {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, error: 'Invalid request payload.' };
  }

  const raw = payload as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  if (name.length < 1 || name.length > 120) {
    return { valid: false, error: 'Name must be between 1 and 120 characters.' };
  }
  if (email.length < 3 || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { valid: false, error: 'Please provide a valid email address.' };
  }
  if (message.length < 1 || message.length > 5000) {
    return { valid: false, error: 'Message must be between 1 and 5000 characters.' };
  }

  return { valid: true, data: { name, email, message } };
}

async function sendResendNotification(data: {
  name: string;
  email: string;
  message: string;
}): Promise<boolean> {
  const apiKey = Deno.env.get('RESEND_API_KEY');
  const notifyEmail = Deno.env.get('CONTACT_NOTIFY_EMAIL');
  const fromEmail =
    Deno.env.get('RESEND_FROM_EMAIL') || 'Roswell Cruz Portfolio <onboarding@resend.dev>';

  if (!apiKey || !notifyEmail) {
    console.error('Missing Resend configuration secrets (RESEND_API_KEY or CONTACT_NOTIFY_EMAIL).');
    return false;
  }

  const escapedName = escapeHtml(data.name);
  const escapedEmail = escapeHtml(data.email);
  const escapedMessage = escapeHtml(data.message).replaceAll('\n', '<br />');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [notifyEmail],
      reply_to: data.email,
      subject: `New Portfolio Inquiry from ${data.name}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
          <body style="margin:0;padding:28px 12px;background-color:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#fafafa;">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:580px;margin:0 auto;background-color:#111114;border:1px solid #27272a;border-radius:12px;overflow:hidden;">
              <tr>
                <td style="height:4px;background-color:#f59e0b;font-size:0;line-height:0;">&nbsp;</td>
              </tr>
              <tr>
                <td style="padding:28px 28px 20px 28px;border-bottom:1px solid #27272a;">
                  <div style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#27200f;border:1px solid #523b10;color:#fbbf24;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:12px;">
                    Portfolio Inquiry
                  </div>
                  <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:700;color:#fafafa;letter-spacing:-0.02em;">
                    ${escapedName} sent you a message
                  </h1>
                  <p style="margin:6px 0 0 0;font-size:13px;color:#a1a1aa;">
                    Submitted via your portfolio contact form
                  </p>
                </td>
              </tr>
              <tr>
                <td style="padding:24px 28px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#18181b;border:1px solid #27272a;border-radius:8px;margin-bottom:20px;">
                    <tr>
                      <td style="padding:14px 16px;border-bottom:1px solid #27272a;width:96px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#a1a1aa;">
                        From
                      </td>
                      <td style="padding:14px 16px;border-bottom:1px solid #27272a;font-size:14px;font-weight:600;color:#fafafa;">
                        ${escapedName}
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:14px 16px;width:96px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#a1a1aa;">
                        Email
                      </td>
                      <td style="padding:14px 16px;font-size:14px;">
                        <a href="mailto:${escapedEmail}" style="color:#fbbf24;text-decoration:none;font-weight:500;">${escapedEmail}</a>
                      </td>
                    </tr>
                  </table>

                  <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#a1a1aa;margin-bottom:8px;">
                    Message
                  </div>
                  <div style="background-color:#09090b;border:1px solid #27272a;border-left:3px solid #f59e0b;border-radius:8px;padding:18px;font-size:15px;line-height:1.65;color:#e4e4e7;margin-bottom:26px;">
                    ${escapedMessage}
                  </div>

                  <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td align="left">
                        <a href="mailto:${escapedEmail}?subject=${encodeURIComponent(`Re: Portfolio Inquiry from ${data.name}`)}" style="display:inline-block;background-color:#f59e0b;color:#09090b;font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:8px;">
                          Reply to ${escapedName} &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="background-color:#0c0c0e;border-top:1px solid #27272a;padding:14px 28px;font-size:12px;color:#71717a;">
                  Roswell Cruz Portfolio &middot; Saved in Supabase PostgreSQL &middot; Delivered via Resend
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
      text: `New Contact Form Inquiry\n\nName: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Resend API error (${response.status}): ${errorText}`);
    return false;
  }

  return true;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON body.' }, 400);
  }

  const validation = validatePayload(body);
  if (!validation.valid) {
    return jsonResponse({ ok: false, error: validation.error }, 400);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.');
    return jsonResponse({ ok: false, error: 'Server configuration error.' }, 500);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const { error: insertError } = await supabase
    .from('contact_messages')
    .insert({
      name: validation.data.name,
      email: validation.data.email,
      message: validation.data.message,
      status: 'new',
    });

  if (insertError) {
    console.error('Failed to insert contact_messages row:', insertError.message);
    return jsonResponse({ ok: false, error: 'Unable to save your message. Please try again.' }, 500);
  }

  let emailSent = false;
  try {
    emailSent = await sendResendNotification(validation.data);
  } catch (err) {
    console.error('Unexpected error calling Resend API:', err);
  }

  return jsonResponse({ ok: true, emailSent }, 200);
});
