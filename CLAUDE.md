# CLAUDE.md — Daryl John Tadeo · Project Blueprint

> Reference for Claude Code (and future AI sessions) when making changes to the Portfolio or any sub-app.
> Keep this file updated whenever a new project, link, or design decision is added.

---

## 1. Overview

Personal portfolio SPA for Daryl John Tadeo, a Full Stack Developer based in the Philippines.
Built with React 19, Vite, and Tailwind CSS 3.4, hosted on Netlify at https://daryljohntadeo.space/ (primary domain, registered via Namecheap with Netlify DNS).

## 2. Project Structure

`src/components/Portfolio.jsx` is a thin orchestrator that assembles one component per page section:
`Sidebar`, `Hero`, `About`, `Experience`, `Skills`, `Projects`, `GithubActivity`, `Contact`, `Footer`,
plus `StructuredData` (JSON-LD) and `ErrorBoundary` (top-level crash fallback, wired in `main.jsx`).
`Sidebar` (`src/components/Sidebar.jsx`) replaced the old fixed top `Navigation` bar — it's a persistent
fixed left column on `lg:` and up (section nav links, social icons, and visitor stats, see §11 "Visitor
stats"), and collapses to a hamburger-triggered overlay drawer with the same content below `lg`. The
section tree is wrapped in a `lg:pl-64` div in `Portfolio.jsx` so content clears the fixed sidebar on
desktop.

Motion (`motion` npm package, i.e. Framer Motion) drives the site's animation: `src/components/Reveal.jsx`
is a shared `motion.div` scroll-reveal wrapper (fade-up on `whileInView`, `viewport={{ once: true }}`,
respects `useReducedMotion()`) used by `About`, `Experience`, `Skills`, `Projects`, `GithubActivity`, and
`Contact`. `Hero.jsx` has its own staggered entrance (`container`/`item` variants). `Sidebar.jsx`'s mobile
drawer uses `AnimatePresence` for its slide-in/backdrop-fade. Project cards (`Projects.jsx`) and skill
group cards (`Skills.jsx`) get a small `whileHover={{ y: ... }}` lift. **Import convention**: this repo's
ESLint config doesn't reliably detect `<motion.div>`-style JSX member-expression usage, so `motion` is
always imported aliased as `Motion` (`import { motion as Motion } from 'motion/react'`) and used as
`<Motion.div>` etc. — follow this pattern in any new file using Framer Motion, or `no-unused-vars` will
false-positive. Tests need `IntersectionObserver` mocked (see `src/test/setup.js`) since jsdom doesn't
implement it and `Reveal`/`whileInView` depend on it.

- `src/data/` — plain data modules consumed by components: `skills.js`, `experiences.js`, `projects.js`
  (also exports `sideProjects`). Edit these to change content; no JSX in this folder.
- `src/lib/` — framework-agnostic functions, one operation per file: `github.js` (fetch + week-grouping
  + dot-color helpers), `contact.js` (`submitContactForm`, reads the Web3Forms key from env),
  `firebase.js` (initializes the Firebase app/Realtime Database from `VITE_FIREBASE_*` env vars), and
  `analytics.js` (view-count transaction + live-viewer presence, see §11 "Visitor stats").
- `src/hooks/` — React hooks that wrap `lib/` functions with state: `useGithubContributions.js`,
  `useSeoMetaTags.js` (the `<head>` meta-tag injection previously inline in `Portfolio.jsx`), and
  `useVisitorStats.js` (wraps `lib/analytics.js`, drives the Footer's view-count/live-viewer badge).
- `src/test/setup.js` — Vitest + Testing Library setup (jest-dom matchers, RTL `cleanup` after each test).
- Tests are colocated next to the file they cover (`Contact.jsx` / `Contact.test.jsx`, `github.js` /
  `github.test.js`), not in a separate `tests/` folder.
- There are no routes and no global state management library — state is local `useState`/`useEffect`
  per component (e.g. `Contact.jsx` owns its own form state, `Navigation.jsx` owns scroll state).
- `src/main.jsx` mounts `<Portfolio />` (wrapped in `ErrorBoundary`) into `#root`. `src/App.jsx` was
  removed as unused scaffold indirection.
- `index.html` contains all SEO meta tags, Open Graph tags, JSON-LD structured data, and the GA4 snippet.

## 3. Build, Dev, and Quality Gates

```
npm install         # install dependencies
npm run dev          # start Vite dev server at http://localhost:5173
npm run build         # production build → dist/
npm run preview       # preview production build locally
npm run lint           # ESLint (flat config), zero warnings expected
npm run check-types     # tsc --noEmit (allowJs, checkJs off — opt-in per file/as files are converted)
npm run format          # Prettier --write over src/**/*.{js,jsx,css}
npm run format:check     # Prettier --check, used in CI
npm test                  # Vitest run (jsdom environment)
```

CI (`.github/workflows/ci.yml`) runs lint → check-types → format:check → test → build on every push/PR to `main`.

Netlify deploys automatically from GitHub on push to main. Build command: `npm run build`, publish dir: `dist`.
`netlify.toml` at the root handles SPA redirects. `dist/` and `.DS_Store` are gitignored — Netlify builds
from source, they should never be committed.

---

## 4. Project Map (All Sub-Apps)

| Project | Local Path | Netlify URL | GitHub |
|---|---|---|---|
| Portfolio | `C:\Users\Daryl\Desktop\DarylJohnTadeo` | https://daryljohntadeo.space/ | https://github.com/Tadxss/DarylJohnTadeo |
| KeyboardTesterPro | `C:\Users\Daryl\Desktop\KeyboardTesterPro` | https://keyboardtesterpro.netlify.app/ | https://github.com/Tadxss/KeyboardTesterPro |
| PasswordGeneratorPro | `C:\Users\Daryl\Desktop\PasswordGeneratorPro` | https://dt-passwordgeneratorpro.netlify.app/ | https://github.com/Tadxss/PasswordGeneratorPro |
| PdfToBase64 | `C:\Users\Daryl\Desktop\PdfToBase64` | https://pdftobase64.netlify.app/ | https://github.com/Tadxss/PdfToBase64 |
| CodeDiff | `C:\Users\Daryl\source\repos\CodeDiff` | https://codedifference.netlify.app/ | https://github.com/Tadxss/CodeDiff |
| CaseWatch Landing | `C:\Users\Daryl\Desktop\CaseWatchLandingPage` | https://dt-casewatch.netlify.app/ | _(no GitHub repo yet)_ |

## 5. Tech Stack (All Sub-Apps)

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **Contact Form**: Web3Forms
- **Hosting**: Netlify (auto-deploy from GitHub)
- **Analytics**: Google Analytics 4

---

## 6. Shared Credentials & Keys

The Web3Forms access key is **not** hardcoded in source or in this file — it's read from
`VITE_WEB3FORMS_ACCESS_KEY` in a local, gitignored `.env` (see `.env.example` for the variable name;
get the actual value from Web3Forms dashboard or a teammate, not from git history).

The visitor-stats feature (see §11 "Visitor stats") reads a Firebase web app config from
`VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_DATABASE_URL`,
`VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID` — same gitignored `.env` convention, values from
the Firebase console (project settings → your web app), not from git history. Firebase Realtime Database
security rules must be set in the console (not in this repo) to allow only `+1` writes to `/stats/viewCount`
and anonymous create/delete of single leaf nodes under `/liveViewers/$id`.

| Service | Value |
|---|---|
| Web3Forms email | `daryltadss.workemail@gmail.com` |
| Google Analytics 4 ID | `G-P1898N6HT7` (shared across all projects) |
| Portfolio canonical URL | `https://daryljohntadeo.space/` |
| Upwork profile | `https://www.upwork.com/freelancers/~01f8efa6454f0250af` |
| GitHub profile | `https://github.com/Tadxss` |
| LinkedIn | `https://www.linkedin.com/in/daryljohntadeo/` |

---

## 7. Design System (Sub-Apps — NOT the Portfolio)

> The palette and component patterns below apply to the sub-app ecosystem (KeyboardTesterPro,
> PasswordGeneratorPro, PdfToBase64, CodeDiff, CaseWatch Landing). The Portfolio itself uses a different,
> custom palette defined in `tailwind.config.js`: `ink` (#0B0D10), `inklight` (#14171B), `inkborder`
> (#262A2F), `bone` (#F2EFE9), `signal` (#FF5A1F), `muted` (#8A8F98), with `Fraunces` for headings and
> `IBM Plex Sans` for body text. Don't apply the slate/purple palette below to Portfolio.jsx.

### Color Palette
```
Background:  bg-slate-900   (#0f172a)
Cards:       bg-slate-800   (#1e293b)
Header/Footer: bg-slate-950  (#020617)
Accent (purple): text-purple-400 / border-purple-500 / bg-purple-600 hover:bg-purple-700
Success:     text-emerald-400 / bg-emerald-500/20
Error:       text-red-400
Muted text:  text-slate-400
Body text:   text-slate-300
Headings:    text-white
```

### Typography
- Labels: `text-sm font-medium text-slate-300`
- Section headings: `text-3xl font-bold text-white`
- Subtext / muted: `text-slate-400 text-sm`

### Buttons
- Primary (purple): `bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl px-6 py-2.5 transition-all`
- Upwork: `bg-green-700 hover:bg-green-600`
- GitHub: `bg-gray-700 hover:bg-gray-600`
- LinkedIn: `bg-blue-600 hover:bg-blue-700`
- Hero buttons shape: `rounded-full px-6 py-3 hover:scale-105 transition-all duration-300`
- No `text-center` on form sections — always use `text-left` on form wrappers

### Form Inputs
```
bg-slate-900 border border-slate-600 rounded-xl px-4 py-2.5
text-white placeholder-slate-500 text-sm
focus:outline-none focus:border-purple-500 transition-colors
```

### Contact Modal Labels (standard pattern — all apps)
```jsx
<label className="block text-sm font-medium text-slate-300 mb-1.5">
  <User className="w-3.5 h-3.5 inline mr-1.5" />Name
</label>
<label className="block text-sm font-medium text-slate-300 mb-1.5">
  <Mail className="w-3.5 h-3.5 inline mr-1.5" />Email
</label>
<label className="block text-sm font-medium text-slate-300 mb-1.5">
  <MessageSquare className="w-3.5 h-3.5 inline mr-1.5" />Message
</label>
```
- Body wrapper must include `text-left` to prevent centering inheritance: `<div className="px-6 py-5 text-left">`

---

## 8. ContactModal Pattern (Sub-Apps)

- **Title**: "Contact the Developer" (with `<Mail>` icon)
- **Accent color**: Purple (`border-purple-500`, `bg-purple-600`)
- **Subject line format**: `{App Name} — Message from ${formData.name}`
  - KeyboardTesterPro: `Keyboard Tester Pro — Message from ${formData.name}`
  - PasswordGeneratorPro: `Password Generator Pro — Message from ${formData.name}`
  - PdfToBase64: `PDF to Base64 — Message from ${formData.name}`
- **Keyboard guard** (required for KeyboardTesterPro — prevents key events while modal is open):
  ```js
  if (showContact) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  ```

---

## 9. Page Layout Pattern (Sub-Apps)

```jsx
// Root: flex column to pin footer
<div className="min-h-screen bg-slate-900 text-white flex flex-col">
  <header className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800">...</header>
  <main className="flex-1">...</main>
  <footer className="bg-slate-950 border-t border-slate-800">...</footer>
</div>
```

### Footer standard copy
```jsx
<p className="text-slate-500 text-xs mt-1">
  Developed by{' '}
  <a href="https://daryljohntadeo.space" target="_blank" rel="noopener noreferrer"
     className="text-purple-400 hover:text-purple-300 transition-colors">
    Daryl John Tadeo
  </a>
</p>
```

### Buy Me a Coffee copy (all apps)
```
"Found this useful? Support the work —"
```
Link: `https://www.buymeacoffee.com/daryljohnt`

---

## 10. SEO Checklist (Per Sub-App)

Each sub-app `index.html` must have:
- `<title>` — descriptive, keyword-rich
- `<meta name="description">` — 150–160 chars
- `<meta name="keywords">`
- `<meta name="robots" content="index, follow">`
- `<link rel="canonical" href="https://[app-url]/">`
- Open Graph: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Twitter Card: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`
- `<script async src="https://www.googletagmanager.com/gtag/js?id=G-P1898N6HT7">` (GA4)
- JSON-LD `WebApplication` schema
- `og:image` → `/og-image.png` (1200×630)

### Sitemap & Robots
- `public/sitemap.xml` — single `<url>` pointing to app root
- `public/robots.txt` — `Allow: /` + `Sitemap:` pointing to sitemap
- `netlify.toml` — required for SPA redirect + Search Console sitemap validation:
  ```toml
  [build]
    command = "npm run build"
    publish = "dist"

  [[redirects]]
    from = "/*"
    to = "/index.html"
    status = 200
  ```

---

## 11. Key Data Locations

Data lives in `src/data/`, not inline in components:
- **Skills** — `src/data/skills.js`: `{ languages, frontend, mobile, backend, cloud, aiTools }`
- **Experience** — `src/data/experiences.js`: array of `{ title, company, period, type, highlights[] }`
  (some entries also have `progression: [...]` for title changes at the same company)
- **Projects** — `src/data/projects.js`: exports `projects` (the two featured cards, currently Votero and
  CaseWatch) and `sideProjects` (the smaller "also shipped" grid: Keyboard Tester, Password Generator,
  PDF ↔ Base64 Converter, JSON Formatter & Beautifier, CodeDiff)
- **Hero buttons** — `src/components/Hero.jsx`, order is: View Resume → GitHub → LinkedIn (no Upwork link)
- **Contact form** — `src/lib/contact.js`, reads the Web3Forms key from `VITE_WEB3FORMS_ACCESS_KEY` (see §6)
- **JSON-LD / sameAs** — `src/components/StructuredData.jsx`, update if social links change
- **Visitor stats** — `src/lib/analytics.js` (Firebase Realtime Database: transaction-based view counter
  at `/stats/viewCount`, presence-based live-viewer count at `/liveViewers` using `onDisconnect`) wrapped
  by `src/hooks/useVisitorStats.js` and rendered inside `src/components/Sidebar.jsx` (bottom of the
  fixed desktop sidebar / mobile drawer, not the Footer). The view
  count increments once per browser session (`sessionStorage` guard); the stats block hides itself on
  `status === 'loading'`/`'error'` so a Firebase outage never breaks the page. Requires the
  `VITE_FIREBASE_*` env vars (see §6).

### Adding a new project
Edit `src/data/projects.js`:
```js
{
  title: 'App Name',
  tech: ['React 19', 'Vite', 'Tailwind CSS'],
  description: 'One sentence description.',
  features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'],
  demoLink: 'https://[app].netlify.app/',
  codeLink: 'https://github.com/Tadxss/[Repo]',
}
```
For concept projects not yet live, add `isConcept: true`, `landingLink: 'https://...'`, and set
`demoLink: '#'`, `codeLink: '#'`. Small solo tools without a full case-study go in `sideProjects` instead
(shape: `title`, `description`, `demoLink`, `codeLink`).

---

## 12. Portfolio — Hero Buttons

```jsx
// View Resume → GitHub → LinkedIn
<a href="/Daryl_Tadeo_Resume.pdf" target="_blank">View Resume</a>
<a href="https://github.com/Tadxss">GitHub</a>
<a href="https://www.linkedin.com/in/daryljohntadeo/">LinkedIn</a>
```
No "Get In Touch" button and no Upwork link in hero — contact is via the Contact section's form.

---

## 13. Sub-App Ecosystem

The portfolio references these live sub-apps (all React 19 + Vite + Tailwind, hosted on Netlify):
- KeyboardTesterPro → `https://keyboardtesterpro.netlify.app/`
- PasswordGeneratorPro → `https://dt-passwordgeneratorpro.netlify.app/`
- PdfToBase64 → `https://pdftobase64.netlify.app/`
- CodeDiff → `https://codedifference.netlify.app/`
- CaseWatch Landing → `https://dt-casewatch.netlify.app/`

---

## 14. Deployment Checklist

When a sub-app is ready to ship:
1. `git add . && git commit -m "feat: [description]" && git push` in the app folder
2. Netlify auto-deploys from the connected GitHub repo
3. Verify the Netlify build log — no errors
4. Submit `https://[app-url]/sitemap.xml` in Google Search Console
5. Update `src/data/projects.js` with live links (see §11)
6. Push Portfolio: `git add . && git commit -m "chore: add [app] to portfolio" && git push`

---

## 15. Known Gaps / Outstanding Tasks

| Item | Status |
|---|---|
| `netlify.toml` missing for **CaseWatchLandingPage** | ⚠️ Needs to be created — SPA redirects will fail without it |
| GitHub repo for **CaseWatch Landing** | ❌ Not created yet — push to GitHub to enable Netlify auto-deploy |
| Search Console verification for **PdfToBase64** | ❌ Add Google verification meta tag to `index.html` once property set up |
| Search Console for **KeyboardTesterPro** | ❌ Resubmit sitemap after `netlify.toml` push |
| Search Console for **Portfolio** | ❌ Resubmit sitemap after `netlify.toml` push |
| `og-image.png` assets | ❌ Physical image files need to be created and placed in each app's `public/` folder |

---

## 16. Node.js Compatibility Note

**Current Node.js version: v20.11.0** — too old for `create-vite@9`.

When creating a new sub-app, **do not** run `npm create vite@latest`.
Instead, manually scaffold: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`.
Then run `npm install` to pull dependencies.
