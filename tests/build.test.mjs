import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const BLOG_SRC = path.join(ROOT, 'src', 'blog');
const ALLOWED_CATEGORIES = new Set(['AI', 'Accessibility', 'Design', 'Development', 'Tools']);

function walk(dir, predicate = () => true) {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...walk(full, predicate));
        } else if (predicate(full)) {
            results.push(full);
        }
    }
    return results.sort();
}

function stripCodeBlocks(html) {
    return html
        .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
        .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '')
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function resolveDistPath(urlPath) {
    const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
    if (!clean.startsWith('/')) return null;
    const rel = clean.replace(/^\/+/, '');
    const direct = path.join(DIST, rel);
    if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
    const asIndex = path.join(DIST, rel, 'index.html');
    if (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile()) return asIndex;
    return null;
}

const htmlFiles = fs.existsSync(DIST)
    ? walk(DIST, (f) => f.endsWith('.html'))
    : [];

test('build output exists with required root files and excludes internal docs', () => {
    assert.ok(fs.existsSync(DIST), 'dist/ directory must exist (run `npm run build` first)');
    assert.ok(htmlFiles.length > 0, 'dist/ must contain built HTML files');

    const requiredFiles = [
        'index.html',
        '404.html',
        'about/index.html',
        'blog/index.html',
        'projects/index.html',
        'case-studies/index.html',
        'sitemap.xml',
        'feed.xml',
        'robots.txt',
        'llms.txt',
        'llms-full.txt',
        'CNAME',
        'sw.js',
        'static/preview.jpg',
    ];

    for (const rel of requiredFiles) {
        assert.ok(
            fs.existsSync(path.join(DIST, rel)),
            `Expected required build artifact missing: dist/${rel}`
        );
    }

    const forbidden = ['CLAUDE.md', 'GEMINI.md', 'README.md', 'TODO.md', 'LICENSE', 'site.webmanifest'];
    for (const rel of forbidden) {
        assert.ok(
            !fs.existsSync(path.join(DIST, rel)),
            `Internal file leaked into dist/: dist/${rel}`
        );
    }
});

test('NDA case studies are unindexed, password-guarded, and excluded from feeds/sitemaps/llms', () => {
    const caseStudyHtml = htmlFiles.filter((f) =>
        path.relative(DIST, f).startsWith(`case-studies${path.sep}`)
    );
    assert.ok(caseStudyHtml.length >= 2, 'Expected /case-studies/ index and individual case study pages');

    for (const file of caseStudyHtml) {
        const rel = path.relative(DIST, file);
        const html = fs.readFileSync(file, 'utf8');
        assert.match(
            html,
            /<meta\s+name="robots"\s+content="[^"]*noindex,\s*nofollow[^"]*"/i,
            `${rel} must have noindex, nofollow robots meta`
        );
        assert.match(
            html,
            /<meta\s+name="ai-exclusion"\s+content="true"/i,
            `${rel} must include ai-exclusion meta`
        );
        assert.match(
            html,
            /localStorage\.getItem\(key\)/,
            `${rel} must include anti-flash localStorage auth guard`
        );
        assert.match(
            html,
            /<noscript>/i,
            `${rel} must include <noscript> protection`
        );
    }

    const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
    assert.match(robots, /Disallow:\s*\/case-studies\//i, 'robots.txt must disallow /case-studies/');

    for (const publicIndex of ['sitemap.xml', 'feed.xml', 'llms.txt', 'llms-full.txt']) {
        const content = fs.readFileSync(path.join(DIST, publicIndex), 'utf8');
        assert.ok(
            !content.includes('/case-studies/'),
            `${publicIndex} must NOT expose /case-studies/ URLs`
        );
    }
});

test('CSS and JS assets use valid per-file 8-char SHA-256 cache-busting hashes', () => {
    const expectedHashes = new Map();
    const assetRefs = new Set();

    for (const file of htmlFiles) {
        const html = stripCodeBlocks(fs.readFileSync(file, 'utf8'));
        const matches = html.matchAll(/(?:href|src)="(\/(?:css|js)\/[^"]+)"/gi);
        for (const [, rawUrl] of matches) {
            assetRefs.add(rawUrl);
        }
    }

    assert.ok(assetRefs.size >= 2, 'Expected CSS/JS asset references in built HTML');

    for (const rawUrl of assetRefs) {
        const m = rawUrl.match(/^(\/(?:css|js)\/[^?]+)\?v=([0-9a-f]{8})$/);
        assert.ok(
            m,
            `Asset URL must have an 8-char hex SHA-256 ?v= hash, got: ${rawUrl}`
        );
        const [, assetPath, actualHash] = m;
        const diskPath = path.join(DIST, assetPath.replace(/^\/+/, ''));
        assert.ok(fs.existsSync(diskPath), `Referenced asset does not exist: ${diskPath}`);

        if (!expectedHashes.has(assetPath)) {
            const digest = crypto
                .createHash('sha256')
                .update(fs.readFileSync(diskPath))
                .digest('hex')
                .slice(0, 8);
            expectedHashes.set(assetPath, digest);
        }

        assert.equal(
            actualHash,
            expectedHashes.get(assetPath),
            `Hash mismatch for ${assetPath}`
        );
    }
});

