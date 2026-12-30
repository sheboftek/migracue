---
title: "Privacy of MigraCue Pressure, the Chat Tool"
desc: "What MigraCue Pressure receives when you ask about the air pressure in a chat, who else sees it, how long it is kept, and how to stop it."
crumb: Privacy
---
# Privacy of MigraCue Pressure

Last updated: December 30, 2026

This page is about the tool you add to a chat assistant such as Claude or ChatGPT. The MigraCue iPhone app has [its own privacy policy](https://sheboftek.github.io/migrainepal/privacy.html). The two are not connected: the tool never sees your diary, and the app never sees your chats.

**In short:** the tool receives the name of a town, answers with the weather, and forgets the question. No account, no cookies, no ads, no health data.

## What we receive

- **The town and, if given, the country** that your assistant sends. We use them once, to find the forecast. They are not written to our logs or any database.
- **Technical data of the connection:** IP address, time, address called, size, and the kind of program that called. This is usually the server of your chat assistant, not your own device. We use it only to keep the tool running and to stop misuse.

We do not receive your name, your email address, your chat or your device's location. Please don't put personal or health details in the name of a town.

## On our website

The page [Barometric pressure today](/barometric-pressure-today/) uses the same server. The town you type is sent to it, used once and not stored. If you choose "Use my location", your browser asks you first. Your position is rounded to about 10 km before it leaves your device, used once to find the nearest town, and not stored either. Our visitor counter notes that a town was looked up, never which one.

## Who else is involved

- **Google Cloud and Firebase** run the tool for us and keep the technical data above.
- **MET Norway** gives the forecast. Our server sends it the position of the town, rounded to about one kilometer. It sees our server's address, not yours.
- **Your chat assistant**, such as Claude or ChatGPT, handles your conversation under its own privacy policy.

The card has a button to the MigraCue app in the App Store. Nothing opens unless you press it, and the link contains nothing about you or your question. Apple's privacy policy applies there.

We do not sell data, share it for advertising or use it to train AI models.

## How long it is kept

- The town: only while your question is answered.
- The forecast for a town's position: in memory, without any link to who asked, until it is replaced or the server restarts.
- The technical logs: 30 days in our Google Cloud logs. Firebase Hosting may keep IP addresses for a few months to detect misuse.

## Your choices

Turn the tool off or remove it in the settings of your chat assistant at any time. From then on we receive nothing. For questions, or to ask about data we may hold, write to {{mail}}.

If this page changes, the date at the top changes too.

How the tool works is on its [help page](/pressure-tool/).
