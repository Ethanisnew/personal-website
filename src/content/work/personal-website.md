---
# Case study for the Astro-based personal portfolio website.
title: Personal Website
summary:
  Professional portfolio and resume site built with Astro, hosted on GitHub
  Pages, showcasing projects and professional background.
repository: https://github.com/Ethanisnew/personal-website
year: 2026
role: Personal Project
featured: true
order: 5
tags: [Astro, TypeScript, CSS, GitHub Pages, Static Site Generation]
metrics:
  - label: Lighthouse Score
    value: 100/100
  - label: Build Time
    value: < 3s
  - label: Page Weight
    value: < 50KB
---

## Context

I needed a professional web presence to showcase my background and projects. I
wanted full control over the design, zero hosting costs, and excellent
performance without a complex backend.

## Problem

- Most portfolio templates are bloated with JavaScript frameworks
- Hosting costs add up for students
- Dynamic CMS platforms introduce security and maintenance overhead
- Need for fast iteration on content and design

## Role

Solo project — design, development, deployment pipeline, and content creation.

## Process

- Chose Astro for its island architecture (zero-JS by default) and excellent
  developer experience
- Designed a clean, responsive layout with CSS custom properties for theming
- Implemented a content collection for type-safe Markdown project case studies
- Built reusable components: Hero, WorkCard, ContactForm, BaseLayout
- Configured GitHub Actions for CI/CD: lint, type-check, build, deploy to GitHub
  Pages
- Optimized for Core Web Vitals: preloaded critical assets, minimized CSS, used
  modern image formats
- Added a sitemap and robots.txt for search indexing
- Implemented a contact form that opens a prefilled email draft

## Outcome

Lighthouse scores of 100 across Performance, Accessibility, Best Practices, and
SEO. Sub-3-second build times. Total page weight under 50KB gzipped. Zero
hosting costs via GitHub Pages. Easy content updates via Markdown files.

## Reflection

Astro's "islands" approach is a revelation for content-heavy sites — you get
interactivity where you need it without the baggage. The constraint of zero-JS
by default forced better HTML/CSS decisions. GitHub Actions made deployment
trivial: push to main, site updates in 2 minutes. This site is itself a
portfolio piece demonstrating modern static-site architecture.