test('all internal links and local media assets resolve to existing files in dist/', () => {
    const broken = [];

    for (const file of htmlFiles) {
        const rel = path.relative(DIST, file);
        const html = stripCodeBlocks(fs.readFileSync(file, 'utf8'));

        for (const [, attr, target] of html.matchAll(/\b(href|src)="(\/[^"]*)"/gi)) {
            if (target.startsWith('//')) continue;
            if (!resolveDistPath(target)) {
                broken.push(`${rel}: broken ${attr}="${target}"`);
            }
        }

        for (const [, srcset] of html.matchAll(/\bsrcset="([^"]+)"/gi)) {
            for (const candidate of srcset.split(',')) {
                const url = candidate.trim().split(/\s+/)[0];
                if (url && url.startsWith('/') && !url.startsWith('//')) {
                    if (!resolveDistPath(url)) {
                        broken.push(`${rel}: broken srcset entry "${url}"`);
                    }
                }
            }
        }
    }

    assert.deepEqual(broken, [], `Found broken internal links/assets:\n${broken.join('\n')}`);
});

test('all HTML pages pass basic SEO and accessibility checks', () => {
    const issues = [];

    for (const file of htmlFiles) {
        const rel = path.relative(DIST, file);
        const raw = fs.readFileSync(file, 'utf8');
        const html = stripCodeBlocks(raw);

        if (!/<html[^>]*\blang="en"/i.test(raw)) {
            issues.push(`${rel}: missing lang="en" on <html>`);
        }

        const titleMatch = raw.match(/<title>([\s\S]*?)<\/title>/i);
        if (!titleMatch || !titleMatch[1].trim()) {
            issues.push(`${rel}: missing or empty <title>`);
        }

        if (rel !== '404.html') {
            const descMatch = raw.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
            if (!descMatch || !descMatch[1].trim()) {
                issues.push(`${rel}: missing or empty meta description`);
            }
        }

        const h1Count = (html.match(/<h1\b/gi) || []).length;
        if (h1Count !== 1) {
            issues.push(`${rel}: expected exactly 1 <h1>, found ${h1Count}`);
        }

        for (const [imgTag] of html.matchAll(/<img\b[^>]*>/gi)) {
            if (!/\balt=/i.test(imgTag)) {
                issues.push(`${rel}: <img> missing alt attribute: ${imgTag.slice(0, 80)}`);
            }
        }

        if (/<link[^>]*\brel="manifest"/i.test(raw)) {
            issues.push(`${rel}: unexpected web app manifest link`);
        }

        if (/<meta[^>]*\bname="(?:apple-)?mobile-web-app-capable"/i.test(raw)) {
            issues.push(`${rel}: unexpected web-app-capable meta tag`);
        }
    }

    assert.deepEqual(issues, [], `SEO/a11y issues found:\n${issues.join('\n')}`);
});

test('blog posts have valid frontmatter, allowed categories, and appear in sitemap and RSS feed', () => {
    const postFiles = walk(BLOG_SRC, (f) => f.endsWith('.md'));
    assert.ok(postFiles.length > 0, 'Expected blog markdown files in src/blog/');

    const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
    const feed = fs.readFileSync(path.join(DIST, 'feed.xml'), 'utf8');
    const issues = [];

    for (const file of postFiles) {
        const rel = path.relative(ROOT, file);
        const content = fs.readFileSync(file, 'utf8');
        const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (!fmMatch) {
            issues.push(`${rel}: missing YAML frontmatter`);
            continue;
        }

        const fm = fmMatch[1];
        const title = fm.match(/^title:\s*(.+)$/m)?.[1]?.trim();
        const description = fm.match(/^description:\s*(.+)$/m)?.[1]?.trim();
        const category = fm.match(/^category:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '');
        const date = fm.match(/^date:\s*(\d{4}-\d{2}-\d{2})$/m)?.[1];

        if (!title) issues.push(`${rel}: missing title`);
        if (!description) issues.push(`${rel}: missing description`);
        if (!date) issues.push(`${rel}: missing or invalid YYYY-MM-DD date`);
        if (!category || !ALLOWED_CATEGORIES.has(category)) {
            issues.push(`${rel}: invalid category "${category}" (allowed: ${[...ALLOWED_CATEGORIES].join(', ')})`);
        }

        const slug = path.basename(file, '.md');
        const builtPost = path.join(DIST, 'blog', slug, 'index.html');
        if (!fs.existsSync(builtPost)) {
            issues.push(`${rel}: built page missing at dist/blog/${slug}/index.html`);
        }
        if (!sitemap.includes(`/blog/${slug}/`)) {
            issues.push(`${rel}: missing from dist/sitemap.xml`);
        }
        if (!feed.includes(`/blog/${slug}/`)) {
            issues.push(`${rel}: missing from dist/feed.xml`);
        }
    }

    assert.deepEqual(issues, [], `Blog validation issues:\n${issues.join('\n')}`);
});

