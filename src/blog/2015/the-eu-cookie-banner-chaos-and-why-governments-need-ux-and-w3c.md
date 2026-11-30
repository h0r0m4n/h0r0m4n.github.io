---
title: The EU cookie banner chaos and why governments need UX and W3C
description: "What happens when privacy laws are written with zero UX designers, zero accessibility experts and zero collaboration with the W3C: a broken web buried under useless cookie banners."
category: Accessibility
date: 2015-06-18
---

Try browsing European websites over the last couple of weeks, especially since the June 2 enforcement deadline in Italy under the [EU ePrivacy Directive (2009/136/EC)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009L0136). Before you can read a headline, look up a phone number or open a menu, almost every single site hits you in the face with a giant cookie banner.

Protecting people's privacy online is a completely valid goal. The problem is not the intention behind the law. The problem is what happens when governments write rules for the web with zero UX designers, zero accessibility experts and zero collaboration with the [W3C](https://www.w3.org/).

What we got is pure chaos.

## Banner blindness instead of real privacy

Every website is now forced to invent its own notice: sticky bars at the top, banners covering the bottom, full-screen modals blocking the page, vague warnings written in dense legal language, and links to 2,000-word privacy policies nobody has time to read.

Any UX designer could have predicted what real human beings would do in about five seconds. Nobody reads fifty different cookie policies a day while trying to check train times or read a recipe. People immediately develop banner blindness and click "Accept" or "OK" as fast as possible just to get the annoying box out of their way.

So the law did not actually educate users or give them meaningful control over tracking. It just trained everyone to click "OK" blindly on every popup they see, which is arguably worse for security and privacy than where we started.

## A disaster for mobile and accessibility

If cookie banners are annoying on a big desktop monitor, on a smartphone and for assistive technologies they are a genuine mess.

On a small 320px or 375px phone screen, a chunky fixed cookie banner easily eats up a third or half of the viewport, covering main navigation, search bars or call-to-action buttons. Some banners fail to dismiss properly on mobile Safari, and others shift the whole page down right as you are about to tap a link.

For keyboard and screen reader users, the accessibility damage is even worse:

- Most hastily added cookie scripts inject a `<div>` at the very end of the HTML document with `position: fixed`, so keyboard users have to tab through the entire page just to reach the "Close" button, or never know the banner is blocking the screen at all.
- Many banners use clickable `<span>` or `<a>` elements with no proper focus states, low color contrast, and unlabeled "X" icons that screen readers cannot explain.
- Full-screen cookie overlays rarely manage focus properly, leaving keyboard users trapped behind the modal on the dimmed page underneath.

When millions of websites are suddenly forced under threat of fines to bolt on third-party banner plugins overnight, accessibility is always the first casualty.

## This should have been solved with the W3C at the browser level

The most frustrating part of this whole mess is that asking every individual website to interrupt every visitor is completely the wrong architecture.

Consent and cookie preferences belong in the **browser**, not in ten million inconsistent JavaScript popups.

If European lawmakers had actually worked alongside the W3C and browser vendors like [Mozilla](https://www.mozilla.org/), Google, Apple and Microsoft, we could have had a clean, standardized, legally enforceable browser-level mechanism, building on work like the W3C's [Do Not Track](https://www.w3.org/TR/tracking-dnt/) specification and native browser privacy controls.

Think how simple that would be from a UX and accessibility point of view: you configure your privacy preference once inside your browser settings, in clear human language, with proper keyboard and screen reader support built in by the browser vendor. From that moment on, every website receives your preference automatically over HTTP and has to respect it by law. Zero banners, zero extra third-party scripts slowing down every page, and actual informed choice for users.

Instead, regulators ignored browser-level standards, left websites scrambling to interpret vague national guidelines, and handed the whole web a broken user experience.

## Can you just avoid cookies altogether?

For large commercial sites running ad networks and retargeting campaigns, avoiding profiling cookies in 2015 is obviously difficult. For portfolios, blogs, documentation and smaller company sites though, it is often much easier than people think to skip third-party tracking cookies completely and avoid needing a heavy blocking banner in the first place.

A few practical habits help a lot:

- Use HTML5 [Web Storage](https://www.w3.org/TR/webstorage/) (`localStorage` and `sessionStorage`) when you only need to save simple, local UI state on the user's machine (like a collapsed sidebar or a draft form) instead of shipping cookies back and forth on every HTTP request.
- Remove official third-party social share embeds (Facebook Like boxes, Twitter widgets, YouTube iframes loaded eagerly) that silently drop profiling cookies the second a page loads. Plain HTML share links and `youtube-nocookie.com` embeds do the job with zero tracking.
- If you only need basic traffic numbers, rely on plain server access logs or simple anonymized first-party analytics instead of dropping third-party ad trackers on every page.

It takes a bit more discipline than pasting five marketing snippets into `<head>`, yet the side effect is a faster, lighter website that actually respects visitors instead of nagging them with a popup. Until governments start bringing UX designers, accessibility specialists and web standards bodies to the table before passing digital laws, keeping our own sites clean is the best defense we have.
