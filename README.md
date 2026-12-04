# Rayne Mowatt — Personal Website

Personal portfolio built with Astro and deployed to GitHub Pages.

**Live site:** <https://ethanisnew.github.io/personal-website/>

## About

The site introduces Rayne Mowatt, a Computer Science student at the University
of Technology, Jamaica. It includes a personal profile, selected projects,
interests, goals, and contact information.

## Local development

Requires Node.js 20 or later.

```sh
npm ci
npm run dev
```

Run the formatting check, Astro diagnostics, and production build with:

```sh
npm run format:check
npm run check
npm run build
```

To preview the production build locally, run `npm run preview` after building.

## Deployment

The workflow in `.github/workflows/deploy.yml` runs on pushes to `main` and can
also be started manually from the repository's **Actions** tab. It checks and
builds the site, then deploys the generated `dist/` directory to GitHub Pages.
On its first run, the workflow enables GitHub Pages for the repository.
