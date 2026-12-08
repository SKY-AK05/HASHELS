# TECH: Hashels Enterprises Website

Technical specification for the requirements in [PRD.md](PRD.md).

> **Changed after this draft:** the site is hosted on BigRock (cPanel). The form posts to `public/api/enquiry.php` with a honeypot only, and `.github/workflows/deploy.yml` tests and deploys it. Ignore the Cloudflare, Turnstile, Resend and Zod parts below.

| | |
|---|---|
| **Status** | Draft v1 |
| **Date** | 8 Dec 2026 |
| **Type** | Static marketing site with one serverless form endpoint |

---

## 1. Stack decision

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro 5** (static output) | Ships no JS by default, so the Lighthouse 95+ and < 50 KB JS targets are easy to hit. Component-based, and a blog can be added later with content collections |
| Language | **TypeScript** (strict) | Type-safe content and form schema |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) | Fast to build, small purged CSS, design tokens live in CSS `@theme` |
| Icons | **Lucide** via `@lucide/astro` (inline SVG) | One consistent icon set that replaces the emojis, with no icon-font overhead |
| Fonts | **Plus Jakarta Sans** (sans) + **Instrument Serif** italic (accent words), self-hosted via `@fontsource-variable/plus-jakarta-sans` and `@fontsource/instrument-serif` | No Google Fonts request (helps privacy and LCP). See [DESIGN.md §4](DESIGN.md) |
| Interactivity | Small vanilla TS scripts (`<script>` in Astro components) | Mobile menu, scroll-spy and form submit only; no framework runtime needed |
| Form backend | **Cloudflare Pages Function** `POST /api/enquiry` → **Resend** email API | Keeps secrets on the server, no third-party form branding, free tier |
| Spam protection | **Cloudflare Turnstile** (invisible) + honeypot field | Meets PRD C-4 without visible CAPTCHA friction |
| Validation | **Zod** (shared client + server schema) | One source of truth for form rules |
| Hosting / CDN | **Cloudflare Pages** | Free, global CDN, preview deploy per branch, native Functions and Turnstile |
| Analytics | **Cloudflare Web Analytics** | Cookieless, so no consent banner is needed |
| Package manager | **pnpm** (npm also works) | |
| Node | **22 LTS** | |

**Rejected alternatives:** Next.js (too much runtime for a one-page site), plain HTML (no components, duplicated markup), WordPress (hosting cost, security upkeep), and Web3Forms/Formspree (third-party branding and dependency; kept as a fallback, §6.4).

## 2. Project structure

```
hashels/
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── wrangler.toml                  # Cloudflare Pages config (Functions, env names)
├── .env.example                   # RESEND_API_KEY=, TURNSTILE_SECRET_KEY=, PUBLIC_TURNSTILE_SITE_KEY=
├── public/
│   ├── favicon.svg
│   ├── og-image.png               # 1200×630
│   ├── robots.txt
│   └── _headers                   # security headers (Cloudflare Pages format)
├── functions/
│   └── api/
│       └── enquiry.ts             # POST handler: validate → Turnstile verify → Resend
├── src/
│   ├── content/
│   │   └── site.ts                # ALL copy from "Hashels Website Content.md", typed
│   ├── lib/
│   │   ├── enquiry-schema.ts      # Zod schema shared by form + function
│   │   └── seo.ts                 # JSON-LD builders
│   ├── styles/
│   │   └── global.css             # Tailwind import + @theme tokens
│   ├── layouts/
│   │   └── BaseLayout.astro       # <head>, SEO, fonts, header, footer, WhatsApp FAB
│   ├── components/
│   │   ├── TopBar.astro
│   │   ├── Header.astro           # nav + mobile menu
│   │   ├── Hero.astro
│   │   ├── QuickHelp.astro        # 6 tiles
│   │   ├── About.astro            # about + 4 "Why Hashels" cards
│   │   ├── Services.astro         # 5 service cards + regulatory note
│   │   ├── ServiceCard.astro
│   │   ├── Partners.astro
│   │   ├── Contact.astro          # form + contact cards + address
│   │   ├── EnquiryForm.astro
│   │   ├── Footer.astro
│   │   └── WhatsAppButton.astro
│   └── pages/
│       ├── index.astro
│       ├── privacy.astro
│       ├── disclaimer.astro
│       └── 404.astro
└── tests/
    └── e2e/home.spec.ts           # Playwright smoke tests
```

## 3. Content model

All copy lives in `src/content/site.ts` and is never hard-coded inside components. A content change is then a single-file edit.

