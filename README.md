# Rayne Mowatt — Personal Website
I am not a web developer.


An Astro static site hosted on GitHub Pages.

## Local development

```sh
npm ci
npm run dev
```

Run the project checks and production build with:

```sh
npm run format:check
npm run check
npm run build
```

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when
changes are pushed to `main`. The project is configured for this URL:

<https://ethanisnew.github.io/personal-website/>

Before the first deployment, open the repository's **Settings → Pages** and set
the build and deployment source to **GitHub Actions**. The workflow then
publishes the generated `dist/` site automatically.
