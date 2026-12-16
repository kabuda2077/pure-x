# PureX

Clean widescreen & sidebar customizer built natively for the **new X (Twitter) 2026 UI** (Tailwind + CSS Grid).

专为 **新版 X（2026 新架构）** 打造的轻量纯净宽屏脚本：隐藏右侧栏与冗余导航，基于原生 CSS 变量无损加宽内容区，实时生效免刷新。

---

## Install / 安装

Requires [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).

- **Greasy Fork (Recommended / 推荐)**: [Install from Greasy Fork](https://greasyfork.org/zh-CN/scripts/611177-purex-clean-widescreen-sidebar-customizer-for-new-x-twitter)
- **GitHub Raw**: [Install `pure-x.user.js`](https://raw.githubusercontent.com/kabuda2077/pure-x/main/pure-x.user.js)

---

## Features / 核心特性

- **Built for the New X Architecture / 原生适配新版架构**
  - Uses X's native CSS custom properties (`--x-main-column-width`, `--x-timeline-max-width`, `--x-sidebar-wide`) and semantic selectors instead of brittle obfuscated class names.
  - Widens both the main column and inner tweet feed together cleanly without breaking full-screen Chat or Grok pages.
- **Full Sidebar & Floating Button Control / 侧边栏与悬浮球精细隐藏**
  - One toggle to hide the entire right sidebar and re-center your reading canvas.
  - Individual toggles for all 14 left navigation items (including **Calls, Grok, Money, History/Bookmarks, Creator Studio, Articles, Premium**), Post button, compact icon-only rail (`72px`), and bottom-right floating Grok/Chat buttons.
- **Native UI & Live Preview / 原生质感与实时生效**
  - Seamlessly integrated into the left navigation bar (exact hover pill & typography match), plus `Alt + X` shortcut and Tampermonkey menu entry.
  - Transparent backdrop floating panel with instant live preview — drag the width slider (`600–1200 px`) or flip any switch without reloading.
  - Auto-adapts to Light / Dim / Lights Out themes and Chinese / English UI languages.
- **Zero Bloat & Privacy First / 零性能损耗与隐私安全**
  - Pure CSS layout engine injected at `document-start` (no flash of unstyled content, no heavy DOM polling).
  - 100% local execution, zero network requests, zero tracking.

---

## Usage / 使用方式

Open the settings panel via any of the following:
- Click **PureX / 纯净布局** at the bottom of the left navigation bar
- Press `Alt + X`
- Click **PureX Layout Settings** in the Tampermonkey / Violentmonkey menu

---

## License

[MIT](./LICENSE)
