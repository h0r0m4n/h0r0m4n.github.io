---
title: Why native apps still beat hybrid frameworks on accessibility and UX
description: Why choosing between native iOS/Android and hybrid frameworks like Ionic is a core UX and accessibility decision, not just an engineering shortcut, and why designers need to actually learn native platforms.
category: Accessibility
date: 2019-10-16
---

Every time a company plans a new mobile app, the exact same conversation happens in the first kickoff meeting: "Can we just build it once with [Ionic](https://ionicframework.com/) or a hybrid framework so we don't have to pay for separate iOS and Android teams?"

Usually that decision gets made by engineering managers and stakeholders as a pure budget and staffing call, without ever involving UX designers. That is a huge mistake. Choosing between native and hybrid is not just a technical implementation detail; it directly shapes the core user experience and accessibility of the product.

## The illusion of "write once" with Ionic

I have worked on and audited several hybrid mobile apps built with Ionic and [Apache Cordova](https://cordova.apache.org/), and on paper the pitch always sounds tempting: write HTML, CSS and JavaScript once, wrap it inside a WebView, and ship to both stores.

In practice, you feel the compromises almost immediately. Scrolling inertia feels slightly off, navigation transitions stutter on mid-range phones, keyboard appearance pushes fixed headers around awkwardly, and every time iOS or Android updates its system design language, your CSS-faked native components suddenly look dated and broken.

What bothers me way more than slightly janky animations though is **accessibility**.

## Real users do not use default phone settings

A surprising number of designers and developers still assume everyone uses their phone at factory default settings. They do not.

Millions of people customize their phones every single day just to read and operate them comfortably:

- They bump up the system font size (sometimes all the way to extra-large accessibility sizes) because default 16pt body copy is tiring or impossible to read.
- They turn on **Bold Text** across the entire operating system to make thin typefaces legible.
- They enable **Reduce Motion** because zooming transitions, bouncing modals and parallax effects trigger real motion sickness and headaches.
- They turn on **Increase Contrast**, **Button Shapes**, or navigate the whole phone with VoiceOver on iOS and TalkBack on Android.

Respecting those preferences is not an optional edge case you tack on after launch. It is part of how real people use their devices, which makes it core UX.

When you build a native iOS app with UIKit (or a native Android app with standard platform components), a massive amount of this works out of the box. iOS gives you **Dynamic Type** so text scales automatically across the interface, respects Bold Text and Reduce Motion natively, handles VoiceOver focus order predictably, and delivers native haptics and gesture navigation without writing fragile JavaScript hacks.

Inside a hybrid WebView framework like Ionic, almost all of that breaks by default. System font scaling is often ignored completely unless engineers manually bridge OS settings into CSS, Reduce Motion rarely maps cleanly to custom JavaScript transitions, and screen readers frequently choke on fake HTML modals and nested `<div>` buttons. Saving money upfront by picking a hybrid wrapper almost always ends up taxing your users' accessibility and costing way more to patch later.

## The other half of the problem: designers do not learn native

To be fair, engineers and budgets are not the only reason native mobile apps suffer. A lot of UX and UI designers simply do not know what it actually means to design natively, especially for iOS.

Because most of us grew up designing for the web, we take a desktop layout, shrink it to 375px, invent custom navigation bars, custom back buttons, custom datepickers and fixed pixel text sizes, and then hand it to iOS developers who have to fight UIKit just to build our non-native ideas.

Part of that confusion comes from documentation too. While [Google's Material Design](https://material.io/design/) gives you tons of visual specs, spacing diagrams and ready-made component blueprints, [Apple's Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) can feel frustrating at first. Apple does not hand you everything as a copy-paste UI template; the guidelines are principle-driven and sometimes sparse on concrete visual examples.

If you want to design great native apps, you actually have to care enough to dig deeper: read the HIG carefully, sit down with iOS engineers to understand how real UIKit components behave when Dynamic Type hits 200% or when a user turns on Reduce Motion, and spend time studying the best native craft in the industry.

Look closely at apps like [Things 3](https://culturedcode.com/things/), [Bear](https://bear.app/), [Overcast](https://overcast.fm/) or [Fantastical](https://flexibits.com/fantastical). Change your iPhone's font size, flip on Bold Text and Reduce Motion, turn on VoiceOver, and watch how gracefully those apps adapt without losing an ounce of personality or polish. You will learn more about real native UX in one evening studying those apps than from a hundred Dribbble shots.

## Respect the platform and respect the user

Hybrid frameworks might still make sense for a quick internal prototype or a throwaway conference app. For a real consumer or enterprise product that people rely on every day, going native gives you speed, platform conventions and out-of-the-box accessibility that WebViews simply cannot match.

UX designers need to have a real voice in that architecture decision, and we need to hold ourselves to a higher standard by actually learning how native platforms work. When you respect the operating system, you respect the people using it.
