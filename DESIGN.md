# DESIGN: Hashels Enterprises Website

The visual design spec. It sits with [PRD.md](PRD.md) (what the site does) and [TECH.md](TECH.md) (how it's built), and replaces the placeholder colours and fonts in TECH §4.

**Reference:** an editorial "bento" landing page. It uses a light page inside a rounded frame, a huge centred headline that mixes a bold sans with a serif italic, small tilted "sticker" cards set into the headline, an orange pill CTA, and a row of soft-coloured cards with large radii. We borrow the **style**, not the reference's brand, images or wording. All content comes from [Hashels Website Content.md](Hashels%20Website%20Content.md).

---

## 1. Design principles

1. **Editorial, not corporate.** The typography does the work: big type, a mix of sans and serif italic, and few images.
2. **One loud colour.** Orange is the only bright colour and is used for actions. Everything else is ink, greys and soft pastels.
3. **Bento cards.** Content sits in rounded tiles of different sizes and tints, like a grid of boxes.
4. **Playful details, kept small.** A few tilted stickers and an avatar stack add life. Never more than 2 or 3 per screen.
5. **Calm.** No gradients, glows, glassmorphism, emoji icons or pulsing elements.

## 2. Layout frame

```
┌──────────────────────── page bg: slate ────────────────────────┐
│  ┌──────────────── frame: off-white, radius 32 ─────────────┐  │
│  │  header                                                  │  │
│  │  hero (centred headline)                                 │  │
│  │  bento row (3 cards)                                     │  │
│  │  …sections…                                              │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

- **Page background:** `--color-paper` at every width. The owner removed the slate surround, so ignore the slate frame, its token and the outer radius elsewhere in this document.
- **Frame:** `--color-paper`, `border-radius: 32px`, max width 1200 px, inner padding 56 px on desktop and 20 px on mobile.
- **Mobile (< 1024 px):** the frame goes full-bleed with no slate border and no outer radius.
- **Grid:** 12 columns, 24 px gutters. Bento cards span 4 / 4 / 4 on desktop, 6 / 6 / 12 on tablet and 12 on mobile.
- **Section spacing:** 120 px between sections on desktop, 72 px on mobile.

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `--color-slate` | `#5F6177` | Page background outside the frame |
| `--color-paper` | `#F4F4F2` | Frame background |
| `--color-white` | `#FFFFFF` | Stickers, chips, form fields |
| `--color-ink` | `#1E1E1E` | Headlines, body text, dark buttons, dark section |
| `--color-ink-muted` | `#5A5A5A` | Secondary text (7:1 on paper) |
| `--color-accent` | `#CF4517` | **All orange text and button fills**: CTAs, "orange words" (white text on it ≈ 4.6:1 AA) |
| `--color-accent-bright` | `#F26430` | Decoration only (dots, underline strokes, hover ring). **Never** for text |
| `--color-card-mist` | `#D9DBE0` | Cool grey card |
| `--color-card-lilac` | `#AEAAEB` | Lavender card |
| `--color-card-sand` | `#C4B7B3` | Warm taupe card (behind photos) |
| `--color-card-sage` | `#C9D4C5` | Extra pastel for the services grid |
| `--color-line` | `#1E1E1E` at 12 % | Hairlines and outlined pills |

**Rules**
- Each screen uses at most three card tints.
- Text on every card is `--color-ink`. Ink on lilac is ≈ 8:1, which passes.
- The bright orange `#F26430` fails contrast for text (≈ 3.2:1 on white), which is why text uses `--color-accent`.

## 4. Typography

Two free fonts, self-hosted via Fontsource.

| Role | Font | Notes |
|---|---|---|
| **Sans** (UI, body, bold headline words) | **Plus Jakarta Sans** Variable, 400–800 | Geometric, tight, close to the reference |
| **Serif italic** (accent words only) | **Instrument Serif** Italic | The elegant italic used for "Revolutionise" in the reference |

**Type scale** (fluid with `clamp()`):

| Token | Size (mobile → desktop) | Weight / style | Line height | Tracking |
|---|---|---|---|---|
| `display` | 48 → 112 px | Sans 700 + Serif italic 400 | 0.95 | −0.03 em |
| `h2` | 36 → 64 px | Sans 700 + Serif italic | 1.0 | −0.02 em |
| `h3` | 22 → 28 px | Sans 700 | 1.15 | −0.01 em |
| `stat` | 64 → 96 px | Serif italic | 0.9 | −0.02 em |
| `body-lg` | 18 → 20 px | Sans 400 | 1.55 | 0 |
| `body` | 16 px | Sans 400 | 1.6 | 0 |
| `label` | 13 px | Sans 600, UPPERCASE | 1 | +0.04 em |

**The mixing rule:** in each big heading, set **one or two words** in serif italic and the rest in bold sans. Never a whole sentence in italic.

## 5. Components

### 5.1 Header
```
[H] HASHELS        ABOUT   SERVICES   PARTNERS   CONTACT        [ TALK TO US ]
```
- **Logo:** a monogram "H" mark plus the wordmark "HASHELS" in Sans 800 (placeholder until a real logo exists).
- **Nav links:** `label` style, ink colour; underline in `--color-accent-bright` on hover and for the active section.
- **CTA:** orange pill (§5.3).
- The reference's dark-mode toggle is **dropped**, because the PRD doesn't need it.
- **Mobile:** the logo, the CTA, and a 44 px round ink button with a menu icon that opens a full-screen paper sheet.

### 5.2 Hero
```
                One relationship. Multiple solutions.          ← label, muted

            Business. Finance.   (SINCE 2019)(●)(●)(●)         ← "Business" serif italic
          Travel. [✈ ENQUIRE]  for every need,                 ← tilted sticker
                 solved under one roof.                        ← "one roof" serif italic

     Hashels connects individuals and businesses with …        ← body-lg, max 60ch

            [ EXPLORE OUR SERVICES ]   ( Contact Hashels )
```
- **Headline:** keep the PRD's H1 "Business. Finance. Travel. Solutions." If it's too short for the layout, the version above is an option that needs the owner's approval. Centred, `display` size.
- **Sticker card:** a white card, 96 × 104 px, radius 20, rotated −6°, soft shadow (§6). It holds a Lucide icon (`plane` or `mouse-pointer-2`) above a `label`, for example "ENQUIRE". It sits **inside** the headline line as an inline-block and links to #contact. It's hidden below 640 px.
- **Avatar stack** (top-right of the headline): an ink circle with "2019" in white, plus 2–3 overlapping 56 px circles. Use real photos (owner or team) if available; otherwise use the partners' initials on pastel tints. Each circle has a 3 px paper-coloured ring.
- **CTAs:** a primary orange pill and a secondary outline pill.

### 5.3 Buttons and pills
| Variant | Style |
|---|---|
| **Primary** | bg `--color-accent`, white text, `label` type, height 48, padding 0 28, radius 999 |
| **Secondary** | transparent, 1.5 px ink border, ink text, same size |
| **Dark** | bg ink, white text, with an icon on the left (the reference's "▶ Tutorials" pill) |
| **Chip** | 1.5 px ink outline, radius 999, height 36, Sans 500 15 px, with a small two-dot glyph on the left (the reference's "Community" chip) |
| **Icon button** | 44 px ink circle with a white `arrow-up-right` icon (top-right corner of cards) |

- **Hover:** primary darkens 8 %; secondary fills with ink and switches to white text.
- **Focus:** a 2 px `--color-accent-bright` outline with a 3 px offset.
- **Press:** `scale(0.98)`.

### 5.4 Bento card
- Radius 28, padding 28, minimum height 300 px on desktop, no border, no shadow.
- Tinted background from §3.
- **Top row:** a chip or title on the left, and a small meta label (`/ 2019`) or icon button on the right.
- **Bottom:** the main content is anchored to the bottom of the card, as in the reference.

### 5.5 Stickers
- Small white tiles, 64–96 px, radius 16–20, rotated between −8° and +8°, with the §6 shadow.
- Each holds a single Lucide icon at 28 px, in ink.
- Use at most 2 per card and 1 in the hero.

## 6. Effects
| Token | Value |
|---|---|
| `--shadow-sticker` | `0 8px 24px rgb(30 30 30 / 0.12)` |
| `--radius-frame` | 32px |
| `--radius-card` | 28px |
| `--radius-sticker` | 20px |
| `--radius-pill` | 999px |

No other shadows. Cards are flat.

## 7. Page sections

### 7.1 Bento row (directly under the hero)
| Card | Tint | Content |
|---|---|---|
| **1: One contact** | mist | Chip "Why Hashels" with meta `/ 2019`. Bottom: **ONE POINT OF CONTACT** (Sans 800, uppercase, h3) and, on the next line in accent, **MULTIPLE SOLUTIONS**. Two stickers: `plane` and `shield-check` |
| **2: Network** | lilac | Title "Partner Network" (h3). Top-right: a huge serif-italic **8+** stat with a small `arrow-up-right`. Bottom: a row of five stacked-block columns, one per service area, with a tooltip-style white bubble on the tallest reading "5 service areas". This is decoration only: `aria-hidden`, with the meaning given in the visible text |
| **3: Talk to us** | sand | A photo of Harishankar Sreekumar (proprietor), cut out or on a plain background. Top-left: two pager dots; top-right: an icon button linking to #contact. Bottom-right: a dark pill "▶ Talk to Hari" linking to `tel:` or WhatsApp. **No photo yet → use the card with a large `phone` icon and the text "Talk to Hari"** |

### 7.2 "What can we help you with?"
- Heading `h2` with "help" in serif italic.
- Six **chips** in a wrapping row, each with an icon: Flight Booking (`plane`), Benefit Valuation (`calculator`), Investments (`trending-up`), Insurance (`shield-check`), Research (`search`), Business Support (`briefcase`).
- Clicking a chip scrolls to #contact and selects that service in the form (TECH §5).

### 7.3 About and Why Hashels
- **Two columns:** left, `h2` "A *trusted* connection to the solutions you need."; right, the about paragraph in `body-lg`.
- **Below:** four mini bento cards (span 3 each, all white) with a `check` icon in an ink circle, a title in Sans 700 and one line of text.

### 7.4 Services ("Solutions under *one roof*.")
- **Bento grid of 5:** Travel (span 4, mist), Benefit Valuation (span 8, lilac), Investments (span 8, sand), Insurance (span 4, sage), Marketing & Research (span 12, mist, with the items in a horizontal row).
- **Each card:** icon sticker top-left, icon button top-right (pre-fills the enquiry), h3 title, one-line description, then sub-services as plain chips.
- The regulatory note sits under the grid in `body` muted text with an `info` icon.

### 7.5 Partners ("Strong partnerships. *More* solutions.")
- The eight partner names as large outline chips (Sans 600, 18 px) in a wrapping, centred cloud. Use logos only with permission (PRD P-2).
- The parent company line sits below in `label` style: `PARENT COMPANY · ELLIPSIS RESEARCH AND BUSINESS SOLUTIONS PVT LTD`.

### 7.6 Contact ("How can we *help* you?")
- **A dark section:** an ink-coloured bento card spanning the full width (radius 28), with white text, which mirrors the dark pills.
- **Left (span 5):** `h2`, intro text, then three rows separated by hairlines: Proprietor, Enquiry and Address, each with a white icon button (`phone`, `mail`, `map-pin`).
- **Right (span 7):** the form on a white card with radius 24 inside the dark card. Fields are 52 px tall, radius 14, with a 1.5 px `--color-line` border that turns ink on focus. Labels sit above the fields. The submit button is a primary orange pill at full width.

### 7.7 Footer
- On paper. A large "HASHELS" wordmark across the full width in Sans 800, ink at 6 % opacity, as decoration.
- Below it, in `label` muted text: the Udyam number, "Since 26 Sep 2019", the © line, and the Privacy and Disclaimer links.

### 7.8 WhatsApp button
- A 56 px ink circle fixed bottom-right with a white WhatsApp glyph. It doesn't need to be orange, and it shouldn't compete with the CTA.

## 8. Icons
- **Lucide only:** 1.75 px stroke; 20 px inline, 28 px in stickers. Always paired with visible text, or given an `aria-label`.
- **No emojis** (this replaces the ✈ 📊 💰 🛡 🔎 in the content file).

## 9. Motion
| Element | Motion |
|---|---|
| Hero headline | Words fade up (opacity 0 → 1, y 16 → 0), 40 ms stagger, 600 ms, `cubic-bezier(.2,.7,.2,1)` |
| Stickers | Settle from rotate 0° to their final tilt on load; on hover, tilt +3° and lift 2 px |
| Bento cards | Fade up on scroll into view, once |
| Buttons | 150 ms colour and transform transitions |

Everything is turned off under `prefers-reduced-motion: reduce`. No looping animations.

## 10. Imagery
- **Real photos preferred:** the proprietor and the office. Shoot them on a plain wall so they can sit on the sand card.
- **No stock "business handshake" photos and no AI-generated people.** Without photos, the design works with type, icons and stickers.

## 11. Responsive summary
| Breakpoint | Changes |
|---|---|
| ≥ 1280 | As specified |
| 1024–1279 | Display type 88 px; services grid stays 12-col |
| 640–1023 | No slate frame; bento cards go 6 / 6 / 12; services cards go 6 / 6 / 6 / 6 / 12; nav collapses |
| < 640 | Single column; hero sticker hidden; avatar stack moves below the headline; display type 48 px; chips scroll horizontally |

## 12. Tailwind v4 tokens

Drop this into `src/styles/global.css`. It replaces TECH §4.

```css
@import "tailwindcss";

@theme {
  --color-slate: #5F6177;
  --color-paper: #F4F4F2;
  --color-ink: #1E1E1E;
  --color-ink-muted: #5A5A5A;
  --color-accent: #CF4517;
  --color-accent-bright: #F26430;
  --color-card-mist: #D9DBE0;
  --color-card-lilac: #AEAAEB;
  --color-card-sand: #C4B7B3;
  --color-card-sage: #C9D4C5;

  --font-sans: "Plus Jakarta Sans Variable", system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;

  --radius-frame: 32px;
  --radius-card: 28px;
  --radius-sticker: 20px;

  --shadow-sticker: 0 8px 24px rgb(30 30 30 / 0.12);
}
```

Usage example for a mixed headline:
```html
<h1 class="font-sans font-bold text-[clamp(3rem,8vw,7rem)] leading-[.95] tracking-[-.03em] text-center">
  <em class="font-serif font-normal">Business.</em> Finance. Travel. <em class="font-serif font-normal">Solutions.</em>
</h1>
```

## 13. Open design questions
1. **Logo:** is there one? Until then, the "H" monogram is a placeholder.
2. **Proprietor photo for bento card 3:** available, or use the icon fallback?
3. **Hero headline:** keep the four-word H1, or use the longer mixed version in §5.2?
