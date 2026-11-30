---
title: A design system is not a Figma UI kit
description: "A design system is a real product that builds other products. From code repos, CI pipelines, SemVer releases and adoption metrics to WCAG 2.1 accessibility, theming, data visualization and internal evangelism."
category: Design
date: 2021-10-14
---

Back in 2013 when [I wrote about Atomic Design and Pattern Lab](/blog/atomic-design-pattern-lab-and-thinking-in-systems/), the hard part was convincing companies that building interfaces out of reusable blocks was even worth the effort. Most organizations were still designing and coding web applications page by page.

Eight years later, the industry swung completely to the other side. Today almost every company claims they have a design system, or that they are about to build one next quarter. Then you actually sit down with the team, ask to see it, and they send you a link to a single [Figma](https://www.figma.com/) file containing a color palette, a typography scale and a page of button variants.

Let's be clear about this: that is a UI kit, not a design system.

A Figma library is useful, and it is definitely part of the story, yet it is only one small piece of what makes a real design system work. As [Nathan Curtis](https://medium.com/eightshapes-llc/a-design-system-isnt-a-project-its-a-product-serving-products-74dcfffef935) put it so clearly back in 2016, a design system is not a side project with a finish line. It is a real product whose job is to help teams build other products.

Before going further, one important clarification. In large organizations, the phrase "design system" can mean completely different things depending on who is in the room. To a brand team it means corporate identity, logos and print manuals; to industrial or hardware divisions it can refer to physical product architecture, packaging, retail spaces or manufacturing standards. To avoid confusion, we need to be specific: in this article I am talking strictly about a **digital design system**, the system that allows teams to design, build and maintain digital products and their user interfaces.

After working on complex multi-product systems over the last few years, I wanted to write down everything a real digital design system actually consists of, because most teams underestimate the scope by an order of magnitude.

## Why component reusability breaks when it stops at Figma

The main promise of a design system is component reusability at scale. You design, test, build and harden a complex pattern once, whether it is an accessible datepicker, a multi-select combobox or a data table, and every team across the company reuses it instead of burning weeks inventing slightly different versions.

If that reusability only exists inside Figma, you have barely solved ten percent of the problem. Designers drop tidy components onto artboards, hand them off, and three different front-end teams still write three separate implementations in CSS and JavaScript, each with its own bugs, padding inconsistencies and edge cases. Within six months the Figma file says one thing and production shows three other things.

Real reusability only happens when design assets, design tokens and production code live together as one synchronized product.

## Code repositories, tokens and CI/CD pipelines

Once you move past the UI kit, the heart of a design system is engineering infrastructure.

Depending on the size of the company and the platforms you support, that usually means either a structured monorepo or multiple dedicated repositories: one for platform-agnostic design tokens, one for core styles and web components or framework libraries (React, Angular, Vue), and often separate native packages for iOS and Android.

Tools like Amazon's [Style Dictionary](https://amzn.github.io/style-dictionary/) let you keep your foundational design decisions (colors, spacing, typography, elevation, radii) in clean JSON token files and compile them automatically into CSS custom properties, Sass variables, Swift and Android XML. When a semantic token changes, it propagates predictably across every platform instead of relying on someone manually copying hex codes out of a slide deck.

Around those repositories you need real automated pipelines:

- Linting and unit tests on every pull request so broken logic never slips into shared components.
- Visual regression testing using tools like [Storybook](https://storybook.js.org/) and [Chromatic](https://www.chromatic.com/) to catch accidental pixel shifts across component states and breakpoints before release.
- Automated build and publishing pipelines (via [GitHub Actions](https://github.com/features/actions), [GitLab CI](https://docs.gitlab.com/ee/ci/) or similar) that package and publish libraries cleanly to internal or public [npm](https://www.npmjs.com/) registries.

Without automated testing and release pipelines, teams stop trusting the system the very first time an update breaks their production checkout or dashboard.

## Versioning, breaking changes and migration guides

A design system is never "finished". Products evolve, browser capabilities improve, brand identities refresh, and early architectural mistakes eventually have to be fixed. That means a design system has a real lifecycle with releases, deprecations and major upgrades.

Following [Semantic Versioning (SemVer)](https://semver.org/) is mandatory here. Consuming teams need to know at a glance what kind of risk an update carries:

- A patch release (for example moving from `v2.5.5` to `v2.5.6`) only fixes bugs without changing the API.
- A minor release (`v2.5.6` to `v2.6.0`) adds new components, props or variants in a backwards-compatible way.
- A major release (`v2.5.6` jumping to `v3.0.0`) introduces intentional breaking changes, such as renaming props, restructuring markup for better accessibility, or retiring legacy tokens.

How you handle a major jump like `v2.5.6` to `v3.0.0` separates a real product team from an internal side project. You do not just push a breaking update on Friday and tell forty developers to figure it out.

You publish deprecation warnings in earlier minor versions, maintain a clear human-readable changelog for every single release, write step-by-step migration guides showing before-and-after code snippets (and automated codemods whenever possible), and give product teams a realistic transition window where `v2` still receives critical security or bug fixes while they schedule the upgrade to `v3`.

## The documentation portal and the research behind the decisions

Every serious design system needs its own dedicated documentation site or CMS. Some teams use specialized platforms like [Zeroheight](https://zeroheight.com/) or Storybook Docs; personally I am a big fan of building custom documentation portals with tools like [Eleventy](/blog/why-im-moving-to-eleventy-for-my-site-and-documentation-projects/) or a tailored headless CMS so we have full control over navigation, live interactive sandboxes and search.

Most teams remember to document the "what": component previews, prop tables, code snippets and visual do/don't examples. What gets forgotten far too often is documenting the **why**.

A great documentation portal should also preserve the UX research behind the components: usability testing summaries, accessibility audit notes, comparative benchmarks and short decision logs explaining why a component behaves the way it does.

Why does this matter so much? Because in medium and large companies people join, switch teams and leave all the time. If you do not document the research that led to a specific form validation pattern or table interaction, six months later a new designer or product manager will walk in and suggest changing it back to the exact pattern that failed with eight users in testing a year ago. Keeping research right next to the component specs protects institutional memory and turns endless opinion debates into evidence-based conversations.

## Accessibility beyond AA and AAA color contrast

Accessibility is another area where I see a lot of shallow checkboxes. A designer runs a contrast plugin in Figma, verifies that primary text passes [WCAG 2.1](https://www.w3.org/TR/WCAG21/) AA (or AAA for critical labels), puts an "Accessible" badge on the slide deck, and considers the job done.

Color contrast is only the starting line. Real accessibility in a design system lives in semantics, keyboard behavior and assistive technology support across every interactive state.

Every component shipped by the system has to get the hard details right out of the box:

- Complete keyboard operability, including predictable `Tab` and `Shift+Tab` order, arrow-key navigation inside tabs, menus, radio groups and dropdowns, and `Escape` to dismiss dialogs or popovers.
- Unmistakable, high-visibility focus rings (`:focus-visible`) that never get stripped out with `outline: none` just because someone thought they looked noisy.
- Proper focus management, such as trapping focus inside an open modal and returning focus back to the exact trigger button when the modal closes.
- Clean semantic HTML first, backed by accurate [WAI-ARIA](https://www.w3.org/WAI/standards-guidelines/aria/) roles, states and live regions (`aria-expanded`, `aria-controls`, `aria-invalid`, `aria-live`) tested with real screen readers like VoiceOver and [NVDA](https://www.nvaccess.org/).
- Respect for user system preferences like `prefers-reduced-motion`, zoomed text up to 200%, Windows High Contrast mode and comfortable touch target sizes on mobile.

This is one of the biggest practical benefits of a design system. When the core team gets these details right once in the shared components, every product team in the company ships far more accessible software automatically.

## Performance as a shared responsibility

When twenty applications import your component library, performance stops being a local concern and becomes a system-wide responsibility.

If your icon package forces every app to download 400 unused SVGs, or your datepicker pulls in a massive legacy date library, you have just slowed down the entire company's product suite in one commit.

A mature design system treats performance budgets as first-class requirements. Components should be modular and tree-shakable so consuming apps only ship the code they actually import. Stylesheets should stay lean without deep specificity wars or giant unused utility dumps. Heavy modules like rich text editors or charting wrappers should support lazy loading, and CI pipelines should flag bundle-size regressions on every pull request just like failing unit tests.

## Theming beyond light and dark mode

When people hear "theming" in 2021, they immediately think of adding a dark mode toggle. Dark mode is nice, of course, yet enterprise design systems usually need theming for much bigger structural reasons.

Think about a company managing multiple sub-brands, white-label partner portals, or a mix of public marketing apps and dense internal tools. A solid semantic token architecture lets one underlying component library power completely different expressions without duplicating code:

- Brand themes that swap typography, palettes, border radii and elevation cleanly for different products or partner brands.
- Density themes, offering a spacious layout for consumer flows and a compact, high-density mode for power-user tables, financial tools or engineering dashboards.
- High-contrast accessibility themes tailored for users with low vision or harsh viewing environments, alongside standard light and dark modes.

Because components reference semantic tokens like `--color-surface-elevated` or `--color-text-muted` instead of raw colors like `#f4f4f4`, switching themes becomes a clean configuration change rather than a painful CSS rewrite.

## Data visualization belongs in the system too

One area that gets left out of early design systems and then turns into total chaos later is data visualization.

Almost every serious B2B or enterprise product eventually needs charts, dashboards, sparklines, KPI summaries and complex tables. If the design system only covers buttons and modals, every product squad grabs a different charting library, invents its own rainbow color palette, formats axes differently, and builds inconsistent tooltips and empty states.

Bringing data visualization into the design system means defining clear, colorblind-safe categorical, sequential and diverging palettes, standardizing typography for numbers (including tabular figures so columns align cleanly), specifying hover/focus tooltips, legends, loading skeletons and accessible data-table fallbacks. Whether engineering implements them on top of [D3.js](https://d3js.org/) or [Apache ECharts](https://echarts.apache.org/), dashboards across the whole product ecosystem finally feel like they belong to the same family.

## Measuring real adoption across the organization

Because a design system is a product, you cannot run it blind. You need real adoption data, not gut feelings.

A healthy design system team tracks concrete metrics across the company:

- Who is using the system, in which repositories, and in which live products?
- Which exact version is each team running right now? Knowing that six teams upgraded to `v3.0.0` while two critical products are still stuck on `v1.9.2` immediately tells you where you need to offer migration help.
- Which components get used everywhere, and which ones are being ignored, overridden with custom CSS or detached in Figma? High detach rates in Figma or heavy CSS overrides in code are goldmine signals that a component is too rigid or missing a real use case.
- How much duplicate custom UI code is actually shrinking over time, and how fast can a new team spin up a compliant screen compared to a year ago?

These numbers do two important things: they guide the roadmap based on real developer and designer pain points, and they give leadership tangible proof that investing in the design system team is paying off.

## Evangelism, support and treating teams like customers

Finally, there is the human side, which is where most design systems either take off or slowly die.

You can build the cleanest component library in the world, backed by bulletproof CI pipelines and beautiful documentation, and still watch it gather dust if you build it in isolation and throw it over the wall.

Running a design system requires active internal evangelism and product promotion. You have to show up where product teams work: announce new releases clearly with demos in Slack or internal newsletters, run regular office hours where designers and engineers can bring messy real-world problems, host onboarding workshops for new hires, and celebrate teams that ship great work with the system.

Just as important is governance and contribution. If product teams feel like the design system team is a distant police force that says "no" to every request, they will route around you and build their own components in secret. If instead you provide a clear, welcoming contribution process and listen closely when a component does not fit a real user need, teams start seeing the system as a shared asset they want to protect and improve.

## Call a UI kit a UI kit, and treat a design system like a product

Not every organization needs all of this on day one. If you are a five-person startup building your first MVP, a clean Figma UI kit paired with a small shared component folder is completely fine. Calling it what it is saves everyone a lot of confusion.

Once a company has multiple products, multiple squads and years of software ahead of it though, pretending that a Figma file is a design system sets everyone up for failure. A real design system is an ongoing product with codebases, pipelines, SemVer releases, migration guides, research-backed documentation, deep accessibility, performance budgets, theming, data visualization, adoption telemetry and active community support.

It takes serious commitment, dedicated people and patience to build properly. When you treat it with that level of craft, it stops being an internal bottleneck and becomes the foundation that lets an entire organization ship better, faster and more accessible products year after year.
