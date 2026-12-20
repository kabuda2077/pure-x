# PureX

[English](https://github.com/kabuda2077/pure-x/blob/main/README.md) | **简体中文**

适配 2026 新版 X 的轻量布局脚本。目前专注于页面排版与侧栏整理，保持轻量化实现。

在页面加载初期直接注入 CSS，无闪烁、无额外性能开销；配置仅保存在本地，不发起网络请求，GPL-3.0 开源。

[![Greasy Fork 安装](https://img.shields.io/badge/Greasy%20Fork-Install%20PureX-670000?style=for-the-badge)](https://greasyfork.org/zh-CN/scripts/611177-purex-clean-widescreen-sidebar-customizer-for-new-x-twitter)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-0f1419?style=for-the-badge)](https://github.com/kabuda2077/pure-x/blob/main/LICENSE)

---

## 开启前后对比

![](https://raw.githubusercontent.com/kabuda2077/pure-x/main/assets/preview-compare.png)

## 设置面板

![](https://raw.githubusercontent.com/kabuda2077/pure-x/main/assets/preview-panel.png)

---

## 功能

- **隐藏右侧栏并居中加宽**：隐藏整个右侧栏后，左侧导航与主时间线自动居中；内容区宽度可在 `600–1200 px` 间实时拖动调节（点击 `600 / 800 / 1000 / 1200` 刻度可直接跳转）。
- **一键收起左侧栏**：在左侧栏底部加入「收起侧栏 / 展开侧栏」按钮，可平滑切换至 `72px` 图标模式并记住状态，支持 Chrome / Edge、Firefox / Zen 等浏览器。
- **自定义左侧导航与悬浮球**：在设置面板中点击胶囊即可隐藏或恢复全部 14 项左侧导航（包含新版呼叫、Grok、Money、历史/书签、创作者工作室、文章、Premium）及「帖子」按钮，也可隐藏右下角 Grok 与聊天悬浮球。
- **顶部总开关与实时生效**：面板顶部提供总开关，需要对照或临时切回原版布局时可一键暂停，不用去脚本管理器里禁用脚本；所有调整即时生效，无需刷新。
- **贴近原版界面**：黑白简洁面板，自动跟随 X 的亮白 / 暗蓝 / 纯黑主题与中英文语言。

---

## 为什么专为新版 X 重写

X 升级为新的前端架构（Tailwind + Base UI + CSS Grid）后，许多针对旧架构编写、依赖混淆类名或旧 `data-testid` 的第三方宽屏与侧栏脚本大面积失效。

PureX 直接使用新版 X 自身的原生 CSS 变量（`--x-main-column-width`、`--x-timeline-max-width`、`--x-sidebar-open`、`--x-sidebar-expanded`）来控制版面：
- 主栏和推文内容同步加宽，不会出现外框变宽但推文仍缩在 600px 的情况；
- 仅在带侧栏的时间线、详情页和个人主页生效，不影响全屏聊天与 Grok 页面；
- 不靠高频监听 DOM 反复修改样式，改动直接由浏览器 CSS 引擎完成。

---

## 安装与使用

需要先安装用户脚本管理器：[Tampermonkey](https://www.tampermonkey.net/)、[Violentmonkey](https://violentmonkey.github.io/) 或 [ScriptCat](https://docs.scriptcat.org/)。

- **Greasy Fork（推荐，自动更新）**：[前往 Greasy Fork 安装](https://greasyfork.org/zh-CN/scripts/611177-purex-clean-widescreen-sidebar-customizer-for-new-x-twitter)
- **GitHub Raw**：[直接安装 `pure-x.user.js`](https://raw.githubusercontent.com/kabuda2077/pure-x/main/pure-x.user.js)

> **Chrome / Edge 提示**：Manifest V3 下安装脚本管理器后，需要在扩展详情页开启 **「允许运行用户脚本（Allow User Scripts）」**。

打开设置面板的三种方式：
1. 点击左侧栏底部的 **「纯净布局 / PureX」**
2. 按快捷键 **`Alt + X`**
3. 点击脚本管理器菜单中的 **「PureX 布局设置 (Alt+X)」**

---

## 反馈

如遇 X 改版导致失效或有建议，欢迎在 [GitHub Issues](https://github.com/kabuda2077/pure-x/issues) 反馈。如果这个脚本对你有帮助，也欢迎去 [GitHub 仓库](https://github.com/kabuda2077/pure-x) 点个 Star。
