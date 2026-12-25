# Ho Yin (Thomas) Tsui — Personal Website

Personal introduction website built with **React** and **Vite**, deployed automatically to GitHub Pages via **GitHub Actions** at `https://tsuithomas.github.io/web/`.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/
│   ├── 404.html                   # SPA client-side route fallback for GitHub Pages
│   └── favicon.svg                # Site monogram favicon
├── src/
│   ├── assets/images/             # Web-optimized personal photos
│   ├── components/                # Reusable UI components (Navbar, Footer, Layout, CourseCard, Icons)
│   ├── data/
│   │   ├── profile.js             # Bio, sections, scripture, navigation, and contact links
│   │   ├── courses.js             # CUHK coursework catalog and discipline metadata
│   │   └── journey.js             # Timeline milestones
│   ├── hooks/                     # Custom React hooks
│   ├── pages/                     # Route pages (Home, School, Journey, Contact, 404)
│   ├── styles/                    # Design tokens (light/dark) and modular stylesheets
│   ├── App.jsx                    # Router configuration
│   └── main.jsx                   # Entry point
├── index.html                     # Root HTML with SEO metadata & fonts
└── vite.config.js                 # Vite configuration (base: '/web/')
```

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Updating Content & Adding New Pages

- **Bio, links, and navigation**: Edit `src/data/profile.js`.
- **Courses**: Append entries to `src/data/courses.js` — stats, search, and filters update automatically.
- **Timeline milestones**: Append entries to `src/data/journey.js`.
- **Adding a new page** (e.g., Projects or Blog):
  1. Create a data file in `src/data/` if needed.
  2. Add a page component in `src/pages/`.
  3. Register the route in `src/App.jsx` and add the link to `profile.navigation` in `src/data/profile.js`.

## GitHub Pages Deployment

1. In your GitHub repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Every push to `main` (or manual workflow trigger) automatically builds `dist/` and deploys to `https://tsuithomas.github.io/web/`.