test('service worker precaches hashed core assets and excludes case studies, projects, and videos', () => {
    const swPath = path.join(DIST, 'sw.js');
    assert.ok(fs.existsSync(swPath), 'dist/sw.js must exist');
    const sw = fs.readFileSync(swPath, 'utf8');

    const styleHash = crypto
        .createHash('sha256')
        .update(fs.readFileSync(path.join(DIST, 'css/style.css')))
        .digest('hex')
        .slice(0, 8);
    const mainJsHash = crypto
        .createHash('sha256')
        .update(fs.readFileSync(path.join(DIST, 'js/main.js')))
        .digest('hex')
        .slice(0, 8);

    assert.ok(sw.includes(`/css/style.css?v=${styleHash}`), 'sw.js must precache style.css with matching cacheBust hash');
    assert.ok(sw.includes(`/js/main.js?v=${mainJsHash}`), 'sw.js must precache main.js with matching cacheBust hash');
    for (const font of [
        '/static/fonts/colfax-web-regular.woff2',
        '/static/fonts/colfax-web-bold.woff2',
        '/static/fonts/klavika-web-display-black.woff2',
        '/static/fonts/caveat-v15-latin-700.woff2',
    ]) {
        assert.ok(sw.includes(font), `sw.js must precache font ${font}`);
    }
    assert.ok(sw.includes('/static/testimonials/'), 'sw.js must precache testimonial avatar fallbacks');
    assert.ok(sw.includes('/static/assets/avatar-light@2x.webp'), 'sw.js must precache avatar fallbacks');
    assert.ok(sw.includes("'/case-studies'") && sw.includes("'/projects'"), 'sw.js must exclude /case-studies and /projects');
    assert.ok(sw.includes('mp4'), 'sw.js must exclude mp4 videos');
    assert.ok(sw.includes("data-offline="), 'sw.js must mark offline fallback responses with data-offline');

    // Every precached URL in IMAGE_FALLBACKS must exist in dist/
    const fallbackBlock = sw.match(/const IMAGE_FALLBACKS = (\{[\s\S]*?\});/);
    assert.ok(fallbackBlock, 'sw.js must declare IMAGE_FALLBACKS');
    const fallbacks = JSON.parse(fallbackBlock[1]);
    assert.ok(Object.keys(fallbacks).length >= 20, 'Expected avatar, testimonial, and book fallbacks in IMAGE_FALLBACKS');
    for (const url of Object.values(fallbacks)) {
        assert.ok(resolveDistPath(url), `Precached fallback image missing in dist/: ${url}`);
    }

    // Every published blog post must be precached in sw.js
    const blogPosts = walk(BLOG_SRC, (f) => f.endsWith('.md'));
    for (const file of blogPosts) {
        const slug = path.basename(file, '.md');
        assert.ok(sw.includes(`'/blog/${slug}/'`), `sw.js must precache blog post /blog/${slug}/`);
    }

    // Ensure no individual NDA case study slugs leak into sw.js
    const caseStudySlugs = fs
        .readdirSync(path.join(DIST, 'case-studies'), { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name);
    for (const slug of caseStudySlugs) {
        assert.ok(!sw.includes(slug), `sw.js must not expose NDA case study slug "${slug}"`);
    }

    // Homepage must include accessible offline banner and offline dialog markup
    const homeHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
    assert.match(homeHtml, /id="offline-banner"/, 'index.html must include #offline-banner');
    assert.match(homeHtml, /role="status"/, 'index.html offline banner region must have role="status"');
    assert.match(homeHtml, /id="offline-modal"/, 'index.html must include #offline-modal');
    assert.match(homeHtml, /id="offline-modal"[^>]*role="dialog"/, '#offline-modal must have role="dialog"');
    assert.ok(sw.includes("cache: 'no-store'"), 'sw.js must bypass HTTP cache for excluded routes');
    assert.ok(sw.includes("cache: 'no-cache'"), 'sw.js must revalidate HTML navigations so offline fallback always triggers');
});
