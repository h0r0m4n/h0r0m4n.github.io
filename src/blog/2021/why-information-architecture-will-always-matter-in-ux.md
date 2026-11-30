---
title: Why Information Architecture will always matter in UX
description: "Information Architecture is often reduced to drawing a quick sitemap before jumping into UI design. Why real IA is still the foundation of complex digital products, with practical examples."
category: Design
date: 2021-05-18
---

If you follow product design discussions right now, almost everything revolves around UI craft: [Figma](https://www.figma.com/) component libraries, auto-layout tricks, design tokens, animations and polished visual case studies. Meanwhile, one of the oldest and most important disciplines in UX, Information Architecture (IA), gets pushed to the side or skipped completely.

Part of the problem is that a lot of people in our industry do not really understand what Information Architecture is anymore. On many projects I see IA treated as a one-hour deliverable where someone draws a quick sitemap with six boxes in a diagram tool, gets a thumbs-up from a stakeholder, and immediately opens Figma to design screens.

A sitemap is not Information Architecture. It is just one small picture of a hierarchy. And when teams skip real IA work on complex products, you can usually feel the damage for years.

## What Information Architecture actually covers

If you go back to the classic UX literature, especially [Information Architecture: For the Web and Beyond](https://www.oreilly.com/library/view/information-architecture-4th/9781491913529/) (the "polar bear book" by Louis Rosenfeld, Peter Morville and Jorge Arango) and [Abby Covert](https://abbycovert.com/)'s [How to Make Sense of Any Mess](https://www.howtomakesenseofanymess.com/), IA is about how you structure, organize and label shared information environments so people can understand where they are and find what they need.

In practice, it sits at the intersection of three messy things: business context (goals, constraints, internal politics, technology), content (data types, volume, ownership, existing structure) and users (their actual tasks, vocabulary and mental models).

To make those three align, real IA works across four connected systems:

1. Organization systems, which decide how information is grouped and structured (by task, by object, by audience, chronologically or across multiple facets).
2. Labeling systems, which decide what every section, action and category is called so users recognize it immediately without decoding internal jargon.
3. Navigation systems, which help people move through the product and always know where they are relative to the rest of the system.
4. Search systems, which cover what gets indexed, how results are ranked, how synonyms work and how users filter down large sets of results.

Notice that none of this is about colors, rounded corners or button styles. You can have the cleanest design system in the world, and if these four systems are broken, users will still get lost and frustrated.

## Example 1: The enterprise portal shaped like an org chart

One of the most common IA disasters happens in large B2B portals, banking platforms and enterprise software.

Imagine a company with four internal departments: Retail Operations, Billing Services, Legal & Compliance, and Client Support. When they build a self-service portal for their customers, nobody sits down to do real IA research, so the top navigation ends up mirroring the company's internal org chart:

```text
Portal (org-chart structure)
├── Retail Services
│   ├── Active Plans
│   └── Upgrade Requests
├── Billing & Finance
│   ├── Monthly Statements
│   └── Tax Documents
├── Legal & Compliance
│   ├── Signed Contracts
│   └── Renewal Terms
└── Support Center
    ├── Open Tickets
    └── Change Account Details
```

From the inside of the company, this looks completely logical because every director sees their own department in the menu. From the customer's point of view, it makes zero sense.

Suppose a customer wants to check when their current contract expires, download the last invoice for it, and update the billing address on that same contract. In the org-chart structure, those three closely related actions are scattered across Legal & Compliance, Billing & Finance, and Support Center. The user has to guess how the company is organized internally just to finish one basic task.

A proper object-and-task-oriented IA reorganizes the exact same content around what the user actually thinks about:

```text
Portal (user-centered structure)
├── My Contracts
│   └── [Contract #402]
│       ├── Overview & Renewal Terms
│       ├── Statements & Tax Documents
│       ├── Signed Agreements
│       └── Billing Details
├── Requests & Support
└── Account & Permissions
```

Nothing in the visual design had to change to fix the core usability problem. Changing the underlying information model turned a frustrating scavenger hunt into a predictable place where everything related to a contract lives together.

## Example 2: Multi-faceted technical catalogs

Hierarchies alone break down fast once a product grows past a few hundred items.

Consider a technical catalog with 50,000 industrial components or software modules. Take a single item: a wireless high-temperature sensor used in factory HVAC systems. Where does it belong in a rigid folder tree?

- Under **Sensors > Temperature**?
- Under **Wireless Devices**?
- Under **Industrial Automation > HVAC**?
- Under **By Manufacturer**?

If you force everything into one strict parent-child tree, three out of four users will look in the wrong branch first. Worse, different roles enter the exact same catalog with completely different mental models: an engineer filters by voltage range and operating temperature, a procurement manager searches by part number or availability, and a maintenance technician browses by the machine they are repairing.

This is where real IA moves beyond simple trees into faceted classification, polyhierarchy and controlled vocabularies. Instead of duplicating the same product page in four categories (or building a giant five-level mega-menu nobody can scan), every item has one canonical home and clean structured metadata:

- Category: Temperature Sensor
- Connectivity: Wireless
- Industry: Industrial HVAC
- Operating range: -40C to 125C
- Manufacturer: Brand X

Now browsing, filtering and search all work on the same underlying taxonomy. Users can start from their own mental model and narrow down 50,000 items to 6 relevant results in three clicks.

## Example 3: Labeling, URLs and invisible friction

Even a solid structure falls apart when the labeling system is sloppy.

I have audited complex dashboards where the navigation had "Settings", "Preferences", "Configuration" and "Account" all at the same time. Nobody on the team could even explain the difference between them without clicking through every screen. The same happens when marketing invents clever names for core features (calling a basic document archive "Knowledge Universe" or renaming "Invoices" to "Financial Hub"). Users do not want clever labels; they want boring, unmistakable words that match the terms already in their head.

URL structure is part of IA too, even though almost nobody talks about it anymore. Compare `/accounts/acme/contracts/2021/` with `/app/view.do?id=9842&tab=3`. A clean, predictable URL acts as an extra breadcrumb, tells users where they sit in the hierarchy, and stays understandable when someone pastes it into an email or Slack message.

## Old-school UX methods that still work

The reason IA gets skipped so often is that doing it properly feels slow and unglamorous. You do not get flashy mockups to show off in a design review at the end of week one.

Instead, you do classic, old-school UX work.

It usually starts with a content inventory and audit: actually listing every page, object, data field and document that exists today, seeing what is duplicated, outdated or owned by nobody. It is tedious spreadsheet work, and it almost always uncovers structural problems nobody knew existed.

Next comes card sorting. In an open card sort, you give real users cards with your content items and ask them to group things in a way that makes sense to them, and name those groups in their own words. That exposes how users actually think about the domain. Later, a closed card sort tests whether your proposed categories hold up under real use.

Finally, before drawing a single UI component, you can run a text-only tree test with a tool like [Treejack](https://www.optimalworkshop.com/treejack/) from [Optimal Workshop](https://www.optimalworkshop.com/). You give participants concrete tasks ("Find where to download your 2020 tax certificate") and measure how many go straight to the right branch without visual cues hiding a broken hierarchy.

Running a tree test on a plain text outline takes a couple of days and saves months of engineering rework later.

## Why IA will never go out of date

Design tools change every few years. Front-end frameworks change even faster. Visual trends come and go in cycles.

What does not change is how human beings make sense of complex information. Whether someone is navigating a dense enterprise web application, a mobile app, a documentation portal or a voice interface, they still rely on clear structure, predictable grouping and unambiguous language.

UI design makes a product look clear and feel pleasant to use, and good engineering makes it fast and reliable. Information Architecture is what makes it actually understandable in the first place. That is why, no matter how modern our tools get, IA will always sit at the core of real UX work.
