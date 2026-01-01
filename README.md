## EverClean (React)

This is a one-page cleaning company website built with **React + Vite**.

### Local development

```bash
npm install
npm run dev
```

### Production build

Build outputs to `dist/`.

```bash
npm ci
npm run build
```

Preview the production build locally:

```bash
npm run preview:dist
```

### Static deployment

#### Netlify

- **Build command**: `npm run build`
- **Publish directory**: `dist`

#### Vercel

- **Build command**: `npm run build`
- **Output directory**: `dist`

#### GitHub Pages

GitHub Pages serves your site under a subpath like `https://<user>.github.io/<repo>/`.
To make asset URLs work, Vite needs a matching base path.

Option A (recommended): use the included GitHub Actions workflow at `.github/workflows/gh-pages.yml`.

Option B (manual build):

```bash
REPO=<your-repo-name> npm run build:gh
```

Then deploy the contents of `dist/` to GitHub Pages.
# Cleaning-Website
