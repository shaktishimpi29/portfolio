# Shaktiprasad Shimpi — Portfolio

A single-page personal portfolio built with **React + Vite**. Dark, minimal
"quant terminal" aesthetic: one teal accent, editorial serif headings, mono
data labels. Fully responsive, accessible, and zero-config to deploy on Vercel.

All content comes from the resume — nothing is invented. A few links are left as
clear placeholders (see "Edit your content" below).

---

## 1. Run it locally

You need **Node.js 18+**.

```bash
npm install      # install dependencies
npm run dev      # start the dev server  → http://localhost:5173
```

Build for production / preview the build:

```bash
npm run build    # outputs to /dist
npm run preview  # serve the production build locally
```

---

## 2. Edit your content (one file)

Everything the site shows lives in **`src/data/content.js`**. Open it and edit
the plain objects — no component code needed.

### Placeholders to replace
The resume says projects are "code available on request," so there are no public
repo or demo URLs yet. Until you add them, the project cards show muted
`Code — soon` / `Live — soon` chips.

In `src/data/content.js`, find each project and replace the `'PLACEHOLDER'`
strings with real URLs:

```js
{
  title: 'Options Strategy Backtester',
  // ...
  code: 'https://github.com/shaktishimpi29/options-backtester', // ← your repo
  live: 'https://your-demo-url.com',                            // ← your demo
}
```

For the published article, paste the QuantInsti article URL into its `live` field.

### Add a downloadable résumé (optional)
1. Drop a PDF into the **`public/`** folder, e.g. `public/Shaktiprasad_Shimpi_Resume.pdf`
2. In `content.js`, set `resumeUrl: '/Shaktiprasad_Shimpi_Resume.pdf'`

### Re-theme in 30 seconds
All colors, fonts, spacing, and radii are CSS variables at the top of
**`src/index.css`** (`:root { ... }`). Change `--accent`, `--bg`, or the
`--font-*` values to restyle the entire site. For a maroon & gold look, for
example: `--accent: #C8A24B;` `--bg: #1A0E12;`.

---

## 3. Deploy free on Vercel

### Option A — GitHub + Vercel (recommended, auto-deploys on every push)
1. Create a new GitHub repo and push this project:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/shaktishimpi29/portfolio.git
   git push -u origin main
   ```
2. Go to **https://vercel.com** → sign in with GitHub → **Add New… → Project**.
3. Import the `portfolio` repo. Vercel auto-detects Vite:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. You'll get a live URL like
   `https://portfolio-shaktishimpi29.vercel.app`.
5. (Optional) Add a custom domain under **Settings → Domains**.

Every future `git push` to `main` redeploys automatically.

### Option B — Vercel CLI (no GitHub needed)
```bash
npm i -g vercel
vercel        # follow prompts; accept the detected Vite settings
vercel --prod # promote to production
```

---

## 4. Add the live site to LinkedIn

Once you have your Vercel URL, surface it in three places on your profile:

### As a Project
1. Profile → **Add profile section → Recommended → Add projects**.
2. **Project name:** Personal Portfolio — Quant & Trading Technology
3. **Project URL:** paste your Vercel link.
4. **Description:** "Single-page portfolio showcasing my quant projects,
   trading practice, and 20 years of technology program delivery. Built with
   React + Vite."
5. Associate it with a role (e.g., your IBM position or "Independent Trader")
   and add the skills it demonstrates (Python, React, etc.).

### In the Featured section
1. Profile → **Add profile section → Recommended → Add featured**.
2. Choose **Add a link** → paste your Vercel URL.
3. LinkedIn auto-pulls the page title and description (already set in
   `index.html`) into a rich preview card pinned near the top of your profile.

### In Contact info
1. Profile → **Contact info** (pencil icon) → **Website**.
2. Add your Vercel URL and pick the type **Portfolio**.

> Tip: also add the same URL to the **website** field of your GitHub profile
> (`github.com/shaktishimpi29`) so it's linked everywhere.

---

## Project structure

```
portfolio/
├─ index.html                 # entry, fonts, meta/OG tags
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ main.jsx                # React mount
│  ├─ App.jsx                 # composes all sections
│  ├─ index.css               # design system (CSS variables) + all styles
│  ├─ data/
│  │  └─ content.js           # ← ALL your content lives here
│  ├─ hooks/
│  │  └─ useReveal.js         # scroll-in animations
│  └─ components/
│     ├─ Navbar.jsx  Hero.jsx  About.jsx  Skills.jsx
│     ├─ Projects.jsx  Experience.jsx  Credentials.jsx
│     ├─ Contact.jsx  Footer.jsx  icons.jsx
├─ package.json
└─ vite.config.js
```

Built with React 18 + Vite 5.
