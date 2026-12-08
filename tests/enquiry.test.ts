import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { onRequestPost } from '../functions/api/enquiry.ts';

const env = { RESEND_API_KEY: 'test', TURNSTILE_SECRET_KEY: 'test' };
const valid = {
  name: 'Test Person', phone: '098765 43210', email: '', service: 'Insurance',
  message: '', consent: 'on', company_website: '', 'cf-turnstile-response': 'token',
};

async function post(fields: Record<string, string>, turnstileOk: boolean, resendStatus = 200) {
  const calls: string[] = [];
  mock.method(globalThis, 'fetch', async (url: string) => {
    calls.push(url);
    return Response.json({ success: turnstileOk }, { status: url.includes('api.resend.com') ? resendStatus : 200 });
  });
  const request = new Request('http://localhost/api/enquiry', { method: 'POST', body: new URLSearchParams(fields) });
  const response = await onRequestPost({ request, env });
  mock.restoreAll();
  return { status: response.status, emailed: calls.some((u) => u.includes('api.resend.com')) };
}

test('enquiry endpoint', async () => {
  // Honeypot wins even when every other field is invalid.
  assert.deepEqual(await post({ company_website: 'spam' }, true), { status: 200, emailed: false });
  assert.deepEqual(await post(valid, false), { status: 403, emailed: false });
  assert.deepEqual(await post(valid, true), { status: 200, emailed: true });
  mock.method(console, 'error', () => {});
  assert.deepEqual(await post(valid, true, 422), { status: 502, emailed: true });
});
