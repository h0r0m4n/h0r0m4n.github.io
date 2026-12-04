---
title: Why local and on-device tools matter more than ever
description: "After recent supply-chain attacks like the Notion third-party breach and growing AI security risks, why reducing cloud exposure with local tools like Minutes, a home NAS and on-device AI is the practical move."
category: AI
date: 2026-12-04
---

Over the last few months we have seen yet another wave of security incidents hitting major tech companies, with private user data exposed or lost. The more these breaches happen, the more convinced I am that keeping everything in third-party cloud tools by default is becoming a serious risk.

Four years ago [I wrote about why old-school in-house infrastructure still makes sense](/blog/why-old-school-infrastructure-still-beats-the-cloud-for-most-projects/) mainly from a cost and simplicity perspective. Today, the bigger reason to move back toward local and on-device software is security and control.

## Supply-chain attacks and the hidden cloud chain

A recent incident that really made me think was what happened with [Notion](https://www.notion.com/) in late 2026.

Most users assume that when they pay for a big product like Notion, their notes and AI chats stay completely inside Notion's own walls. In reality, modern cloud products rely on a chain of external vendors and subprocessors. In Notion's case, their own core servers were not even directly breached. Instead, attackers broke into a third-party AI inference provider they used behind the scenes (Fireworks AI), and Notion AI chat transcripts, including confidential business notes and pasted credentials, ended up exposed anyway.

In security this is called a **supply-chain attack** (or third-party vendor breach), and it highlights a simple truth about your **attack surface**: the more cloud services, APIs and hidden subprocessors sit between you and your data, the more places exist where things can go wrong. Even if the main company you trust does everything right, one weak vendor further down the chain is enough to leak your data.

## AI is raising the stakes for encryption and security

On top of third-party leaks, AI itself is changing the security equation fast.

As LLMs and frontier AI models become smarter, faster and more capable at finding vulnerabilities, automating exploits and accelerating cryptanalysis, even the security assumptions we trusted for years are under pressure. There are already serious warnings and ongoing discussions across the industry about how quickly AI could weaken older encryption standards or make previously intercepted encrypted data vulnerable much sooner than expected.

You do not need to be a security researcher to see where this is heading. If sensitive notes, meeting audio, personal documents and credentials sit on ten different cloud platforms, you are hoping that none of those companies, none of their subprocessors, and none of their stored backups ever get compromised. Personally, I believe these incidents are only going to become more frequent, so it makes much more sense to reduce exposure now rather than wait.

## Moving my own workflow on-device: Minutes and a home NAS

For me, acting on this does not mean disconnecting from the internet. It just means choosing local, on-device tools whenever a cloud service is not strictly necessary, just like [moving my presentations to local Markdown with Slidev](/blog/why-i-stopped-using-powerpoint-and-cloud-tools-for-slidev/).

One switch that worked really well for me recently is [Minutes](https://github.com/silverstein/minutes), an open-source app for meeting transcription and voice recognition. Instead of inviting a third-party cloud bot into every call and uploading hours of sensitive work conversations to external servers, Minutes runs small local models directly on my machine and saves transcripts as plain Markdown files. My audio stays on my laptop, it works offline, and there is no cloud account or third-party AI vendor in the middle.

At home, I also started investing properly in my own **NAS**. My personal documents, family photos, notes and archives now live on storage I physically own. Everything works completely offline when I am at home, and whenever I travel or work away from my desk I still have secure remote access to my own files without handing them over to big cloud drives.

## Credit where it is due: Apple's hybrid on-device direction

To be fair, not every large tech company is ignoring this shift. [Apple](https://www.apple.com/) is one of the few big players actively pushing a more sensible hybrid model with its new Siri architecture.

Running everyday requests and smaller models locally on-device first, and only sending heavier reasoning tasks to encrypted, verifiable Private Cloud Compute servers that do not store user data, is a much healthier direction than streaming every voice clip and document straight to third-party cloud APIs. It is not a replacement for owning your own files locally, of course, yet it proves that mainstream software does not have to send everything to the cloud by default.

## Minimize the channels that can be attacked

No setup is 100% immune to security threats, whether local or in the cloud. Still, every cloud app you replace with a clean, local, open-source tool or your own hardware shrinks the number of external channels that can be attacked or leaked without your knowledge.

With modern laptops easily running small local AI models and home NAS hardware being more reliable than ever, keeping your data on-device is no longer just for privacy purists. In 2026, it is simply the smartest default.
