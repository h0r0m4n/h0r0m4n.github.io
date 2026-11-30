---
title: Why Safari on iOS is still hard to beat for pure usability
description: "Developers love criticizing Safari, and many of those complaints are fair. Still, from a pure usability point of view on iOS, its Favorites, Reading List and SMS autofill beat other browsers."
category: Design
date: 2020-10-12
---

With iOS 14 finally letting people change their default browser last month, my feed has been full of developers celebrating that they can ditch [Safari](https://www.apple.com/safari/) for [Chrome](https://www.google.com/chrome/) or [Firefox](https://www.mozilla.org/firefox/). And to be fair, I completely understand why web developers complain about Safari.

If you build web apps for a living, Safari on iOS can be genuinely frustrating. Apple forces every third-party browser on iOS to use [WebKit](https://webkit.org/) under the hood, updates are mostly tied to yearly iOS releases, and important platform features lag behind. We still do not have Web Push notifications on iOS, [PWA](https://web.dev/progressive-web-apps/) support feels half-hearted, [Intelligent Tracking Prevention](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) now wipes script-writable storage after seven days of inactivity, `100vh` still behaves awkwardly with the dynamic address bar, and it took until Safari 14 just to get WebP support.

All of those criticisms are valid from a developer perspective. From a pure usability perspective as an everyday user on an iPhone though, I still think Safari is one of the best mobile browsers out there.

## Simplicity and bookmarks that actually make sense

What I appreciate most about Safari on iOS is how simple and direct the interface stays. When you open a new tab, your Favorites are right there in front of you as a clean grid of touch-friendly icons. One tap and you are on the site you visit every day.

Compare that to almost every other mobile browser. In Chrome, Firefox and [Edge](https://www.microsoft.com/edge) on iOS, bookmarks are buried several taps deep inside menus and submenus. Even worse, they insist on splitting your saved links into separate "Mobile Bookmarks" and "Desktop Bookmarks" folders.

That has never made any sense to me. The web is one web, not two separate worlds. If I bookmark an article, a tool or a client staging link on my Mac, I want it in the exact same place when I pick up my iPhone five minutes later. Safari's iCloud sync keeps one unified list of Favorites and bookmarks across Mac, iPad and iPhone, and it syncs fast without asking me to dig through a "Desktop Bookmarks" folder on my phone.

## Small UX details you notice every single day

Beyond the clean layout, Safari gets a handful of everyday interactions right that other browsers either ignore or make clumsy.

One of my favorites is SMS security code autofill using the standard `autocomplete="one-time-code"` attribute that Apple introduced in iOS 12:

```html
<input
  type="text"
  inputmode="numeric"
  autocomplete="one-time-code"
  name="verification_code">
```

When a bank or web app sends a six-digit login code by SMS, Safari reads the incoming message and puts the code right on top of the keyboard. One tap fills the field and you move on, without switching to Messages, trying to remember six numbers, and switching back. As a designer and developer, it is one of those tiny touches that removes real friction from a flow everyone hates.

Another feature I use constantly is Reading List. Saving an article for later takes two taps, it syncs across all my devices via iCloud, and with the "Automatically Save Offline" setting turned on I can read long posts on a flight or in the subway with zero connection. Pair that with Reader View for clean typography, and I rarely feel the need to install separate read-it-later apps like [Pocket](https://getpocket.com/) or [Instapaper](https://www.instapaper.com/).

## Where Safari still falls short: iCloud Keychain

Not everything in Apple's ecosystem is great, and password management is where I have real complaints.

Autofilling a saved login inside Safari works fine, sure, but [iCloud Keychain](https://support.apple.com/en-us/HT204085) is still a pretty barebones way to manage passwords. There is no standalone app for it, so whenever you need to look up a password manually you have to dig into the system Settings app on iOS or open Safari Preferences on Mac. You do not get folders, tags, secure notes, or a clean way to share credentials with a family member or a team. And the moment you have to log into something on a Windows or Linux machine, you are stuck.

For serious password management, dedicated cross-platform tools like [1Password](https://1password.com/) or [Bitwarden](https://bitwarden.com/) are still miles ahead of iCloud Keychain.

## Still my default on iOS

I hope developers keep pushing Apple to fix Safari's WebKit limitations and ship missing web standards faster, and I really hope Apple gives password management a proper standalone experience one day.

Even with those flaws though, once I actually tried switching my default browser on iOS 14, I went right back to Safari within a few days. Clean Favorites on every new tab, fast unified bookmark sync, offline Reading List and one-tap SMS autofill add up to a calmer, faster mobile browsing experience than anything else on the App Store.