```ts
// src/content/site.ts
export const company = {
  name: 'Hashels Enterprises',
  established: 2019,
  commencementDate: '2019-09-26',
  udyam: 'MH-33-0314604',
  parent: 'Ellipsis Research and Business Solutions Pvt Ltd',
  address: {
    street: 'B-1404, Neelsidhi Atlantis, Sector 19 A, Nerul East',
    locality: 'Navi Mumbai',
    region: 'Maharashtra',
    postalCode: '400706',
    country: 'IN',
  },
  proprietor: { name: 'Harishankar Sreekumar', email: 'hari@hashels.com', phone: '+919920649307' },
  enquiryEmail: 'contact@hashels.com',
} as const;

export type ServiceId = 'travel' | 'valuation' | 'investments' | 'insurance' | 'marketing';

export interface Service {
  id: ServiceId;
  title: string;
  description: string;
  icon: string;          // Lucide icon name
  items: string[];
}

export const services: Service[] = [
  { id: 'travel', title: 'Travel Services', icon: 'plane',
    description: 'Convenient travel assistance with a strong focus on flight bookings.',
    items: ['Domestic flight booking', 'International flight booking', 'Corporate travel assistance'] },
  // valuation, investments, insurance, marketing ... (verbatim from content md)
];

export const quickHelp = [
  { label: 'Flight Booking',     icon: 'plane',          target: 'travel',      formValue: 'Flight Booking' },
  { label: 'Benefit Valuation',  icon: 'calculator',     target: 'valuation',   formValue: 'Employee Benefit Valuation' },
  { label: 'Investments',        icon: 'trending-up',    target: 'investments', formValue: 'Investments' },
  { label: 'Insurance',          icon: 'shield-check',   target: 'insurance',   formValue: 'Insurance' },
  { label: 'Research',           icon: 'search',         target: 'marketing',   formValue: 'Market Research' },
  { label: 'Business Support',   icon: 'briefcase',      target: 'marketing',   formValue: 'Other' },
] as const;

export const partners = [
  'Pentad Securities', 'Bajaj Finance', 'Shriram Finance', 'Nuvama Wealth',
  'Cover Mitra Insurance Brokers', 'Digisecure Insurance Broking',
  'Oneclick IT Consultancy', 'Travel Terminus',
] as const;
```

## 4. Design system

All visual tokens, layout, components and motion are specified in [DESIGN.md](DESIGN.md). Its §12 is the `@theme` block for `src/styles/global.css`.

## 5. Behaviour (client JS)

All scripts are small, deferred and bundled by Astro.

| Script | Where | What it does |
|---|---|---|
| Mobile menu | `Header.astro` | Toggles `aria-expanded`, traps focus, closes on Esc or link click |
| Scroll-spy | `Header.astro` | `IntersectionObserver` on sections, sets `aria-current` on the nav link |
| Pre-select service | `QuickHelp.astro`, `ServiceCard.astro` | Links use `#contact?service=…`; the form reads the value and sets the `<select>` |
| Form submit | `EnquiryForm.astro` | Progressive enhancement: works as a normal POST without JS; with JS, uses `fetch`, inline errors and success state |

## 6. Enquiry form

### 6.1 Schema (shared)

```ts
// src/lib/enquiry-schema.ts
import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'Flight Booking', 'Investments', 'Insurance', 'Employee Benefit Valuation',
  'Social Media Management', 'Graphic Designing', 'Market Research', 'Other',
] as const;

export const enquirySchema = z.object({
  name:    z.string().trim().min(2).max(80),
  phone:   z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/, 'Enter a valid Indian mobile number'),
  email:   z.string().trim().email().max(120).optional().or(z.literal('')),
  service: z.enum(SERVICE_OPTIONS),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal('on'),
  company_website: z.string().max(0),      // honeypot: must be empty
  'cf-turnstile-response': z.string().min(1),
});
```

### 6.2 Endpoint `functions/api/enquiry.ts`

```
POST /api/enquiry   (application/x-www-form-urlencoded | multipart/form-data)

1. Parse form data → enquirySchema.safeParse        → 400 + field errors
2. Honeypot filled?                                  → 200 (silently drop)
3. Verify Turnstile token (siteverify, remoteip)     → 403 on failure
4. Send email via Resend:
     from:     "Hashels Website <no-reply@hashels.com>"
     to:       contact@hashels.com
     reply_to: visitor email (if given)
     subject:  "New enquiry: {service} from {name}"
     body:     plain-text + simple HTML table, all values HTML-escaped
5. Success → 200 {ok:true}  (JS)   |  303 redirect to /#contact?sent=1 (no-JS)
   Resend error → 502 {ok:false}; client shows phone/WhatsApp fallback
```

**Environment variables** (Cloudflare Pages → Settings → Variables; never committed):

| Name | Scope |
|---|---|
| `RESEND_API_KEY` | Secret, server |
| `TURNSTILE_SECRET_KEY` | Secret, server |
| `PUBLIC_TURNSTILE_SITE_KEY` | Public, build-time |
| `ENQUIRY_TO` | Server (default `contact@hashels.com`) |

