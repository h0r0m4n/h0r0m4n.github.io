# Project Context: h0r0m4n.github.io

This file provides context for LLMs (like Gemini, Claude, or ChatGPT) assisting with the development and maintenance of this repository.

## Overview
- **Project**: Personal Portfolio Website for Roman Horokhovatskyy (Staff Product Designer at Analog Devices Inc.)
- **Stack**: Eleventy (11ty) v3+, Node.js (>=22.0.0), Nunjucks, Markdown, and Sass.
- **Goal**: A modern, highly optimized, and visually premium static portfolio site highlighting strategic contributions, AI automation initiatives, and advanced workflows using Figma and AI coding tools.

## Author's Expertise & Tone
When generating code, copy, or making architectural decisions, remember that the author is a Staff Product Designer with advanced expertise in:
- **Design & Methods**: Design Strategy, UX/UI, Design Systems, Data Visualization, Systems Thinking, and Agile workflows.
- **Development**: Highly proficient in semantic HTML, Nunjucks, CSS/Sass architectures, JavaScript, React, and WCAG accessibility standards.
- **Copywriting & Content**: Expert in technical writing, crafting compelling case studies, and professional copywriting that highlights strategic impact and user-centered design.
- **AI Tooling**: Deep experience with LLMs and AI coding tools.
*All generated code should reflect senior-level best practices, and copy should be professional and concise.*

## Technology Stack & Dependencies
- **Static Site Generator**: `@11ty/eleventy` (^3.1.6)
- **Templating**: Nunjucks (`.njk`) for layouts and components; Markdown (`.md`) for content (case studies).
- **Styling**: Sass (`sass` ^1.103.1), utilizing the modern `@use` module system. Compiled via Dart Sass.
- **Image Optimization**: `@11ty/eleventy-img` for automatically generating responsive images (AVIF, WebP, JPEG) at multiple widths.
- **Build Tools**: `npm-run-all2` for parallel and sequential task execution.

## Directory Structure
- `src/` - The main source directory for the Eleventy build.
  - `_data/` - Global data files (e.g., `site.js`, `skills.json`, `testimonials.json`).
  - `_includes/` - Contains layouts (`layouts/`), reusable partials/components (`components/`), and inline assets like SVGs (`assets/`).
  - `js/` - Client-side JavaScript.
  - `sass/` - Sass source files. Global styles in root, component-specific styles in `components/`.
  - `static/` - Static assets copied directly to `dist/` (fonts, raw assets, small videos).
  - `work/` - Markdown files for case studies, grouped into subdirectories by year (e.g., `2018`, `2021`). These form the `work` collection.
- `dist/` - The compiled output directory (generated after build, git-ignored).
- `tests/` - Local-only build smoke tests (`tests/build.test.mjs`, run via `npm test` after `npm run build` using Node's built-in `node:test`). Verifies NDA privacy guards, internal links/assets, `cacheBust` SHA-256 hashes, SEO/a11y basics, and blog frontmatter.
- `eleventy.config.js` - The core configuration file defining collections, shortcodes, filters, and passthrough file copying.

## Custom Shortcodes (Nunjucks/Markdown)
The `eleventy.config.js` config provides several custom shortcodes heavily used throughout the site:
- **Media**: `{% video %}`, `{% image %}`, `{% image-big %}`, `{% carousel %}`, `{% thumbnail %}`, `{% lightbox %}`, `{% book %}`, `{% testimonial %}`.
  *(Note: Many of these are async shortcodes leveraging `eleventy-img` to dynamically generate responsive `<picture>` markup).*
- **Utility**: `{% stats %}` (for rendering project metadata blocks), `{% year %}` (current year), `{% experienceYears %}` (calculates years of experience from a start date).

## Key Collections & Filters
- **Collections**: `work` (aggregates all case studies in `src/work/**/*.md` and reverses them chronologically), `blog` (published articles in `src/blog/**/*.md`, sorted newest-first).
- **Filters**: `head` (limits array size), `permalinkNotFalse` (filters out drafts/hidden pages), `base64`, `cacheBust` (appends per-file 8-char SHA-256 content hash `?v=<hash>` for CSS/JS), `year`, `readableDate`, `isoDate`, `rssDate`.

## Automatic Site Versioning (`src/_data/site.js`)
The `version` field in `src/_data/site.js` uses a `MAJOR.MINOR` format (e.g., `'13.3'`) displayed on `/about/` (CSS/JS cache-busting uses automatic per-file hashes via `cacheBust`). Automatically bump it once per logical code change (not on every tiny iterative tweak):
- **Major (`X+1.0`)**: Redesigns, new core sections, or major structural/routing overhauls.
- **Minor (`X.Y+1`)**: New features or meaningful code changes (layout, HTML/Nunjucks, CSS/Sass, JS, SEO, accessibility, or build/performance improvements).
- **No bump**: Pure content updates (new/edited blog posts, case studies, copy/data updates), typo fixes, docs/AI-config-only updates, or internal chores with no site code/layout/CSS/JS changes.

