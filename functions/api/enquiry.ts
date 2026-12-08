import { z } from 'zod';
import { enquirySchema } from '../../src/lib/enquiry-schema.ts';

interface Env {
  RESEND_API_KEY: string;
  TURNSTILE_SECRET_KEY: string;
  ENQUIRY_TO?: string;
}

const json = (body: object, status = 200) => Response.json(body, { status });
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function onRequestPost({ request, env }: { request: Request; env: Env }): Promise<Response> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false }, 400);
  }

  // Honeypot first: bots get a success response and nothing else happens.
  if (form.get('company_website')) return json({ ok: true });

  const parsed = enquirySchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return json({ ok: false, errors: z.flattenError(parsed.error).fieldErrors }, 400);
  const data = parsed.data;

  try {
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY ?? '',
        response: data['cf-turnstile-response'],
        remoteip: request.headers.get('CF-Connecting-IP') ?? '',
      }),
    });
    const outcome = (await verify.json()) as { success?: boolean };
    if (!outcome.success) return json({ ok: false }, 403);

    const rows: [string, string][] = [
      ['Name', data.name],
      ['Phone', data.phone],
      ['Email', data.email || '-'],
      ['Service', data.service],
      ['Message', data.message || '-'],
    ];
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Hashels Website <no-reply@hashels.com>',
        to: env.ENQUIRY_TO || 'contact@hashels.com',
        reply_to: data.email || undefined,
        subject: `New enquiry: ${data.service} from ${data.name.replace(/\s+/g, ' ')}`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
        html: `<table>${rows
          .map(([k, v]) => `<tr><th align="left">${k}</th><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
          .join('')}</table>`,
      }),
    });
    if (!sent.ok) {
      console.error('Resend failed', sent.status, await sent.text());
      return json({ ok: false }, 502);
    }
  } catch (error) {
    console.error('Enquiry upstream error', error);
    return json({ ok: false }, 502);
  }

  return json({ ok: true });
}
