# DHARSHINI TAX FINANCIAL CONSULTANCY — React Site

This is a React (Vite) rebuild of the original static HTML site. All original
content, copy, links, phone/WhatsApp numbers, pricing and form fields are
preserved exactly — only the technology and visual polish changed.

## What changed
- Converted the 8 static HTML pages into React Router routes (`src/pages/*`).
- Shared header/footer/WhatsApp button extracted into reusable components.
- All text, prices, and contact details centralized in `src/data/site.js` so
  nothing was retyped or altered.
- Modernized the visual design: refined gradients, soft glow accents, larger
  rounded corners, deeper card shadows, and smoother hover states — while
  keeping the same overall layout and section order as the original.
- Added scroll-reveal and page-transition animations using `framer-motion`
  (fade/slide-in sections, animated mobile menu, animated floating WhatsApp
  button, button hover/tap micro-interactions).
- Contact and Registration forms are now React-controlled and reproduce the
  exact same submit behavior as the original `main.js` (status messages,
  form reset, and the certificate-download disclaimer).

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Project structure

```
src/
  components/   Header, Footer, FloatWhatsApp, Reveal, PageHero, PageTransition
  data/         site.js — all copy, prices, links, contact details
  pages/        Home, About, Services, Courses, Packages, Careers,
                Registration, Contact
  styles/       index.css — global styles
```

## Notes
- The Google Map embed and "Get Directions" link are generated from the same
  address string used elsewhere on the site.
- The certificate download form intentionally does not claim to generate or
  deliver a certificate — this matches the original disclaimer, since no
  backend/database integration was part of the original build.
