---
title: Building a small device lab with Browsersync and DevTools throttling
description: Why testing only on flagship phones and office Wi-Fi hides real UX problems, how to build a low-cost device lab with mid-range and budget hardware, and how I use Browsersync and Chrome DevTools throttling.
category: Development
date: 2017-06-15
---

Almost every design and development team I meet tests their website the exact same way: on a fast MacBook Pro, inside Chrome's responsive viewport mode, and maybe once on a brand new iPhone 7 or Galaxy S8 connected to fast office Wi-Fi.

Everything looks smooth, animations run at 60fps, and pages load in half a second. Then the site goes live and real users start complaining that scrolling feels janky, forms lag when typing, and the homepage takes eight seconds to appear on a train.

That gap is why I strongly believe every web team (and even solo freelancers) should invest in a small physical **device lab**, and pair it with [Browsersync](https://www.browsersync.io/) and network throttling.

## Skip the flagships, buy budget and mid-range phones

When people hear "device lab", they immediately imagine spending thousands of euros on every new flagship smartphone. That misses the whole point.

If your product runs fast and feels responsive on a two-year-old budget Android phone, it will fly on a flagship iPhone. The reverse is almost never true.

A small, practical device lab in 2017 only needs four or five real machines:

- A budget or mid-range Android phone like a [Moto G](https://www.motorola.com/) or a Samsung Galaxy J series (this is where heavy JavaScript and unoptimized images expose themselves immediately).
- An older small-screen iPhone like an iPhone 5s or iPhone SE (still plenty of people browsing at 320px wide).
- One mid-range tablet like an older iPad or Android tablet to catch awkward portrait/landscape breakpoints.
- A cheap Windows laptop with Edge and Internet Explorer 11 if your audience includes corporate offices.

You do not need a big budget to put this together. The easiest low-cost way to start is asking friends and coworkers for the old phones sitting dead in their desk drawers, picking up two refurbished mid-range Android devices for under €100 each, plugging them into a simple multi-port USB charging hub, and checking if there is a community [Open Device Lab](https://opendevicelab.com/) near your city you can visit for free.

## Syncing every screen with Browsersync

Testing on five physical devices manually gets annoying fast if you have to type URLs, reload five browsers and scroll to the same section five times in a row.

That is where [Browsersync](https://www.browsersync.io/) saves hours every week. It spins up a local network URL (something like `http://192.168.1.42:3000`) that every phone and tablet on your Wi-Fi can open at once, and then mirrors your scroll position, clicks, form inputs and live CSS updates across every connected screen simultaneously.

For quick static prototypes or HTML work, you can launch it straight from the terminal in one line:

```bash
browser-sync start --server "dist" --files "dist/css/*.css, dist/*.html"
```

When I want full control inside a project (for example proxying a local WordPress or Kirby site and keeping scroll, clicks and forms synced across the lab), I drop a small `bs-config.js` file in the repo:

```js
module.exports = {
  proxy: 'client-site.local',
  files: ['dist/css/*.css', 'dist/js/*.js', 'templates/**/*.php'],
  ghostMode: {
    clicks: true,
    forms: true,
    scroll: true
  },
  open: false,
  notify: false
};
```

And run it with `browser-sync start --config bs-config.js`. Now when I scroll down a landing page on my laptop, all four phones on the desk stand scroll in sync at the exact same time. When I tap a navigation menu or fill in a checkout field on one phone, every other screen mirrors it. You immediately spot layout shifts, cut-off headings, sticky headers covering inputs, and slow touch responses across every screen size in one pass.

## Low-cost simulation with Chrome DevTools throttling

Even if you only own one phone right now, you still have zero excuse for testing only on fast office broadband and a desktop CPU.

[Chrome DevTools](https://developer.chrome.com/devtools) has built-in throttling that gets you surprisingly close to real-world pain:

- Open the **Network** tab and switch from `No throttling` to **Slow 3G** or **Fast 3G** (with `Disable cache` checked). Suddenly you feel real latency and limited bandwidth, and you see immediately if your web fonts hide text for four seconds or if a 2MB hero image blocks the whole page.
- Open the **Performance** tab and set **CPU throttling** to `4x slowdown` or `6x slowdown`. This simulates a weak mobile processor struggling to parse big JavaScript bundles, run scroll listeners or repaint expensive CSS shadows.
- Combine that with Android remote debugging via `chrome://inspect` over USB (and Safari Web Inspector for iOS) so you can inspect live DOM and network waterfalls directly on the physical phones in your lab.

## Why cloud services like BrowserStack are not enough

People often ask why bother keeping physical phones on a desk when you can just pay for a cloud testing service like [BrowserStack](https://www.browserstack.com/).

BrowserStack is genuinely useful when you need to check a quick layout bug on an obscure Windows browser or an older Safari version you do not own. For testing real mobile usability though, streaming a remote device inside a browser window does not replace holding the phone in your hand.

First, there is always video and input latency over the network, so scrolling and tapping feel sluggish even when the actual website is fast, making it hard to tell whether a laggy animation is your code or the remote stream. Second, clicking a virtual phone screen with a desktop mouse hides everything about physical ergonomics: you never feel how awkward a top-left button is to reach with one thumb, or how tight two links sit next to each other on a small touch screen.

Just as important are real-world physical conditions. Holding a cheap phone in your hands lets you see your product with your own eyes under harsh office lighting, outdoors in sunlight, with screen glare, on low brightness or on a budget LCD display with weak contrast. Those details expose thin fonts and low-contrast grays in seconds in a way a calibrated MacBook screen running BrowserStack never will.

## Speed and responsiveness are core UX

We spend a lot of time talking about visual polish, animations and new front-end frameworks, yet one of the most crucial parts of good user experience is simply making sure a product loads fast and reacts smoothly when a real person taps and scrolls on an average phone.

Setting up a small, cheap device lab with Browsersync and making 3G/CPU throttling part of your regular workflow changes how you design and code. Once you watch your own site choke on a €100 Android phone over a throttled 3G connection, you start caring about clean markup, lean JavaScript and real performance in a way a fast MacBook will never teach you.
