# PRD: Hashels Enterprises Website

| | |
|---|---|
| **Product** | Marketing website for Hashels Enterprises |
| **Source content** | [Hashels Website Content.md](Hashels%20Website%20Content.md) |
| **Status** | Draft v1 |
| **Date** | 8 Dec 2026 |
| **Owner** | Harishankar Sreekumar (Proprietor) |

---

## 1. Summary

Hashels Enterprises (Nerul, Navi Mumbai; in business since 26 Sep 2019; Udyam MH-33-0314604) is a single point of contact for travel, employee-benefit valuation, investments, insurance, marketing and research, and business support. Regulated products are delivered through partner organizations.

The website must explain what Hashels does, build trust through its registration details and partner network, and turn visitors into enquiries by phone, email, WhatsApp or the contact form.

## 2. Goals and non-goals

### Goals
1. **Generate enquiries.** Every section leads to a contact action.
2. **Explain the services clearly.** A visitor should understand the five service areas within about 10 seconds.
3. **Build credibility.** Show the year established, the Udyam registration, the partner network and the parent company.
4. **Work well on mobile.** Most Indian SME and retail traffic is mobile.
5. **Be easy to find.** Rank for local searches such as "flight booking Nerul", "gratuity valuation Navi Mumbai" and "insurance advisor Navi Mumbai".

### Non-goals (v1)
- Online flight search or booking engine
- Online purchase of insurance or investment products, or payment collection
- Client login, portal or dashboard
- Blog or CMS (possible in v2)
- Multiple languages (possible in v2: Hindi or Marathi)

## 3. Target audience

| Persona | Needs | Main services |
|---|---|---|
| **Individual / family** | Book flights, buy health, life or vehicle insurance, invest savings | Travel, Insurance, Investments |
| **Salaried professional / HNI** | FDs, mutual funds, AIFs, wealth solutions | Investments |
| **SME owner** | Gratuity and leave-encashment valuation, social media, design, market research | Benefit Valuation, Marketing & Research |
| **Corporate HR / finance** | Actuarial valuation reports for gratuity, leave and pension; corporate travel | Benefit Valuation, Travel |

## 4. Information architecture

A **single-page site** with anchor navigation, plus small legal pages.

```
/ (Home, one page)
├── #hero
├── #help        "What can we help you with?" quick links
├── #about       About and Why Hashels
├── #services    5 service cards
├── #partners    Partner network and parent company
└── #contact     Enquiry form and contact details
/privacy         Privacy Policy
/disclaimer      Disclaimer (regulated products)
/404
```

**Header nav:** About · Services · Partners · Contact · **Talk to Us** (primary button)
**Top bar:** "Hashels Enterprises · Established 2019 · Nerul, Navi Mumbai, Maharashtra"

## 5. Functional requirements

### 5.1 Global
| ID | Requirement | Priority |
|---|---|---|
| G-1 | Sticky header with logo and nav; turns into a hamburger menu below 768 px | P0 |
| G-2 | Smooth scroll to sections; the active nav link is highlighted on scroll | P1 |
| G-3 | "Talk to Us" opens the contact section, or `tel:` on mobile | P0 |
| G-4 | Floating WhatsApp button (+91 99206 49307) on every viewport | P1 |
| G-5 | Footer with address, emails, phone, Udyam number, commencement date, © line and legal links | P0 |

### 5.2 Hero
| ID | Requirement | Priority |
|---|---|---|
| H-1 | Eyebrow: "One relationship. Multiple solutions." | P0 |
| H-2 | H1: "Business. Finance. Travel. Solutions." | P0 |
| H-3 | Sub-copy from the content file (section 2) | P0 |
| H-4 | Primary CTA "Explore Our Services" → #services; secondary CTA "Contact Hashels" → #contact | P0 |

### 5.3 "What can we help you with?"
| ID | Requirement | Priority |
|---|---|---|
| Q-1 | Six tiles: Flight Booking, Benefit Valuation, Investments, Insurance, Research, Business Support | P0 |
| Q-2 | Each tile links to its service card **and** pre-selects that service in the enquiry form | P1 |
| Q-3 | Use one consistent icon set (SVG), not emojis. Research and Business Support need different icons | P0 |

### 5.4 About and Why Hashels
| ID | Requirement | Priority |
|---|---|---|
| A-1 | About paragraph (operating since 2019, Udyam Micro Enterprise, expanding partner network) | P0 |
| A-2 | Four value cards: One Point of Contact, Trusted Partner Network, Personalized Assistance, Business + Personal Solutions | P0 |
| A-3 | Trust strip: "Since 2019" · "Udyam Registered" · "8+ Partners" · "5 Service Areas" | P2 |

### 5.5 Services
| ID | Requirement | Priority |
|---|---|---|
| S-1 | Five cards, each with a title, a one-line description, bullet sub-services and an "Enquire" button | P0 |
| S-2 | **Travel:** Domestic, International, Corporate travel assistance | P0 |
| S-3 | **Employee Benefit Valuation:** Gratuity, Leave encashment, Pension | P0 |
| S-4 | **Investments:** FDs, Mutual Funds, AIFs, Wealth & investment solutions, Partner-led products | P0 |
| S-5 | **Insurance:** Life, Health, Vehicle | P0 |
| S-6 | **Marketing & Research Support:** Social Media Campaign, Graphic Designing, Market Research, Business coordination | P0 |
| S-7 | Regulatory note under the grid: "Employee-benefit valuation and regulated financial/insurance products are facilitated through qualified and authorized professionals and partner organizations." | P0 |

