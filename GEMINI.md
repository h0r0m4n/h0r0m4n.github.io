# Workspace Instructions for Gemini (h0r0m4n.github.io)

Follow the project context in `CLAUDE.md` (Eleventy v3+, Nunjucks, Markdown, Dart Sass `@use`, WCAG accessibility, senior-level craft).

## Automatic Site Versioning (`src/_data/site.js`)

The `version` field in `src/_data/site.js` uses a `MAJOR.MINOR` string format (e.g., `'13.3'`). It displays the site version on `/about/` (CSS/JS cache-busting is handled automatically per-file by the `cacheBust` SHA-256 filter in `eleventy.config.js`).

When making changes to the site, automatically bump `version` in `src/_data/site.js` according to the scope and impact of the work:

- **Major bump (`X+1.0`)**: Major visual redesigns, new core sections (e.g., launching a new top-level section), or large structural/routing overhauls.
- **Minor bump (`X.Y+1`)**: New features or meaningful code changes (layout, HTML/Nunjucks templates, CSS/Sass, JavaScript, SEO/meta, accessibility, or build/performance improvements).
- **No bump**: Pure content updates (new or edited blog articles, case studies, copy or data updates like skills/software/hardware/testimonials), typo fixes, internal documentation/AI-config-only updates, or CI/chore maintenance with no site code/layout/CSS/JS changes.

### Versioning Discipline
- **Bump once per logical change**: During multi-turn iterative tweaking, do not bump on every small back-and-forth adjustment—bump once when finalizing the change (or right before committing).
- **Mention the bump**: Briefly note the version change (e.g., `12.2 -> 12.3`) in your summary and/or commit message.

## Workflow Notes
- **Do not commit or push** until the user explicitly approves.
- **Avoid `npm run clean`** unless explicitly needed, as it wipes `.cache` and forces `@11ty/eleventy-img` to re-encode all portfolio images. Use `npm run build` directly for fast incremental builds.
- **Run local smoke tests (`npm test`)** after `npm run build` (powered by Node's built-in `node:test` in `tests/build.test.mjs`, local-only, zero extra deps). It checks NDA privacy guards, internal links/assets, SHA-256 `cacheBust` hashes, SEO/a11y basics, and blog metadata.
