# Hitendra Kale — Developer Portfolio

A modern, premium, single-page portfolio built with **React (Vite)**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, and **Lenis**. Dark-first with an optional light theme, fully responsive, SEO-optimized, and animated end to end.

> Design language inspired by Apple, Linear, Vercel & Stripe — glassmorphism, gradient lighting, and micro-interactions throughout.

---

## ✨ Features

- **Cinematic hero** — animated intro, typing role effect, mouse-parallax photo, floating tech chips, and a tech marquee.
- **Rich sections** — About (+ strengths), animated Stats counters, categorized Skills with progress bars, an Experience timeline, Education, Projects (featured + grid with 3D tilt), and Achievements.
- **Motion everywhere** — scroll reveals, staggered entrances, magnetic buttons, spotlight/tilt cards, a morphing gradient-mesh background, floating particles, and smooth page transitions.
- **Delightful UX extras** — custom animated cursor, scroll-progress bar, active-section navbar highlight, ⌘K command palette, theme switcher, copy-email button, back-to-top, an intro loading screen, and a custom 404 page.
- **Smooth scrolling** — Lenis, synced with GSAP ScrollTrigger.
- **Contact form** — inline validation with EmailJS integration (graceful `mailto:` fallback when unconfigured).
- **Production-ready** — code-splitting, lazy-loaded sections, self-hosted variable fonts, semantic HTML, Open Graph + JSON-LD SEO, `robots.txt`, `sitemap.xml`, and a web manifest.
- **Accessible** — keyboard-friendly, respects `prefers-reduced-motion`, focus-visible styles, and reduced-motion fallbacks.

---

## 🛠 Tech Stack

| Area      | Tools                                                |
| --------- | ---------------------------------------------------- |
| Framework | React 19 + Vite 8                                    |
| Styling   | Tailwind CSS v4 (CSS-first config)                   |
| Animation | Framer Motion, GSAP (ScrollTrigger)                  |
| Scrolling | Lenis                                                |
| Icons     | react-icons                                          |
| Routing   | React Router                                         |
| Email     | @emailjs/browser                                     |
| Fonts     | Inter, Sora, JetBrains Mono (`@fontsource-variable`) |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

---

## 🔑 Environment Variables (Contact form)

The contact form uses [EmailJS](https://www.emailjs.com/). Copy `.env.example` to `.env` and fill in your keys:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Your EmailJS template should reference these variables: `from_name`, `reply_to`, `message`.

> **Without keys**, the form still works — it falls back to opening the visitor's email client with a pre-filled message.

---

## 📂 Project Structure

```
src/
├─ assets/                 # local images
├─ components/
│  ├─ animations/          # Reveal, TextReveal, TypingText, GradientMesh, Particles, GridBackground
│  ├─ layout/              # Navbar, Footer, Cursor, ScrollProgress, LoadingScreen, ThemeToggle,
│  │                       #   CommandPalette, BackToTop, Section, Seo
│  ├─ sections/            # Hero, About, Stats, Skills, Experience, Education, Projects,
│  │                       #   Achievements, Contact
│  └─ ui/                  # Button, GlassCard, SpotlightCard, TiltCard, SectionHeading,
│                          #   Counter, ProgressBar, Marquee, Badge, Chip
├─ context/                # ThemeProvider, SmoothScrollProvider (+ contexts)
├─ hooks/                  # useTheme, useLenis, useMagnetic, useMousePosition, useScrollSpy, …
├─ data/                   # ⭐ ALL CONTENT lives here (edit these files)
├─ constants/              # site.js (SEO metadata)
├─ pages/                  # Home, NotFound
├─ styles/                 # index.css (Tailwind theme + globals)
├─ utils/                  # cn, motion presets
├─ App.jsx
└─ main.jsx
```

---

## ✏️ Editing Your Content

All content is **data-driven** — you rarely need to touch component code. Edit the files in [`src/data/`](src/data/):

| File              | What it controls                                      |
| ----------------- | ----------------------------------------------------- |
| `profile.js`      | Name, title, roles (typing), summary, About narrative |
| `socials.js`      | Social links + handles                                |
| `navigation.js`   | Navbar links (must match section ids)                 |
| `experience.js`   | Work-history timeline                                 |
| `skills.js`       | Skill categories, levels & icons                      |
| `projects.js`     | Project cards                                          |
| `education.js`    | Education entries                                      |
| `achievements.js` | Certifications & honors                               |
| `stats.js`        | Animated counter metrics                              |

Site-wide SEO metadata lives in [`src/constants/site.js`](src/constants/site.js).

---

## 📸 Add Your Photo, Résumé & Screenshots

Drop these files into the **`public/`** folder (they're referenced by path — no import needed):

- `public/profile.jpg` — your professional photo (an elegant "HK" monogram shows until added).
- `public/Hitendra_Kale_Resume.pdf` — your résumé PDF (the Download button links here).
- `public/projects/jobify.png` — a screenshot for the Jobify card (a mock preview shows until added).

---

## ✅ Before You Deploy — Checklist

Search the codebase for `TODO` to find everything that needs your input:

- [ ] Add `public/profile.jpg` and `public/Hitendra_Kale_Resume.pdf`
- [ ] Update social URLs in `src/data/socials.js` (GitHub, LinkedIn, LeetCode, HackerRank)
- [ ] Add real GitHub / live-demo links in `src/data/projects.js`
- [ ] Replace the two placeholder projects with your real work
- [ ] Set your domain in `src/constants/site.js`, `public/robots.txt`, `public/sitemap.xml`
- [ ] (Optional) Configure EmailJS keys in `.env`
- [ ] (Optional) Export a 1200×630 PNG `og-image` for the best social previews

---

## 🎨 Customizing the Look

- **Colors & theme** — edit the CSS variables at the top of [`src/styles/index.css`](src/styles/index.css) (`--primary`, `--secondary`, `--tertiary`, backgrounds, etc.). Both dark and light palettes are defined there.
- **Fonts** — swap the `@fontsource-variable` imports and the `--font-*` tokens.
- **Animations** — reusable keyframes and `--animate-*` utilities live in the same stylesheet; Framer variants are in [`src/utils/motion.js`](src/utils/motion.js).

---

## ☁️ Deployment

Works out of the box on **Vercel**, **Netlify**, or any static host.

- `vercel.json` and `public/_redirects` are included so client-side routing (and the custom 404) work correctly.
- Build command: `npm run build` · Output directory: `dist`

---

## 📄 License

Personal portfolio — free for Hitendra Kale to use and modify.

Built with ❤️ using React, Tailwind CSS & Framer Motion.