### 5.6 Partners
| ID | Requirement | Priority |
|---|---|---|
| P-1 | Partner grid: Pentad Securities, Bajaj Finance, Shriram Finance, Nuvama Wealth, Cover Mitra Insurance Brokers, Digisecure Insurance Broking, Oneclick IT Consultancy, Travel Terminus | P0 |
| P-2 | Show partner names as text by default. Use logos **only** with written permission from each partner | P0 |
| P-3 | Parent-company line: "Parent Company: Ellipsis Research and Business Solutions Pvt Ltd" | P0 |

### 5.7 Contact and enquiry
| ID | Requirement | Priority |
|---|---|---|
| C-1 | Heading "How can we help you?" with the intro copy | P0 |
| C-2 | Enquiry form fields: Name\*, Phone\*, Email, Service of interest\* (dropdown: Flight Booking, Investments, Insurance, Employee Benefit Valuation, Social Media Management, Graphic Designing, Market Research, Other), Message, consent checkbox\* | P0 |
| C-3 | Submissions go to **contact@hashels.com**; the visitor sees a success or error message | P0 |
| C-4 | Spam protection (honeypot field and/or Cloudflare Turnstile), with no visible CAPTCHA friction | P0 |
| C-5 | Contact cards: **Proprietor**, Harishankar Sreekumar, hari@hashels.com, +91-99206-49307; **Enquiry**, contact@hashels.com, with the services listed | P0 |
| C-6 | Address block (B-1404, Neelsidhi Atlantis, Sector 19 A, Nerul East, Navi Mumbai, Maharashtra 400706) with a "Get directions" link to Google Maps | P1 |
| C-7 | Click-to-call (`tel:`), click-to-mail (`mailto:`) and WhatsApp (`wa.me`) links | P0 |

### 5.8 Legal pages
| ID | Requirement | Priority |
|---|---|---|
| L-1 | Privacy Policy covering form data use, in line with India's DPDP Act 2023 | P0 |
| L-2 | Disclaimer: Hashels is not itself the issuer or insurer; mutual fund investments carry market risk; insurance is solicitation through licensed brokers; past performance is not indicative of future results | P0 |

## 6. Non-functional requirements

| Area | Requirement |
|---|---|
| **Performance** | Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO on mobile. LCP < 2.0 s on 4G, CLS < 0.05, total JS < 50 KB |
| **Accessibility** | WCAG 2.2 AA: semantic landmarks, keyboard navigation, visible focus, contrast ≥ 4.5:1, labelled form fields, `prefers-reduced-motion` respected |
| **SEO** | Unique title and meta description, Open Graph/Twitter cards, `LocalBusiness` + `Organization` JSON-LD, sitemap.xml, robots.txt, canonical URL |
| **Browsers** | Latest 2 versions of Chrome, Safari, Edge and Firefox; iOS Safari 15+; Android Chrome |
| **Responsive** | 360 px – 1920 px |
| **Security** | HTTPS only, security headers (CSP, HSTS, X-Frame-Options), no secrets in the client |
| **Privacy** | No third-party trackers before consent; privacy-friendly analytics only |
| **Hosting cost** | ≈ ₹0/month on a free static tier; only the domain is paid |

## 7. Content and brand

- **Content source:** [Hashels Website Content.md](Hashels%20Website%20Content.md), used as written, with these fixes:
  - Use distinct icons for Research and Business Support (both are 🔎 now).
  - Split the "How can we help you?" paragraph into intro, address and CTA.
  - Make the naming consistent: the service card is called "Marketing & Research Support" while the quick tiles say "Research" and "Business Support". Keep the tiles and map both to that card.
- **Tone:** professional, warm, human-led.
- **Visual direction:** see [DESIGN.md](DESIGN.md). Editorial bento layout with a bold sans + serif italic headline mix, an orange accent and pastel cards. *(No logo or brand guide exists yet; see Open Questions.)*

## 8. Success metrics

| Metric | Target (first 3 months) |
|---|---|
| Enquiries (form + WhatsApp + call clicks) | ≥ 20 / month |
| Form conversion rate | ≥ 3 % of sessions |
| Mobile Lighthouse score | ≥ 95 in all categories |
| Google Business Profile linked and indexed | Within 2 weeks of launch |

## 9. Milestones

| # | Milestone | Output |
|---|---|---|
| M1 | PRD + TECH spec approved | This doc and [TECH.md](TECH.md) |
| M2 | Design: wireframe and visual mockup | Approved homepage design |
| M3 | Build: all P0 requirements | Preview URL |
| M4 | QA: content proof, a11y, Lighthouse, form test | QA checklist passed |
| M5 | Launch: domain (hashels.com), DNS, email routing check | Live site |
| M6 | Post-launch: Search Console, Google Business Profile, analytics | Indexed site, first report |

## 10. Open questions

1. **Logo and brand colours.** Is there an existing logo file or colour palette?
2. **Partner logos.** Do we have permission to display partner logos, or should we use text only?
3. **Domain and hosting.** Is `hashels.com` already registered, and where is the DNS and email hosted?
4. **Form destination.** Should enquiries go only to contact@hashels.com, or also to hari@hashels.com or WhatsApp?
5. **Regulatory registrations.** Should any ARN (AMFI), POSP or broker codes be shown with the Investments and Insurance services?
6. **Photography.** Can we use real office or team photos, or should we use illustrations?
