# PureX

**English** | [简体中文](https://github.com/kabuda2077/pure-x/blob/main/README.zh-CN.md)

A lightweight layout userscript for the 2026 X web UI. Currently focused on reading width and sidebar organization, keeping the implementation minimal.

CSS is injected at `document-start` to avoid layout flicker and runtime overhead. Settings are stored locally in your userscript manager with no network requests. GPL-3.0 licensed.

[![Install on Greasy Fork](https://img.shields.io/badge/Greasy%20Fork-Install%20PureX-670000?style=for-the-badge)](https://greasyfork.org/en/scripts/611177-purex-clean-widescreen-sidebar-customizer-for-new-x-twitter)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-0f1419?style=for-the-badge)](https://github.com/kabuda2077/pure-x/blob/main/LICENSE)

---

## Before & After

![](https://raw.githubusercontent.com/kabuda2077/pure-x/main/assets/preview-compare.png)

## Settings Panel

![](https://raw.githubusercontent.com/kabuda2077/pure-x/main/assets/preview-panel.png)

---

## Features

- **Hide Right Sidebar & Widen Feed**: Hiding the right column automatically centers the left navigation and main timeline. Adjust content width smoothly from `600 px` to `1200 px` (click `600 / 800 / 1000 / 1200` ticks to jump directly).
- **One-Click Collapsible Left Sidebar**: Adds a quiet collapse/expand button at the bottom of the left sidebar to switch between the full rail and a `72px` icon-only mode. State persists across reloads across Chrome / Edge, Firefox / Zen, and other major browsers.
- **Customize Navigation & Floating Buttons**: Click pills in the settings panel to hide or restore all 14 left navigation items (including Calls, Grok, Money, History, Creator Studio, Articles, and Premium), the Post button, and the bottom-right floating Grok / Chat buttons.
- **Master Pause Toggle & Live Changes**: Pause or resume the script from the top of the settings panel whenever you want to compare or temporarily revert to the default X layout, without disabling it in your userscript manager. All changes apply immediately without reloading.
- **Matches Native X UI**: Monochrome settings card that automatically follows X's Light / Dim / Lights Out themes and English / Chinese interface languages.

---

## Why Built for the New X

After X migrated to its new frontend architecture (Tailwind + Base UI + CSS Grid), many third-party widescreen and sidebar scripts relying on obfuscated class names or legacy `data-testid` selectors broke.

PureX drives the new X's own CSS custom properties (`--x-main-column-width`, `--x-timeline-max-width`, `--x-sidebar-open`, `--x-sidebar-expanded`) directly:
- Widens both the main column and inner tweet cards together, avoiding the mismatch where the outer container grows while tweets stay stuck at `600px`.
- Only applies to pages with a sidebar (timeline, post details, profiles), leaving full-screen Chat and Grok pages untouched.
- Lets the browser's CSS engine handle layout changes instead of polling or mutating the DOM repeatedly.

---

## Installation & Usage

Install a userscript manager first: [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/), or [ScriptCat](https://docs.scriptcat.org/).

- **Greasy Fork (Recommended, auto-updates)**: [Install from Greasy Fork](https://greasyfork.org/en/scripts/611177-purex-clean-widescreen-sidebar-customizer-for-new-x-twitter)
- **GitHub Raw**: [Install `pure-x.user.js` directly](https://raw.githubusercontent.com/kabuda2077/pure-x/main/pure-x.user.js)

> **Chrome / Edge Note**: Under Manifest V3, make sure **Allow User Scripts** is enabled on your userscript manager's extension details page.

Three ways to open the settings panel:
1. Click **PureX** at the bottom of the left sidebar
2. Press **`Alt + X`**
3. Select **PureX Layout Settings (Alt+X)** from your userscript manager menu

---

## Feedback

If an X update breaks anything or you have suggestions, please open an issue on [GitHub Issues](https://github.com/kabuda2077/pure-x/issues). If you find this script useful, a star on the [GitHub repository](https://github.com/kabuda2077/pure-x) is always appreciated.
