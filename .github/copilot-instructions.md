# Copilot Instructions — DarylJohnTadeo Portfolio

This is a personal portfolio SPA for Daryl John Tadeo, a Full Stack Developer based in the Philippines.
It is built with React 19, Vite, and Tailwind CSS 3.4, hosted on Netlify at https://daryltadeo.netlify.app/.

## Project Structure

Everything lives in a single component: `src/components/Portfolio.jsx`.
There are no routes, no sub-components, and no state management library — it is one long JSX file.
`src/main.jsx` mounts `<Portfolio />` into `#root`. `src/App.jsx` is unused.
`index.html` contains all SEO meta tags, Open Graph tags, JSON-LD structured data, and the GA4 snippet.

## Build and Dev

```
npm install       # install dependencies
npm run dev       # start Vite dev server at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview production build locally
```

Netlify deploys automatically from GitHub on push to main. Build command: `npm run build`, publish dir: `dist`.
`netlify.toml` at the root handles SPA redirects.

## Design System

- Background: `bg-slate-900`, Cards: `bg-slate-800`, Header/Footer: `bg-slate-950`
- Accent: purple — `text-purple-400`, `border-purple-500`, `bg-purple-600 hover:bg-purple-700`
- Text: white headings, `text-slate-300` body, `text-slate-400` muted
- Buttons in hero use `rounded-full px-6 py-3 hover:scale-105 transition-all duration-300`
- No `text-center` on form sections — always use `text-left` on form wrappers

## Key Data Locations in Portfolio.jsx

- **Skills** — `const skills = { languages, frontend, backend, cloud, aiTools }`
- **Experience** — `const experiences = [...]` — each entry has `title`, `company`, `period`, `type`, `highlights[]`
- **Projects** — `const projects = [...]` — see below
- **Hero buttons** — order is: View Resume → Upwork → GitHub → LinkedIn
- **Contact form** — uses Web3Forms with `access_key: '9d2f6699-80d4-4345-bbe9-b78ece5a9513'`
- **JSON-LD / sameAs** — in `index.html`, update if social links change

## Adding a New Project

Add an object to `const projects` in `Portfolio.jsx`, **before** the "More Projects Coming Soon" entry:

```js
{
  title: 'App Name',
  tech: ['React 19', 'Vite', 'Tailwind CSS'],
  description: 'One sentence.',
  features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'],
  demoLink: 'https://[app].netlify.app/',
  codeLink: 'https://github.com/Tadxss/[Repo]'
}
```

For concept projects not yet live, add `isConcept: true`, `landingLink: 'https://...'`, and set `demoLink: '#'`, `codeLink: '#'`.

## Social & Identity Links

- Upwork: `https://www.upwork.com/freelancers/~01f8efa6454f0250af`
- GitHub: `https://github.com/Tadxss`
- LinkedIn: `https://www.linkedin.com/in/daryljohntadeo/`
- Portfolio URL: `https://daryltadeo.netlify.app/`
- GA4 ID: `G-P1898N6HT7`

## Sub-App Ecosystem

The portfolio references these live sub-apps (all React 19 + Vite + Tailwind, hosted on Netlify):
- KeyboardTesterPro → `https://keyboardtesterpro.netlify.app/`
- PasswordGeneratorPro → `https://dt-passwordgeneratorpro.netlify.app/`
- PdfToBase64 → `https://pdftobase64.netlify.app/`
- CaseWatch Landing → `https://dt-casewatch.netlify.app/`

For the full cross-project design system reference, see `COPILOT.md` in the repo root.
