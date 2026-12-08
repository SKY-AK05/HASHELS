// Server only. The browser uses native HTML validation with the same limits.
import { z } from 'zod';
import { PHONE_PATTERN, SERVICE_OPTIONS } from '../content/site.ts';

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(new RegExp(`^(?:${PHONE_PATTERN})$`), 'Enter a valid Indian mobile number'),
  email: z.string().trim().pipe(z.email().max(120)).or(z.literal('')).optional(),
  service: z.enum(SERVICE_OPTIONS),
  // Browsers submit CRLF but maxlength counts a newline as one character.
  message: z.string().overwrite((s) => s.replace(/\r\n/g, '\n')).trim().max(2000).optional(),
  consent: z.literal('on'),
  'cf-turnstile-response': z.string().min(1),
});
