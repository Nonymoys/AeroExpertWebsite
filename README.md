# AeroExpert Consulting Services FZE — Website

Aviation technology consultancy website for AeroExpert Consulting Services FZE, UAE.

**Live site:** https://aeroexpertconsulting.com

---

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn UI
- **Animation:** Motion (Framer Motion v11)
- **SSR:** Express + `renderToString` via `@dr.pogodin/react-helmet`
- **Routing:** React Router v8 (data router)
- **Content layer:** `virtual:content` (inline-editable via Airo canvas)

---

## Getting Started

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build → dist/
npm run type-check # TypeScript check
npm run lint       # ESLint
```

---

## Project Structure

```
src/
├── components/ui/          # shadcn UI components
├── content/
│   ├── pages/              # Per-page JSON content (inline-editable)
│   ├── data/               # Collection JSON content
│   └── site.json           # Site-wide content
├── layouts/
│   ├── parts/
│   │   ├── Header.tsx      # Main navigation (mega-dropdown + mobile drawer)
│   │   └── Footer.tsx      # Site footer
│   └── RootLayout.tsx
├── pages/                  # 36 route pages
│   ├── index.tsx           # Homepage (hero video, service cards, UAE IT section)
│   ├── about.tsx
│   ├── services.tsx
│   ├── insights/           # 8 published articles
│   ├── industries/         # 3 industry landing pages
│   └── airline-tech-stack.tsx  # 69-system tech stack visualisation
├── server/
│   ├── entry.ts            # Express server + API route registration
│   └── api/                # API handlers
├── lib/
│   ├── seo-routes.ts       # Auto-synced sitemap routes (do not hand-edit)
│   └── site-meta.ts        # Business name + summary for /llms.txt
└── styles/globals.css      # Design tokens + Tailwind config
```

---

## Pages & Routes (37 total)

| Route | Page |
|-------|------|
| `/` | Homepage |
| `/about` | About |
| `/services` | All Services |
| `/aviation-technology-consulting` | Aviation Technology Consulting |
| `/commercial-digital-platforms` | Commercial & Digital Platforms |
| `/flight-operations-systems` | Flight Operations & Operational Systems |
| `/flight-data-monitoring` | Flight Data Monitoring |
| `/airport-technology-solutions` | Airport Technology Solutions |
| `/it-infrastructure-cloud` | IT Infrastructure & Cloud |
| `/cybersecurity` | Cybersecurity & IT Governance |
| `/digital-transformation` | Digital Transformation & Analytics |
| `/project-management-office` | Project Management Office |
| `/procurement-advisory` | Procurement Advisory |
| `/passenger-service-system-consulting` | PSS Consulting |
| `/pss-migration-consulting` | PSS Migration Consulting |
| `/departure-control-system-consulting` | DCS Consulting |
| `/airline-revenue-management-consulting` | Revenue Management Consulting |
| `/airline-ndc-one-order-consulting` | NDC / One Order Consulting |
| `/efb-consulting` | EFB Consulting |
| `/airline-occ-consulting` | OCC Consulting |
| `/flight-planning-system-consulting` | Flight Planning System Consulting |
| `/industries` | Industries |
| `/industries/airlines` | Airlines |
| `/industries/regional-airlines` | Regional Airlines |
| `/industries/airports` | Airports |
| `/insights` | Insights Hub (8 published articles) |
| `/insights/how-to-choose-a-passenger-service-system` | Article |
| `/insights/pss-migration-timeline-risks-best-practices` | Article |
| `/insights/efb-implementation-gcaa-approval-uae` | Article |
| `/insights/why-airlines-need-flight-data-monitoring` | Article |
| `/insights/aviation-cybersecurity-uae-regulations-risks-readiness` | Article |
| `/insights/smart-airport-technology-trends-middle-east` | Article |
| `/insights/independent-vs-vendor-aviation-it-procurement` | Article |
| `/insights/airline-digital-transformation-roadmap` | Article |
| `/consulting-approach` | Consulting Approach |
| `/airline-tech-stack` | Airline Tech Stack (69 systems, 52 integrations) |
| `/contact` | Contact |

---

## API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/api/contact/:formName` | Contact form submission → Inbox |
| `POST` | `/api/chatbot/lead` | AI chatbot lead capture |
| `GET` | `/sitemap.xml` | XML sitemap (37 URLs) |
| `GET` | `/robots.txt` | Crawler rules (AI bots explicitly allowed) |
| `GET` | `/llms.txt` | AI discoverability file |

