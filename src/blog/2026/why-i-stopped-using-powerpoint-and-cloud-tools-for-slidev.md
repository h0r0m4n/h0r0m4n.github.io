---
title: I stopped using PowerPoint, Google Slides and AI deck tools for Slidev
description: "Why I moved all my presentations to Slidev and Markdown: 1:1 corporate templates, dynamic chart components, live iframes, offline privacy, small PDF exports and using LLMs with custom skills."
category: Tools
date: 2026-12-03
---

Back in 2012 [I wrote about switching to Markdown](/blog/why-i-switched-to-markdown-and-ia-writer/) because I wanted full control over my text without fighting messy editors. Fourteen years later, I am really glad to see Markdown become even more popular across design, engineering and AI workflows. For me it is still the clear #1 format for writing almost anything, because your data stays clean, readable and completely yours.

Over the last six months, that same habit finally took over my presentations too. I stopped using PowerPoint, Google Slides, Keynote and cloud slide apps completely, and no, I do not ask Claude or other AI tools to generate generic `.pptx` files for me either.

Instead, I moved all my decks to [Slidev](https://sli.dev/).

## Using AI to distill ideas, not to generate ugly slides

I actually knew about Slidev for years, since it is built on Markdown, Vue and Vite, and aimed at technical presenters. I only started using it seriously for daily work over the last half year, once I realized how well it fits with AI.

Letting an AI tool generate a full presentation in a cloud app usually produces the same generic, cluttered slides everyone recognizes immediately. What works much better for me is using an LLM to help synthesize and distill messy research notes, architecture docs or strategy points into concise talking points, and then structuring the actual slides myself in plain Markdown inside Slidev.

You stay in full control of the story, the hierarchy and the visual quality, while moving much faster than dragging text boxes around in PowerPoint.

## Themes, layouts and recreating a 1:1 corporate template

One reason I used to get stuck with PowerPoint at work was corporate branding. Large companies have strict official slide templates, and keeping spacing, typography, headers and footers consistent across forty slides by hand is exhausting.

Because Slidev is built with standard web technologies, I was able to recreate our official corporate presentation template 1:1. Once the theme and layouts are built, you never manually nudge a title or fix a footer alignment again.

Switching a slide layout is just two lines of frontmatter right above your Markdown:

```markdown
---
layout: two-cols
---

# Quarterly roadmap

Key priorities for the next release cycle.

::right::

- Consolidate core component tokens
- Improve keyboard navigation coverage
- Reduce bundle size by 30%
```

Slidev already ships with practical built-in layouts like `cover`, `center`, `two-cols`, `image-right` and `fact`, and you can add as many custom layouts as your team needs. Themes work the same way: you can change the visual theme of a deck or switch a slide between light and dark styles without manually recoloring elements one by one.

## Custom components and dynamic data charts

The feature that really sets Slidev apart from traditional presentation software is that you can drop custom Vue components directly into any Markdown slide.

A component can be almost anything: a styled metric card, a comparison table, an interactive diagram or a custom callout. In my own workflow, one of the biggest wins was building reusable chart components for presenting data.

Instead of exporting a static PNG from Excel, pasting it onto a slide and re-exporting it every time one number changes, I pass the data straight into a component in Markdown:

```markdown
<BarChart
  title="Adoption by product team"
  :labels="['Q1', 'Q2', 'Q3', 'Q4']"
  :values="[24, 41, 63, 82]"
/>
```

Because it runs in the browser, the chart is not a blurry image. It is live and dynamic, with crisp vector rendering and hover tooltips, and you can build it with whatever charting library you prefer, like Chart.js, Apache ECharts or D3.js.

## Because it is a website, you can embed almost anything

Once you realize a Slidev deck is technically a local web application, a lot of old presentation limitations disappear.

You can embed real live websites and `<iframe>` elements straight inside a slide: a YouTube video, a live interactive prototype, a Storybook component preview, or an internal web tool you want to demo without switching windows and breaking your presentation flow.

Automated animations are much cleaner too. With directives like `v-click` to reveal points step by step, smooth slide transitions, and Shiki Magic Move to animate code changes between steps, you get polished motion automatically without spending an hour fighting animation timelines in PowerPoint.

## Local, private, free and clean PDF or PowerPoint exports

Another big reason I moved away from cloud presentation tools is privacy and control.

Slidev is free, open source, and runs 100% on-device. It works completely offline on a plane or in a conference room with terrible Wi-Fi, and confidential work decks never have to sit on some third-party cloud presentation platform. At the same time, because your decks are just folders of Markdown and assets, you can store that folder wherever you want, including your own encrypted drive or company cloud sync folder if you need backup across machines.

And when a stakeholder or client asks for a file to read later, Slidev exports cleanly from the browser or CLI:

```bash
# Export to an optimized PDF
npx slidev export

# Export to PowerPoint when someone asks for .pptx
npx slidev export --format pptx
```

One nice surprise is that the exported PDF files are noticeably small and well optimized compared to the 40MB monsters PowerPoint often generates.

## The downsides (and why LLMs change the equation)

I want to be fair about the trade-offs, because Slidev is definitely not for everyone yet.

The biggest limitation is collaboration. Real-time editing works through Git rather than multiple cursors in Google Slides, which can feel too technical for marketing or business stakeholders who just want to open a browser link and leave a comment. It also requires basic comfort with the terminal and Node.js to install dependencies and run builds.

That said, let's be realistic about where we are right now. Just like [I wrote recently about prototyping in code with AI](/blog/why-i-stopped-using-figma-and-prototype-in-code-with-ai/), most of us already work alongside an LLM every day. When you set up dedicated skills and context files explaining your Slidev layouts, theme rules and custom components, your LLM can scaffold a new deck, pick the right layout, format chart data and run the export commands for you.

Because the template and skills I built for work are tied to my company's proprietary design system and under NDA, I can only share the link to [Slidev](https://sli.dev/) itself for now. Even without a custom corporate theme though, if you care about owning your content in Markdown, presenting live interactive work and never fighting PowerPoint alignment again, Slidev is well worth trying.
