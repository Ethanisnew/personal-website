# Rayne Mowatt — Personal Website

Note: I am not a web developer.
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

For the first deployment, a repository administrator must open **Settings →
Pages** and set the build and deployment source to **GitHub Actions**. The
workflow in `.github/workflows/deploy.yml` then checks and builds the site and
deploys the generated `dist/` directory on pushes to `main`. It can also be
started manually from the repository's **Actions** tab.
