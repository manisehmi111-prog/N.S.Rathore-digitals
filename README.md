# N.S.Rathore Digitals — Official Website

**Tagline:** *We Build Brands. We Generate Leads. We Drive Growth.*

This project contains:
1. **Production React + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons** source code (`src/`).
2. **Standalone Browser Preview** (`preview.html`) — open directly in Chrome, Edge, or Firefox with **no Node.js or build step required**.

---

## Quick Preview (No Node.js Required)

Double-click `preview.html` (or open it in your browser) to experience the full interactive one-page website immediately.

---

## Running & Building the React + TypeScript App

Once **Node.js (v18+)** is installed:

```bash
npm install
npm run dev      # Start local development server
npm run build    # Type-check with tsc and build production bundle into dist/
npm run preview  # Preview the production build locally
```

---

## Configuring Your Contact Info & Form Integration

All business contact placeholders and form settings live in a single config file:

- React app: `src/config/siteConfig.ts`
- Standalone preview: `SITE_CONFIG` near the top of `<script>` in `preview.html`

Update:
- `contact.emailPlaceholder` — Your live business email
- `contact.phonePlaceholder` & `contact.phoneHref` — Your business phone number
- `contact.whatsappNumber` — Digits with country code (e.g. `919876543210`)
- `formIntegration.endpoint` — Your FormSubmit AJAX URL (`https://formsubmit.co/ajax/you@domain.com`) or Formspree endpoint (`https://formspree.io/f/yourFormId`)
- `socialLinks` — Your Instagram, LinkedIn, Facebook, X, and YouTube URLs

---

## Editing Portfolio & Testimonials

- Portfolio placeholders and testimonial placeholders are stored in `src/data/agencyData.ts` (and mirrored in `preview.html`).
- Replace the sample placeholder titles, client placeholders, and review placeholders with your verified projects and real client testimonials when ready.
