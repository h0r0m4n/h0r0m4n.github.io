---
title: Why I stopped using Figma and prototype directly in code with AI
description: "Six months without opening Figma: how Claude Code, a coded design system and Git changed UX ideation, A/B/C user testing, speed to market and why UX designers need to get technical."
category: AI
date: 2026-11-18
---

Everyone talks about how AI is changing software development, and that part is already obvious. What fewer people are willing to admit out loud is how hard AI is shaking up UX design, and specifically the tools we have treated as untouchable for the last decade.

Here is my honest reality right now: it has been about six months since I last opened [Figma](https://www.figma.com/) for real product work.

I did not stop designing, and I did not stop caring about craft. I stopped using Figma because once you have a real coded design system and a tool like [Claude Code](https://claude.com/product/claude-code), drawing interactive products inside a browser-based vector editor starts to feel painfully outdated.

## Where AI really changes UX: the ideation phase

I am not talking about skipping discovery, user research or product strategy. You still need to talk to users, understand domain constraints, map out information architecture and align with business goals.

The moment everything shifts is the ideation phase. Once your research materials are gathered and you have a clear enough vision to start shaping a feature or a new product, the old workflow was painfully slow: open Figma, pull components from a UI kit, arrange dozens of frames, wire up prototype connectors and try to simulate how the product might feel.

Back in 2013 [I already argued that rapid HTML prototyping beats static mockups](/blog/rapid-prototyping-in-html-and-why-static-mockups-fall-short/), and in 2021 [I wrote about why a real design system lives in code, not in Figma](/blog/a-design-system-is-not-a-figma-ui-kit/). For a long time though, building rich interactive prototypes in code still required hours of manual front-end work.

With AI coding agents, that bottleneck is gone. Because we already have our design system in code, I can sit down with Claude Code and turn an ideation concept into a real, working, hyper-realistic prototype in minutes instead of days.

## Hyper-realistic prototypes and real A/B/C testing

Anyone who has tried to build a serious interactive prototype in Figma knows how frustrating it gets. Once a flow has conditional logic, real form inputs, dynamic filtering or multiple states, Figma prototypes turn into a spiderweb of fragile links full of weird bugs. On top of that, Figma's performance degrades fast as soon as a file grows heavy, and you end up spending hours or even days polishing fake interactions that still break during a demo.

Prototyping straight in code changes user testing completely.

Because the prototype runs in a real browser using real design system components, users can type real values, resize windows, navigate with a keyboard, trigger real validation states and interact with realistic data. It feels like testing a finished product, not clicking through a fragile slideshow.

Even better, speed unlocks real **A/B/C testing** during ideation. Instead of burning a whole week perfecting one Figma flow and getting attached to it, I can generate three meaningfully different approaches on three branches in an afternoon and put all three in front of real users the next day. Bad assumptions die early, winning directions stand out immediately, and you never waste engineering sprints building an unproven guess.

## VS Code + Claude Code vs Figma Make

A lot of designers ask why not just use [Figma Make](https://www.figma.com/make/) if you want AI-generated prototypes. I tried it, and for real product teams it makes very little sense to me.

With Figma Make you burn through Figma AI credits, wait longer for generations, work inside a closed sandbox, and still end up with something detached from your actual engineering codebase.

Compare that to opening [VS Code](https://code.visualstudio.com/) (or whatever code editor you prefer) and working with Claude Code directly inside your product repository. If your repo is set up with the right `CLAUDE.md`, custom agent skills and design system context, the LLM already knows your tokens, your real components, your layout patterns and your accessibility rules.

Working right inside the repo gives you real advantages immediately:

- Every exploration lives cleanly on a [Git](https://git-scm.com/) branch with full history, diffs and easy rollbacks.
- You can inspect and test states in [Storybook](https://storybook.js.org/) alongside your real component library.
- You are not burning extra vendor credits inside a sluggish browser canvas just to recreate components that already exist in code.
- When an idea wins user testing, you hand engineers a working branch built with real components instead of a flat picture they have to translate from scratch.

## The business reality: time, money and speed to market

Moving from a senior role to a Staff Product Designer changes how you evaluate tools. You stop looking only at what feels comfortable for designers and start paying much closer attention to business impact, budgets, performance and how fast a team can get a validated product to market.

Look closely at the real cost of keeping Figma at the center of a modern product organization:

- Expensive per-seat subscriptions for designers, plus extra Dev Mode seats for engineers, plus AI credit packs on top.
- Hundreds of hours spent every year keeping Figma libraries manually synced with production code (and they still drift apart).
- Weeks lost in translation between "final" Figma screens and what engineering actually ships, followed by endless QA rounds fixing spacing, states and responsive quirks.

In a market-first world where shipping validated features quickly directly affects revenue and competitiveness, paying all that money and burning all that calendar time just to maintain a parallel fake version of your software is hard to justify. Prototyping directly in code gets you closer to ready-to-market software from day one, lowers rework, and saves real money.

## UX designers need to get more technical

For this workflow to work, UX designers have to step out of their comfort zone and get comfortable with technical tools: [GitHub](https://github.com/), basic Git (creating a branch, committing, opening a pull request) and a real code editor like VS Code.

I hear plenty of pushback from designers who say they are not engineers and do not want to touch a terminal. Here is the thing: if you genuinely care about UX and love building real products, picking up the basics of Git and VS Code is really not hard anymore. You do not need to memorize commands or debug complex build configs alone. An LLM like Claude Code will guide you through 95% of the technical steps, explain errors in plain language and handle the heavy syntax while you focus on user flows, edge cases, copy, hierarchy and interaction quality.

The barrier to entry has never been lower, and the gap between designers who can ship working prototypes in a repo and designers who only push pixels in static tools is growing wider every month.

## Figma had a great run, now it is time to move on

Just like Photoshop gave way to Sketch, and Sketch gave way to Figma, design tools always have an expiration date. Figma served our industry well for years, especially when code and design lived in two completely separate worlds.

That world is fading fast. If your team already has a design system in code and you are still spending days nursing slow, buggy Figma prototypes and paying for seats and credits to fake interactivity, you are wasting both your time and your company's money. Open a code editor, wire up your repo context, prototype directly with AI, and test the real thing.