### 6.3 Email deliverability
- Verify `hashels.com` in Resend: add the SPF, DKIM and DMARC DNS records.
- Rate-limit with a Cloudflare WAF rule: 5 POSTs per minute per IP on `/api/enquiry`.

### 6.4 Fallback
If the Resend setup is blocked, swap the endpoint for **Web3Forms** (`action="https://api.web3forms.com/submit"`). The markup and schema stay the same.

## 7. SEO

- `BaseLayout.astro` takes `title`, `description`, `canonical` and `ogImage` props.
- **Home title:** "Hashels Enterprises | Flight Booking, Insurance, Investments & Gratuity Valuation in Navi Mumbai"
- **JSON-LD** (`src/lib/seo.ts`):
  - `Organization` (name, url, logo, parentOrganization = Ellipsis Research and Business Solutions Pvt Ltd)
  - `ProfessionalService` / `LocalBusiness` (address, telephone, email, foundingDate `2019-09-26`, areaServed "Navi Mumbai", "Mumbai", "India")
  - `OfferCatalog` listing the five services
- `@astrojs/sitemap` generates `sitemap-index.xml`; `robots.txt` points to it.
- Use semantic headings: one `<h1>` on the hero, `<h2>` per section, `<h3>` per service card.

## 8. Security headers (`public/_headers`)

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com; frame-src https://challenges.cloudflare.com; connect-src 'self' https://cloudflareinsights.com; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; form-action 'self'; base-uri 'self'
```

## 9. Accessibility checklist

- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main>`, `<footer>`; a "Skip to content" link.
- Every form field has a `<label>`; errors use `aria-describedby` and an `aria-live="polite"` status region.
- Icons are `aria-hidden="true"` and always appear with visible text.
- Focus ring: 2 px `accent-bright`, offset 3 px, never removed (DESIGN.md §5.3).
- Tap targets ≥ 44 × 44 px; the WhatsApp FAB has `aria-label="Chat on WhatsApp"`.

## 10. Quality and testing

| Check | Tool | Gate |
|---|---|---|
| Types | `astro check` | 0 errors |
| Lint / format | ESLint (`eslint-plugin-astro`) + Prettier | CI |
| E2E smoke | Playwright: nav anchors, mobile menu, form validation, form success (endpoint mocked) | CI |
| Accessibility | `@axe-core/playwright` on `/`, `/privacy`, `/disclaimer` | 0 serious or critical |
| Performance | Lighthouse CI (mobile) | ≥ 95 in all four categories |
| Links | `astro build` + `lychee` | 0 broken links |

## 11. Build and deploy

```bash
pnpm create astro@latest hashels -- --template minimal --typescript strict
pnpm add -D tailwindcss @tailwindcss/vite @astrojs/sitemap @astrojs/check typescript
pnpm add zod @lucide/astro @fontsource-variable/plus-jakarta-sans @fontsource/instrument-serif
pnpm add -D @playwright/test @axe-core/playwright prettier prettier-plugin-astro eslint eslint-plugin-astro
```

| Script | Command |
|---|---|
| `dev` | `astro dev` |
| `build` | `astro check && astro build` |
| `preview` | `wrangler pages dev dist` (runs Functions locally) |
| `test` | `playwright test` |

**Cloudflare Pages settings:** build command `pnpm build`, output `dist`, Node 22. Every branch gets a preview URL; `main` deploys to production.

**Domain:** point `hashels.com` and `www` to Pages, with `www` → apex 301. Keep the existing MX records untouched so mail at `@hashels.com` keeps working.

## 12. Requirement traceability

| PRD | Implemented in |
|---|---|
| G-1 … G-5 | `Header.astro`, `TopBar.astro`, `Footer.astro`, `WhatsAppButton.astro` |
| H-1 … H-4 | `Hero.astro` |
| Q-1 … Q-3 | `QuickHelp.astro`, `site.ts#quickHelp` (Lucide icons) |
| A-1 … A-3 | `About.astro` |
| S-1 … S-7 | `Services.astro`, `ServiceCard.astro`, `site.ts#services` |
| P-1 … P-3 | `Partners.astro`, `site.ts#partners` |
| C-1 … C-7 | `Contact.astro`, `EnquiryForm.astro`, `functions/api/enquiry.ts` |
| L-1, L-2 | `privacy.astro`, `disclaimer.astro` |
| NFRs | §4, §7, §8, §9, §10 |

## 13. Build order

1. Scaffold the project, Tailwind tokens, `BaseLayout`, and the `site.ts` content.
2. Static sections: Hero → QuickHelp → About → Services → Partners → Footer.
3. Header with mobile menu and scroll-spy; WhatsApp FAB.
4. Enquiry form UI and the shared schema; Pages Function with Turnstile and Resend.
5. SEO (meta, JSON-LD, sitemap), legal pages, 404, security headers.
6. Tests, Lighthouse and axe pass; deploy a preview; content proof with the owner.
7. Point the domain and launch.
