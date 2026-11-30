---
title: Switching from macOS to Linux with Omarchy
description: After years with macOS as my main operating system, I switched to DHH's Omarchy (Quattro) on a Lenovo Legion 7a with an Apple Studio Display. Here is why it makes me smile every day.
category: Tools
date: 2026-09-18
---

Over the years I have used Windows, [Ubuntu](https://ubuntu.com/) and [macOS](https://www.apple.com/macos/) regularly for different projects and machines, but macOS was always my main daily operating system. For design and front-end work it stayed predictable, fonts looked sharp, hardware just worked, and I never felt a real push to leave it behind.

This month I finally made a jump I never really expected to make: I moved my primary daily workstation over to Linux, specifically [Omarchy](https://omarchy.org/).

Once again I have to blame [David Heinemeier Hansson (DHH)](https://dhh.dk/) for sending me down a rabbit hole, just like [when he wrote about leaving the cloud](/blog/why-old-school-infrastructure-still-beats-the-cloud-for-most-projects/). I jumped in fairly late compared to early adopters, starting straight with **Omarchy 4 (Quattro)** after it came out in August, and I was genuinely caught off guard by how mature, fast and stable it already feels.

## Built for people who love computers

Omarchy is built on [Arch Linux](https://archlinux.org/) and the [Hyprland](https://hyprland.org/) tiling window manager, wrapped in a unified desktop shell and opinionated defaults. DHH talks a lot about building an operating system for people who genuinely love computers, where using your machine feels fast, intentional and fun again instead of bloated, noisy and corporate.

Usually, trying Arch Linux means spending an entire weekend reading wikis, picking a display manager, configuring audio, tweaking scaling and fixing broken font rendering. Omarchy skips all of that pain. Installation takes minutes, drivers work out of the box, and the whole system is ridiculously snappy and stable from the very first boot.

What really stood out to me is that out of the box it already covers everything 95% of developers, designers and power users actually need every day. You sit down, log in, and you are immediately productive without fighting your operating system.

## Window management you will miss everywhere else

The biggest shift coming from macOS is Hyprland's tiling window management.

On macOS and Windows you spend half your day dragging floating windows around, resizing edges with a mouse, hunting behind overlapping apps and trying to line two screens up cleanly. In Omarchy, windows snap into clean, balanced splits automatically, and jumping between workspaces or moving an app to another screen happens instantly from the keyboard.

Once your fingers learn those shortcuts, there is no going back. The moment you sit back down at a macOS or Windows laptop and start manually dragging title bars around, you almost want to cry because you miss Omarchy immediately.

## Themes that actually feel designed

As a designer, one of the biggest reasons I never lasted long on Linux desktops in the past was visual inconsistency. You would install five apps and every single one looked like it came from a different decade and a different toolkit.

Omarchy's theme system changes that completely. Switching a theme updates your entire environment cleanly across the top bar, window borders, terminal and core apps in one go. Everything shares the same visual rhythm and color palette, so the whole desktop feels cohesive and cared for rather than hacked together.

## The plugins I use every day

Omarchy 4's plugin ecosystem makes it easy to customize the desktop and top bar without maintaining fragile custom shell scripts. I like keeping my setup minimal, so right now I run a small set of plugins I genuinely use every day:

- [CPU](https://plugins.omarchy.org/plugin.html?id=dansmith888.cpu) to keep an eye on live CPU usage right in the bar.
- [GPU](https://plugins.omarchy.org/plugin.html?id=dansmith888.gpu) for GPU stats (I prefer having CPU and GPU as separate plugins rather than one combined widget).
- [Darky](https://plugins.omarchy.org/plugin.html?id=mehiel.darky) to automatically switch my themes between day and night.
- [Notification Center](https://plugins.omarchy.org/plugin.html?id=jankeesvw.notification-center) for a clean, simple notification history without clutter.
- [Webcam](https://plugins.omarchy.org/plugin.html?id=io.github.kristoferlund.webcam) for a quick camera preview before jumping into meetings.

Installing or removing a plugin takes seconds, and the bar stays fast and clean.

## Debugging and tweaking the OS with your own AI agent

Another huge reason Linux feels completely different in 2026 compared to ten years ago is how well Omarchy works with AI agents right at the operating system level.

Because everything on Arch and Hyprland lives in readable plain-text config files, logs and standard CLI tools, you can point whichever AI agent you prefer directly at your system to debug an issue or customize your setup. Instead of digging through ten-year-old forum threads when you want to tweak a Hyprland window rule, adjust a monitor layout, inspect a systemd service or diagnose a weird Bluetooth hiccup, you just ask your agent of choice. It reads the real config files and logs, explains what is going on, and helps you fix it in seconds.

Having that kind of open, scriptable OS paired with your own agent completely removes the old fear of breaking Linux. You stay in full control, you are not locked into one vendor's built-in assistant, and customizing your machine becomes fun instead of stressful.

## Hardware: Lenovo Legion 7a and Apple Studio Display

To give Linux a fair shot instead of keeping it stuck in a half-baked dual boot I would never open, I picked up a dedicated laptop: a 15-inch [Lenovo Legion 7a](https://www.lenovo.com/) with an AMD Ryzen AI Max+ 392, 64GB of unified memory and 3TB of SSD storage.

Omarchy runs on this machine like a dream. Everything from Wi-Fi and Bluetooth to power management and smooth animations works with zero drama, and having 64GB of fast unified memory makes heavy multitasking, local builds and running local tools feel completely instant.

The part I was most nervous about was my desk monitor: an [Apple Studio Display](https://www.apple.com/studio-display/) (1st generation). Apple hardware on Linux has a reputation for being tricky, especially around brightness controls, cameras and audio. To my surprise, everything works properly out of the box: full 5K resolution, refresh rate, auto-brightness, the built-in webcam, the speakers, and single-cable USB-C charging for the laptop.

Plugging in one USB-C cable at my desk and watching the Studio Display light up at full 5K with audio, webcam and power all working cleanly just like on a MacBook was the exact moment I knew I could live on this setup full time.

## Why it makes me smile every day

Switching your primary operating system after more than a decade on macOS is never a casual move, and I genuinely did not expect to enjoy the transition this much.

Omarchy feels like something extraordinary happening in desktop computing right now. It brings back the feeling that your computer belongs to you, responds instantly to what you want to do, and gets better every week alongside a passionate community. I am really excited to be part of it, and it is rare for an operating system to genuinely make me smile every single day when I sit down to work.