---

## Environment Secrets

Secrets are stored in the Airo secrets vault and injected at runtime via `getSecret()`.
They are **not** in this repository.

| Secret name | Purpose |
|-------------|---------|
| `GOOGLE_SEARCH_CONSOLE_TOKEN_ID` | Google Search Console verification |

To add secrets locally, create a `.env` file (never commit it):

```
GOOGLE_SEARCH_CONSOLE_TOKEN_ID=your_value_here
```

---

## Media Assets

Media files (images, videos, logo) are **not** in this repository. They are served
from the Airo persistent media slot system at runtime.

| Slot URL | Content |
|----------|---------|
| `/airo-assets/videos/hero/background-video` | Hero background video (desktop) |
| `/airo-assets/videos/homepage/promo-video` | Homepage promo video section |
| `/airo-assets/images/logo/horizontal/light` | Site logo (Header) |
| `/airo-assets/images/hero/background` | Mobile hero fallback + video poster |
| `/airo-assets/images/services/aviation-technology-consulting` | Service page image |
| `/airo-assets/images/services/commercial-digital-platforms` | Service page image |
| `/airo-assets/images/services/flight-operations-systems` | Service page image |
| `/airo-assets/images/services/flight-data-monitoring` | Service page image |
| `/airo-assets/images/services/airport-technology-solutions` | Service page image |
| `/airo-assets/images/services/it-infrastructure-cloud` | Service page image |
| `/airo-assets/images/services/cybersecurity` | Service page image |
| `/airo-assets/images/services/digital-transformation` | Service page image |
| `/airo-assets/images/services/project-management-office` | Service page image |
| `/airo-assets/images/services/procurement-advisory` | Service page image |

To swap any image or video, re-upload to the same slot in the Airo media panel —
no code changes required.

---

## Design System

**Colours** (defined in `src/styles/globals.css`):
- Background: near-black `hsl(218 45% 4%)`
- Accent / Primary: `#2d5be3` (blue)
- Header: mid-navy `hsl(222 45% 13%)`

**Fonts:**
- Headings: Space Grotesk (700)
- Body: Inter (400, 500, 600)

**Key CSS classes:**
- `.card-glass` — frosted glass card surface
- `.pill-blue` — small blue eyebrow badge

---

## SEO

- `/sitemap.xml` — 37 URLs, auto-synced from `src/lib/seo-routes.ts`
- `/robots.txt` — explicit `Allow:` for GPTBot, ClaudeBot, PerplexityBot, Bingbot, etc.
- `/llms.txt` — AI discoverability
- Every page has `<Helmet>` with title, meta description, Open Graph, Twitter card, and JSON-LD
- Google Search Console: verified and sitemap submitted
- BreadcrumbList schema on all service, specialist, and article pages
- FAQPage JSON-LD (5 Q&As) on all 18 service pages

---

## Content Pending (owner to supply)

- UAE free zone registered address → update `src/content/site.json`, About Key Facts, and Organization JSON-LD
- Phone / WhatsApp number → same locations
- Founded year → Organization JSON-LD
- Real experience / team content → About page
- 12 draft Insights articles → publish and add routes to `src/routes.tsx` + `src/lib/seo-routes.ts`

---

## Deployment

The production build outputs:
- `dist/client/` — static assets + SSR template
- `dist/server.bundle.mjs` — Express server (SSR + API)

The server is started with:
```bash
node dist/server.bundle.mjs
```

Production runs on Alpine Linux (musl). Native Node addons (bcrypt, sharp, canvas) will
crash — use pure-JS alternatives (bcryptjs, jimp) if needed.
