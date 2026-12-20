// ==UserScript==
// @name         PureX - Clean Widescreen & Sidebar Customizer for New X (Twitter)
// @name:zh-CN   PureX - 新版 X/Twitter 纯净宽屏与侧边栏定制
// @name:zh-TW   PureX - 新版 X/Twitter 純淨寬螢幕與側邊欄客製化
// @namespace    https://github.com/kabuda2077/pure-x
// @version      0.2.3
// @description  Lightweight pure-CSS layout enhancer for the new X (2026 Tailwind/Grid UI). Hide right sidebar, collapse left rail in one click, customize nav items & floating buttons, pause/resume anytime, and widen timeline smoothly.
// @description:zh-CN 专为新版 X（2026 新架构）打造的轻量纯净宽屏脚本：隐藏右侧栏、一键折叠左侧栏、定制导航项与悬浮球、一键暂停恢复，基于原生 CSS 变量无损加宽内容区，实时生效免刷新。
// @description:zh-TW 專為新版 X（2026 新架構）打造的輕量純淨寬螢幕腳本：隱藏右側欄、一鍵收合左側欄、客製化導覽項與懸浮球、一鍵暫停恢復，基於原生 CSS 變數無損加寬內容區，即時生效免重整。
// @author       kabuda2077
// @license      GPL-3.0-only
// @homepageURL  https://github.com/kabuda2077/pure-x
// @supportURL   https://github.com/kabuda2077/pure-x/issues
// @match        https://x.com/*
// @match        https://twitter.com/*
// @match        https://mobile.x.com/*
// @match        https://mobile.twitter.com/*
// @icon         https://abs.twimg.com/favicons/twitter.3.ico
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// ==/UserScript==

(function () {
    'use strict';
    /* global unsafeWindow */

    const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    // =========================================================================
    // 国际化（自动跟随 X 页面语言或浏览器语言）
    // =========================================================================
    const I18N = {
        zh: {
            menuCmd: 'PureX 布局设置 (Alt+X)',
            navLabel: '纯净布局',
            navTitle: 'PureX 布局设置 (Alt+X)',
            railCollapseLabel: '收起侧栏',
            railExpandLabel: '展开侧栏',
            railCollapseTitle: '收起左侧栏',
            railExpandTitle: '展开左侧栏',
            panelTitle: 'PureX 布局',
            pausedTag: '已暂停',
            masterToggleAria: '启用或暂停 PureX',
            secCanvas: '画布与右侧栏',
            contentWidth: '内容区宽度',
            hideRightColumn: '隐藏整个右侧栏',
            hideFloatGrok: '隐藏右下角 Grok 悬浮球',
            hideFloatChat: '隐藏右下角聊天悬浮球',
            hideLeftPostBtn: '「帖子」发布按钮',
            secLeftNav: '左侧导航项',
            hiddenCount: (n) => (n ? `已隐藏 ${n} 项` : '全部显示'),
            reset: '恢复默认',
            done: '完成',
            nav: {
                hideLeftHome: '主页',
                hideLeftExplore: '探索',
                hideLeftNotif: '通知',
                hideLeftFollow: '关注',
                hideLeftChat: '聊天',
                hideLeftCalls: '呼叫',
                hideLeftGrok: 'Grok',
                hideLeftMoney: 'Money',
                hideLeftHistory: '历史 / 书签',
                hideLeftCreator: '创作者工作室',
                hideLeftArticles: '文章',
                hideLeftPremium: 'Premium',
                hideLeftProfile: '个人资料',
                hideLeftMore: '更多'
            }
        },
        en: {
            menuCmd: 'PureX Layout Settings (Alt+X)',
            navLabel: 'PureX',
            navTitle: 'PureX Layout Settings (Alt+X)',
            railCollapseLabel: 'Collapse',
            railExpandLabel: 'Expand',
            railCollapseTitle: 'Collapse sidebar',
            railExpandTitle: 'Expand sidebar',
            panelTitle: 'PureX Layout',
            pausedTag: 'Paused',
            masterToggleAria: 'Enable or pause PureX',
            secCanvas: 'Canvas & Right Sidebar',
            contentWidth: 'Content Width',
            hideRightColumn: 'Hide Right Sidebar',
            hideFloatGrok: 'Hide Floating Grok Button',
            hideFloatChat: 'Hide Floating Chat Button',
            hideLeftPostBtn: 'Post Button',
            secLeftNav: 'Left Navigation',
            hiddenCount: (n) => (n ? `${n} hidden` : 'All shown'),
            reset: 'Reset',
            done: 'Done',
            nav: {
                hideLeftHome: 'Home',
                hideLeftExplore: 'Explore',
                hideLeftNotif: 'Notifications',
                hideLeftFollow: 'Follow',
                hideLeftChat: 'Chat',
                hideLeftCalls: 'Calls',
                hideLeftGrok: 'Grok',
                hideLeftMoney: 'Money',
                hideLeftHistory: 'History',
                hideLeftCreator: 'Creator Studio',
                hideLeftArticles: 'Articles',
                hideLeftPremium: 'Premium',
                hideLeftProfile: 'Profile',
                hideLeftMore: 'More'
            }
        }
    };

    const getLocale = () => {
        const lang = (document.documentElement?.lang || navigator.language || 'en').toLowerCase();
        return lang.startsWith('zh') ? I18N.zh : I18N.en;
    };

    // =========================================================================
    // 配置项定义（默认按高频纯净阅读预设）
    // =========================================================================
    const LEFT_NAV_ITEMS = [
        { key: 'hideLeftHome', defaultVal: false, selector: 'a[href="/home"]' },
        { key: 'hideLeftExplore', defaultVal: false, selector: 'a[href="/explore"]' },
        { key: 'hideLeftNotif', defaultVal: false, selector: 'a[href="/notifications"]' },
        { key: 'hideLeftFollow', defaultVal: false, selector: 'a[href="/i/connect_people"]' },
        { key: 'hideLeftChat', defaultVal: false, selector: 'a[href="/i/chat"], a[href="/messages"]' },
        { key: 'hideLeftCalls', defaultVal: true, selector: 'a[href="/i/calls"]' },
        { key: 'hideLeftGrok', defaultVal: true, selector: 'a[href="/i/grok"]' },
        { key: 'hideLeftMoney', defaultVal: true, selector: 'a[href="/i/money"]' },
        { key: 'hideLeftHistory', defaultVal: false, selector: 'a[href="/i/history"], a[href="/i/bookmarks"]' },
        { key: 'hideLeftCreator', defaultVal: true, selector: 'a[href^="/i/jf/creators"], a[href*="/creator"]' },
        { key: 'hideLeftArticles', defaultVal: true, selector: 'a[href="/compose/articles"]' },
        { key: 'hideLeftPremium', defaultVal: true, selector: 'a[href="/i/premium_sign_up"], [data-testid="premium-signup-tab"]' },
        { key: 'hideLeftProfile', defaultVal: false, selector: 'a[aria-label="个人资料"], a[aria-label="Profile"], a[aria-label="個人資料"], a[aria-label="プロフィール"]' },
        { key: 'hideLeftMore', defaultVal: false, selector: '> button:not(#purex-nav-btn)' }
    ];

    const DEFAULTS = {
        enabled: true,
        hideRightColumn: true,
        hideFloatGrok: true,
        hideFloatChat: true,
        hideLeftPostBtn: false,
        compactLeftRail: false,
        mainWidth: 820
    };
    for (const item of LEFT_NAV_ITEMS) {
        DEFAULTS[item.key] = item.defaultVal;
    }

    const STORAGE_KEY = 'purex_mvp_config_v1';
    const clampWidth = (v) => Math.min(1200, Math.max(600, Number(v) || DEFAULTS.mainWidth));

    const Store = {
        state: { ...DEFAULTS },

        load() {
            try {
                const saved = GM_getValue(STORAGE_KEY, null);
                if (saved && typeof saved === 'object') {
                    this.state = { ...DEFAULTS, ...saved };
                }
            } catch {
                this.state = { ...DEFAULTS };
            }
            this.state.mainWidth = clampWidth(this.state.mainWidth);
        },

        save() {
            try {
                GM_setValue(STORAGE_KEY, { ...this.state });
            } catch {}
        },

        reset() {
            this.state = { ...DEFAULTS };
            this.save();
        }
    };

    // =========================================================================
    // 核心布局样式引擎（基于 2026 新版 X 原生 CSS 变量与 Grid 结构）
    // =========================================================================
    const LayoutEngine = {
        styleId: 'purex-layout-style',
        styleEl: null,
        suppressRailTransition: true,

        unlockRailTransition(syncReflow = false) {
            if (!this.suppressRailTransition) return;
            this.suppressRailTransition = false;
            this.apply();
            if (syncReflow) {
                const sb = document.querySelector('div:has(> div > a[aria-label="X"])');
                if (sb) void sb.offsetWidth;
            }
        },

        buildCss() {
            const s = Store.state;
            if (!s.enabled) return '';
            const width = clampWidth(s.mainWidth);
            const rules = [];

            // 1. 仅在含 <main> 且同级存在 <aside> 的页面生效，不误伤全屏聊天或 Grok 页
            if (s.hideRightColumn) {
                rules.push(`
                    div:has(> div > div > main):has(aside) {
                        --x-main-column-width: ${width}px !important;
                        --x-timeline-max-width: ${width}px !important;
                        max-width: none !important;
                    }
                    div:has(> div > main):has(aside) {
                        grid-template-columns: auto minmax(0, var(--x-main-column-width, ${width}px)) !important;
                        justify-content: center !important;
                    }
                    div:has(> main):has(> aside) {
                        grid-template-columns: minmax(0, 1fr) !important;
                    }
                    div:has(> main) > aside {
                        display: none !important;
                    }
                `);
            } else if (width !== 600) {
                rules.push(`
                    div:has(> div > div > main):has(aside) {
                        --x-main-column-width: ${width}px !important;
                        --x-timeline-max-width: ${width}px !important;
                        max-width: min(100vw, ${width + 680}px) !important;
                    }
                `);
            }

            // 2. 左侧栏收起为紧凑图标模式（统一覆盖 --x-sidebar-open 与 --x-sidebar-expanded，兼顾 Chrome 与 Firefox/Zen）
            if (s.compactLeftRail) {
                rules.push(`
                    div:has(> div > a[aria-label="X"]),
                    div:has(> #purex-bottom-tools) {
                        --x-sidebar-open: 0 !important;
                        --x-sidebar-expanded: 0 !important;
                        ${this.suppressRailTransition ? 'transition: none !important;' : ''}
                    }
                `);
            }

            // 3. 左侧导航逐项隐藏（严格限定在主导航 nav 内，零误伤）
            const navScope = 'nav:has(a[href="/home"])';
            const hiddenSelectors = [];
            for (const item of LEFT_NAV_ITEMS) {
                if (!s[item.key]) continue;
                item.selector.split(',').forEach((part) => {
                    hiddenSelectors.push(`${navScope} ${part.trim()}`);
                });
            }
            if (hiddenSelectors.length > 0) {
                rules.push(`${hiddenSelectors.join(',\n')} { display: none !important; }`);
            }

            // 4. 左侧发帖按钮隐藏
            if (s.hideLeftPostBtn) {
                rules.push(`div:has(> #sidebar-compose-post), #sidebar-compose-post { display: none !important; }`);
            }

            // 5. 右下角 Grok / 聊天悬浮圆球
            if (s.hideFloatGrok) {
                rules.push(`
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="Grok"]),
                    div.pointer-events-none.fixed > div:has(> button[aria-label*="Grok"]) {
                        display: none !important;
                    }
                `);
            }
            if (s.hideFloatChat) {
                rules.push(`
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="聊天"]),
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="聊天室"]),
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="訊息"]),
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="Chat"]),
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="Messages"]),
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="チャット"]) {
                        display: none !important;
                    }
                `);
            }

            return rules.join('\n');
        },

        apply() {
            const target = document.head || document.documentElement;
            if (!target) return;
            if (!this.styleEl || !this.styleEl.isConnected) {
                this.styleEl = document.getElementById(this.styleId) || document.createElement('style');
                this.styleEl.id = this.styleId;
                target.appendChild(this.styleEl);
            } else if (document.head && this.styleEl.parentElement !== document.head) {
                document.head.appendChild(this.styleEl);
            }
            const css = this.buildCss();
            if (this.styleEl.textContent !== css) {
                this.styleEl.textContent = css;
            }
        }
    };

    // =========================================================================
    // UI 主题检测 + 左侧栏原生入口 + 无蒙版实时预览面板
    // =========================================================================
    const UI = {
        uiStyleId: 'purex-ui-style',
        panelId: 'purex-settings-modal',
        toolsWrapId: 'purex-bottom-tools',
        navBtnId: 'purex-nav-btn',
        railToggleId: 'purex-rail-toggle',
        activeClose: null,

        getTheme() {
            const bg = document.body ? getComputedStyle(document.body).backgroundColor : 'rgb(255, 255, 255)';
            const m = bg.match(/\d+/g);
            if (m && m.length >= 3) {
                const [r, g, b] = m.map(Number);
                if (r < 15 && g < 15 && b < 15) {
                    return {
                        bg: '#000000',
                        bgHover: 'rgba(231, 233, 234, 0.04)',
                        pillHover: 'rgba(231, 233, 234, 0.1)',
                        text: '#e7e9ea',
                        muted: '#71767b',
                        border: '#2f3336',
                        trackOff: '#3e4144',
                        rangeTrack: '#2f3336',
                        shadow: 'rgba(255, 255, 255, 0.2) 0px 0px 15px, rgba(255, 255, 255, 0.15) 0px 0px 3px 1px',
                        accent: '#eff3f4',
                        accentHover: '#d7dbdc',
                        accentFg: '#0f1419',
                        accentHalo: 'rgba(239, 243, 244, 0.16)',
                        chipBg: 'transparent',
                        chipBorder: '#2f3336',
                        chipHover: 'rgba(231, 233, 234, 0.06)',
                        chipHiddenBg: '#16181c',
                        chipHiddenFg: '#71767b'
                    };
                }
                if (r < 60 && g < 60 && b < 80) {
                    return {
                        bg: '#15202b',
                        bgHover: 'rgba(247, 249, 249, 0.04)',
                        pillHover: 'rgba(247, 249, 249, 0.1)',
                        text: '#f7f9f9',
                        muted: '#8b98a5',
                        border: '#38444d',
                        trackOff: '#3d5466',
                        rangeTrack: '#38444d',
                        shadow: 'rgba(136, 153, 166, 0.2) 0px 0px 15px, rgba(136, 153, 166, 0.15) 0px 0px 3px 1px',
                        accent: '#eff3f4',
                        accentHover: '#d7dbdc',
                        accentFg: '#0f1419',
                        accentHalo: 'rgba(239, 243, 244, 0.16)',
                        chipBg: 'transparent',
                        chipBorder: '#38444d',
                        chipHover: 'rgba(247, 249, 249, 0.06)',
                        chipHiddenBg: '#1e2732',
                        chipHiddenFg: '#8b98a5'
                    };
                }
            }
            return {
                bg: '#ffffff',
                bgHover: 'rgba(15, 20, 25, 0.035)',
                pillHover: 'rgba(15, 20, 25, 0.08)',
                text: '#0f1419',
                muted: '#536471',
                border: '#eff3f4',
                trackOff: '#cfd9de',
                rangeTrack: '#e1e8ed',
                shadow: 'rgba(101, 119, 134, 0.2) 0px 0px 15px, rgba(101, 119, 134, 0.15) 0px 0px 3px 1px',
                accent: '#0f1419',
                accentHover: '#272c30',
                accentFg: '#ffffff',
                accentHalo: 'rgba(15, 20, 25, 0.12)',
                chipBg: '#ffffff',
                chipBorder: '#cfd9de',
                chipHover: 'rgba(15, 20, 25, 0.05)',
                chipHiddenBg: '#eff3f4',
                chipHiddenFg: '#536471'
            };
        },

        ensureUiStyles() {
            const target = document.head || document.documentElement;
            if (!target || document.getElementById(this.uiStyleId)) return;
            const style = document.createElement('style');
            style.id = this.uiStyleId;
            style.textContent = `
                div:has(> #${this.toolsWrapId}) {
                    transition-property: --x-sidebar-expanded, --x-sidebar-open !important;
                }
                #${this.toolsWrapId} {
                    display: flex;
                    flex-direction: column;
                    flex-shrink: 0;
                    padding: 4px 12px 2px;
                    width: 100%;
                    box-sizing: border-box;
                }
                .px-tool-btn {
                    display: flex;
                    align-items: center;
                    height: 44px;
                    width: calc(48px + (100% - 48px) * var(--x-sidebar-expanded, 1));
                    padding: 0;
                    border: none;
                    background: transparent;
                    color: var(--px-tool-fg, #536471);
                    cursor: pointer;
                    font-family: inherit;
                    line-height: 20px;
                    box-sizing: border-box;
                    transition: color 0.12s ease, opacity 0.16s ease;
                    outline: none;
                }
                .px-tool-btn:hover,
                .px-tool-btn:focus-visible {
                    color: var(--px-tool-fg-hover, #0f1419);
                }
                .px-tool-btn .px-nav-pill {
                    display: inline-flex;
                    align-items: center;
                    height: 100%;
                    width: fit-content;
                    max-width: 100%;
                    min-width: 0;
                    padding: 8px 10px;
                    border-radius: 9999px;
                    transition: background-color 0.1s ease;
                    box-sizing: border-box;
                }
                .px-tool-btn:hover .px-nav-pill,
                .px-tool-btn:focus-visible .px-nav-pill {
                    background: var(--color-btn-ghost-hover, rgba(128, 128, 128, 0.12));
                }
                .px-tool-btn .px-nav-icon {
                    width: 28px;
                    height: 28px;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .px-tool-btn .px-nav-label {
                    padding-inline-start: calc(20px * var(--x-sidebar-expanded, 1));
                    padding-inline-end: calc(12px * var(--x-sidebar-expanded, 1));
                    max-width: calc(200px * var(--x-sidebar-expanded, 1));
                    opacity: var(--x-sidebar-expanded, 1);
                    font-size: 16px;
                    font-weight: 500;
                    line-height: 20px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                #${this.railToggleId}[data-disabled="true"] {
                    display: none !important;
                }
                #${this.navBtnId}[data-disabled="true"] {
                    opacity: 0.45;
                }
                #${this.navBtnId}[data-disabled="true"]:hover {
                    opacity: 0.85;
                }
                .px-body[data-disabled="true"] {
                    opacity: 0.42;
                    pointer-events: none;
                }
                @media (max-width: 1279px) {
                    #${this.railToggleId} { display: none !important; }
                }

                #${this.panelId} {
                    position: fixed;
                    inset: 0;
                    z-index: 100000;
                    background: transparent;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 16px;
                    font-family: inherit;
                    -webkit-font-smoothing: antialiased;
                }
                #${this.panelId}, #${this.panelId} * {
                    box-sizing: border-box;
                }
                .px-card {
                    width: 400px;
                    max-width: 100%;
                    max-height: 90vh;
                    display: flex;
                    flex-direction: column;
                    border-radius: 16px;
                    background: var(--px-bg);
                    color: var(--px-text);
                    box-shadow: var(--px-shadow);
                    overflow: hidden;
                }
                .px-header {
                    padding: 18px 20px 14px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    border-bottom: 1px solid var(--px-border);
                    flex-shrink: 0;
                }
                .px-title-group {
                    display: flex;
                    align-items: baseline;
                    gap: 8px;
                }
                .px-title {
                    font-size: 18px;
                    font-weight: 700;
                    letter-spacing: -0.02em;
                    line-height: 22px;
                }
                .px-status {
                    font-size: 12px;
                    font-weight: 400;
                    color: var(--px-muted);
                }
                .px-body {
                    display: flex;
                    flex-direction: column;
                    overflow-y: auto;
                    transition: opacity 0.16s ease;
                }
                .px-section {
                    padding: 14px 0 6px;
                    border-bottom: 1px solid var(--px-border);
                }
                .px-section:last-child {
                    border-bottom: none;
                    padding-bottom: 16px;
                }
                .px-sec-head {
                    display: flex;
                    align-items: baseline;
                    justify-content: space-between;
                    padding: 0 20px 6px;
                }
                .px-sec-title {
                    font-size: 14px;
                    font-weight: 700;
                    color: var(--px-text);
                    letter-spacing: -0.01em;
                }
                .px-sec-meta {
                    font-size: 12px;
                    font-weight: 400;
                    color: var(--px-muted);
                    font-variant-numeric: tabular-nums;
                }
                .px-slider-block {
                    padding: 6px 20px 14px;
                }
                .px-slider-top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                }
                .px-row-label {
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--px-text);
                    line-height: 20px;
                }
                .px-width-val {
                    font-size: 14px;
                    font-weight: 700;
                    color: var(--px-text);
                    font-variant-numeric: tabular-nums;
                }
                .px-range-shell {
                    position: relative;
                    height: 24px;
                    display: flex;
                    align-items: center;
                }
                .px-range-track {
                    position: absolute;
                    left: 0;
                    right: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    height: 6px;
                    border-radius: 9999px;
                    background: var(--px-range-track);
                    pointer-events: none;
                    z-index: 0;
                }
                .px-range {
                    position: relative;
                    z-index: 2;
                    -webkit-appearance: none;
                    appearance: none;
                    width: 100%;
                    height: 24px;
                    outline: none;
                    cursor: pointer;
                    margin: 0;
                    padding: 0;
                    background: transparent;
                    border: none;
                }
                .px-range::-webkit-slider-runnable-track {
                    height: 6px;
                    background: transparent;
                }
                .px-range::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 20px;
                    height: 20px;
                    margin-top: -7px;
                    border-radius: 50%;
                    background: var(--px-bg);
                    border: 2.5px solid var(--px-accent);
                    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
                    transition: transform 0.12s ease, box-shadow 0.14s ease;
                }
                .px-range:hover::-webkit-slider-thumb {
                    transform: scale(1.06);
                    box-shadow: 0 0 0 6px var(--px-accent-halo), 0 1px 4px rgba(0, 0, 0, 0.2);
                }
                .px-range:active::-webkit-slider-thumb {
                    transform: scale(1.1);
                    box-shadow: 0 0 0 8px var(--px-accent-halo), 0 1px 4px rgba(0, 0, 0, 0.22);
                }
                .px-range::-moz-range-track {
                    height: 6px;
                    background: transparent;
                    border: none;
                }
                .px-range::-moz-range-thumb {
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    background: var(--px-bg);
                    border: 2.5px solid var(--px-accent);
                    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
                    box-sizing: border-box;
                }
                .px-range-ticks {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 3px;
                    font-size: 12px;
                    font-weight: 400;
                    line-height: 16px;
                    color: var(--px-muted);
                    font-variant-numeric: tabular-nums;
                }
                .px-range-ticks span {
                    cursor: pointer;
                    transition: color 0.12s ease;
                }
                .px-range-ticks span:hover {
                    color: var(--px-text);
                }
                .px-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 10px 20px;
                    cursor: pointer;
                    user-select: none;
                    transition: background-color 0.1s ease;
                }
                .px-row:hover {
                    background: var(--px-bg-hover);
                }
                .px-switch {
                    position: relative;
                    width: 38px;
                    height: 22px;
                    flex-shrink: 0;
                    cursor: pointer;
                }
                .px-switch input {
                    opacity: 0;
                    width: 0;
                    height: 0;
                    position: absolute;
                }
                .px-slider {
                    position: absolute;
                    inset: 0;
                    border-radius: 9999px;
                    background: var(--px-track-off);
                    transition: background-color 0.16s ease;
                }
                .px-slider::before {
                    content: "";
                    position: absolute;
                    width: 18px;
                    height: 18px;
                    left: 2px;
                    top: 2px;
                    border-radius: 50%;
                    background: #ffffff;
                    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22);
                    transition: transform 0.16s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.16s ease;
                }
                .px-switch input:checked + .px-slider {
                    background: var(--px-accent);
                }
                .px-switch input:checked + .px-slider::before {
                    transform: translateX(16px);
                    background: var(--px-accent-fg);
                }
                .px-chips {
                    display: flex;
                    flex-wrap: wrap;
                    row-gap: 8px;
                    column-gap: 7px;
                    padding: 6px 20px 2px;
                }
                .px-chip {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    height: 32px;
                    max-width: 100%;
                    padding: 0 11.5px;
                    border-radius: 9999px;
                    border: 1px solid var(--px-chip-border);
                    background: var(--px-chip-bg);
                    color: var(--px-text);
                    font-family: inherit;
                    font-size: 13px;
                    font-weight: 600;
                    line-height: normal;
                    cursor: pointer;
                    user-select: none;
                    white-space: nowrap;
                    transition: background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
                }
                .px-chip:hover {
                    background: var(--px-chip-hover);
                }
                .px-chip svg {
                    width: 12px;
                    height: 12px;
                    flex-shrink: 0;
                    overflow: visible;
                    display: block;
                }
                .px-chip[data-hidden="true"] {
                    background: var(--px-chip-hidden-bg);
                    border-color: transparent;
                    color: var(--px-chip-hidden-fg);
                }
                .px-chip[data-hidden="true"] .px-chip-text {
                    text-decoration: line-through;
                    text-decoration-thickness: 1.2px;
                }
                .px-chip[data-hidden="false"] .px-icon-hidden,
                .px-chip[data-hidden="true"] .px-icon-shown {
                    display: none;
                }
                .px-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 12px 20px 16px;
                    border-top: 1px solid var(--px-border);
                }
                .px-btn-ghost {
                    border: none;
                    background: transparent;
                    color: var(--px-muted);
                    font-family: inherit;
                    font-size: 14px;
                    font-weight: 400;
                    height: 34px;
                    padding: 0 12px;
                    margin-left: -12px;
                    border-radius: 9999px;
                    cursor: pointer;
                    transition: background-color 0.12s ease, color 0.12s ease;
                }
                .px-btn-ghost:hover {
                    background: var(--px-pill-hover);
                    color: var(--px-text);
                }
                .px-btn-primary {
                    border: none;
                    background: var(--px-accent);
                    color: var(--px-accent-fg);
                    font-family: inherit;
                    font-size: 14px;
                    font-weight: 700;
                    height: 36px;
                    padding: 0 20px;
                    border-radius: 9999px;
                    cursor: pointer;
                    transition: background-color 0.12s ease;
                }
                .px-btn-primary:hover {
                    background: var(--px-accent-hover);
                }
            `;
            target.appendChild(style);
        },

        syncRailToggleState() {
            const wrap = document.getElementById(this.toolsWrapId);
            const btn = document.getElementById(this.railToggleId);
            if (!wrap || !btn) return;
            const L = getLocale();
            const t = this.getTheme();
            const isCompact = Boolean(Store.state.compactLeftRail);
            wrap.style.setProperty('--px-tool-fg', t.muted);
            wrap.style.setProperty('--px-tool-fg-hover', t.text);
            btn.dataset.compact = String(isCompact);
            if (Store.state.enabled) {
                delete btn.dataset.disabled;
            } else {
                btn.dataset.disabled = 'true';
            }
            const labelEl = btn.querySelector('.px-nav-label');
            if (labelEl) labelEl.textContent = isCompact ? L.railExpandLabel : L.railCollapseLabel;
            const tip = isCompact ? L.railExpandTitle : L.railCollapseTitle;
            btn.title = tip;
            btn.setAttribute('aria-label', tip);
        },

        applyModalTheme(modal) {
            if (!modal) return;
            const t = this.getTheme();
            modal.style.cssText = [
                `--px-bg:${t.bg}`,
                `--px-bg-hover:${t.bgHover}`,
                `--px-pill-hover:${t.pillHover}`,
                `--px-text:${t.text}`,
                `--px-muted:${t.muted}`,
                `--px-border:${t.border}`,
                `--px-track-off:${t.trackOff}`,
                `--px-range-track:${t.rangeTrack}`,
                `--px-shadow:${t.shadow}`,
                `--px-accent:${t.accent}`,
                `--px-accent-hover:${t.accentHover}`,
                `--px-accent-fg:${t.accentFg}`,
                `--px-accent-halo:${t.accentHalo}`,
                `--px-chip-bg:${t.chipBg}`,
                `--px-chip-border:${t.chipBorder}`,
                `--px-chip-hover:${t.chipHover}`,
                `--px-chip-hidden-bg:${t.chipHiddenBg}`,
                `--px-chip-hidden-fg:${t.chipHiddenFg}`
            ].join(';');
        },

        syncTheme() {
            this.syncRailToggleState();
            this.applyModalTheme(document.getElementById(this.panelId));
        },

        syncEnabledState() {
            this.syncRailToggleState();
            const L = getLocale();
            const navBtn = document.getElementById(this.navBtnId);
            if (navBtn) {
                const labelEl = navBtn.querySelector('.px-nav-label');
                if (labelEl) labelEl.textContent = L.navLabel;
                navBtn.title = L.navTitle;
                navBtn.setAttribute('aria-label', L.navTitle);
                if (Store.state.enabled) {
                    delete navBtn.dataset.disabled;
                } else {
                    navBtn.dataset.disabled = 'true';
                }
            }
            const modal = document.getElementById(this.panelId);
            if (modal) {
                const statusEl = modal.querySelector('#px-status-tag');
                if (statusEl) statusEl.textContent = Store.state.enabled ? '' : L.pausedTag;
                const bodyEl = modal.querySelector('.px-body');
                if (bodyEl) {
                    if (Store.state.enabled) delete bodyEl.dataset.disabled;
                    else bodyEl.dataset.disabled = 'true';
                }
            }
        },

        mountBottomTools() {
            const logoLink = document.querySelector('a[aria-label="X"][href="/home"]');
            const stickySidebar = logoLink?.parentElement?.parentElement;
            if (!stickySidebar) return;
            if (document.getElementById(this.toolsWrapId)) {
                this.syncEnabledState();
                return;
            }

            this.ensureUiStyles();
            const L = getLocale();

            const wrap = document.createElement('div');
            wrap.id = this.toolsWrapId;

            const collapseBtn = document.createElement('button');
            collapseBtn.id = this.railToggleId;
            collapseBtn.type = 'button';
            collapseBtn.className = 'px-tool-btn';
            collapseBtn.innerHTML = `
                <span class="px-nav-pill">
                    <span class="px-nav-icon">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2.5" y="3.5" width="19" height="17" rx="3"/>
                            <line x1="9" y1="3.5" x2="9" y2="20.5"/>
                        </svg>
                    </span>
                    <span class="px-nav-label">${L.railCollapseLabel}</span>
                </span>
            `;
            collapseBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                LayoutEngine.unlockRailTransition(true);
                Store.state.compactLeftRail = !Store.state.compactLeftRail;
                Store.save();
                LayoutEngine.apply();
                this.syncEnabledState();
            };

            const settingsBtn = document.createElement('button');
            settingsBtn.id = this.navBtnId;
            settingsBtn.type = 'button';
            settingsBtn.className = 'px-tool-btn';
            settingsBtn.title = L.navTitle;
            settingsBtn.setAttribute('aria-label', L.navTitle);
            settingsBtn.innerHTML = `
                <span class="px-nav-pill">
                    <span class="px-nav-icon">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="3" y1="7" x2="6.4" y2="7"/>
                            <circle cx="9.5" cy="7" r="3.1"/>
                            <line x1="12.6" y1="7" x2="21" y2="7"/>
                            <line x1="3" y1="17" x2="11.4" y2="17"/>
                            <circle cx="14.5" cy="17" r="3.1"/>
                            <line x1="17.6" y1="17" x2="21" y2="17"/>
                        </svg>
                    </span>
                    <span class="px-nav-label">${L.navLabel}</span>
                </span>
            `;
            settingsBtn.onclick = () => this.togglePanel();

            wrap.append(collapseBtn, settingsBtn);

            // 挂载到左下角账号按钮容器正上方（紧贴底部，与上方导航区自然留白分层）
            const accountContainer = stickySidebar.children.length >= 3
                ? stickySidebar.lastElementChild
                : null;
            if (accountContainer) {
                stickySidebar.insertBefore(wrap, accountContainer);
            } else {
                stickySidebar.appendChild(wrap);
            }
            this.syncEnabledState();
        },

        closePanel() {
            if (typeof this.activeClose === 'function') {
                this.activeClose();
                return;
            }
            document.getElementById(this.panelId)?.remove();
        },

        togglePanel() {
            if (document.getElementById(this.panelId)) {
                this.closePanel();
                return;
            }
            this.openPanel();
        },

        openPanel() {
            if (!document.body || document.getElementById(this.panelId)) return;
            this.ensureUiStyles();
            const L = getLocale();
            const s = Store.state;

            const makeToggleRow = (key, label) => `
                <label class="px-row">
                    <span class="px-row-label">${label}</span>
                    <span class="px-switch">
                        <input type="checkbox" data-key="${key}" ${s[key] ? 'checked' : ''}>
                        <span class="px-slider"></span>
                    </span>
                </label>
            `;

            const chipItems = [
                ...LEFT_NAV_ITEMS.map((item) => ({ key: item.key, label: L.nav[item.key] })),
                { key: 'hideLeftPostBtn', label: L.hideLeftPostBtn }
            ];
            const countHidden = () => chipItems.filter((item) => s[item.key]).length;
            const chipsHtml = chipItems.map((item) => `
                <button type="button" class="px-chip" data-chip-key="${item.key}" data-hidden="${Boolean(s[item.key])}">
                    <svg class="px-icon-shown" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="2 6.1 4.7 8.8 10.2 3.1"/>
                    </svg>
                    <svg class="px-icon-hidden" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="3" y1="3" x2="9" y2="9"/>
                        <line x1="9" y1="3" x2="3" y2="9"/>
                    </svg>
                    <span class="px-chip-text">${item.label}</span>
                </button>
            `).join('');

            const modal = document.createElement('div');
            modal.id = this.panelId;
            this.applyModalTheme(modal);

            modal.innerHTML = `
                <div class="px-card">
                    <div class="px-header">
                        <div class="px-title-group">
                            <span class="px-title">${L.panelTitle}</span>
                            <span id="px-status-tag" class="px-status">${s.enabled ? '' : L.pausedTag}</span>
                        </div>
                        <label class="px-switch" title="${L.masterToggleAria}" aria-label="${L.masterToggleAria}">
                            <input id="px-master-toggle" type="checkbox" ${s.enabled ? 'checked' : ''}>
                            <span class="px-slider"></span>
                        </label>
                    </div>

                    <div class="px-body" ${s.enabled ? '' : 'data-disabled="true"'}>
                        <div class="px-section">
                            <div class="px-sec-head">
                                <span class="px-sec-title">${L.secCanvas}</span>
                            </div>

                            <div class="px-slider-block">
                                <div class="px-slider-top">
                                    <span class="px-row-label">${L.contentWidth}</span>
                                    <span id="px-width-val" class="px-width-val">${s.mainWidth} px</span>
                                </div>
                                <div class="px-range-shell">
                                    <div id="px-width-track" class="px-range-track" aria-hidden="true"></div>
                                    <input id="px-width-range" class="px-range" type="range" min="600" max="1200" step="20" value="${s.mainWidth}">
                                </div>
                                <div class="px-range-ticks">
                                    <span data-snap="600">600</span>
                                    <span data-snap="800">800</span>
                                    <span data-snap="1000">1000</span>
                                    <span data-snap="1200">1200</span>
                                </div>
                            </div>

                            ${makeToggleRow('hideRightColumn', L.hideRightColumn)}
                            ${makeToggleRow('hideFloatGrok', L.hideFloatGrok)}
                            ${makeToggleRow('hideFloatChat', L.hideFloatChat)}
                        </div>

                        <div class="px-section">
                            <div class="px-sec-head">
                                <span class="px-sec-title">${L.secLeftNav}</span>
                                <span id="px-nav-count" class="px-sec-meta">${L.hiddenCount(countHidden())}</span>
                            </div>
                            <div id="px-chips-wrap" class="px-chips">${chipsHtml}</div>
                        </div>
                    </div>

                    <div class="px-footer">
                        <button id="px-reset-btn" class="px-btn-ghost" type="button">${L.reset}</button>
                        <button id="px-done-btn" class="px-btn-primary" type="button">${L.done}</button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const close = () => {
                document.removeEventListener('keydown', onKeyDown);
                if (this.activeClose === close) this.activeClose = null;
                modal.remove();
            };
            this.activeClose = close;
            const onKeyDown = (e) => {
                if (e.key === 'Escape') close();
            };
            document.addEventListener('keydown', onKeyDown);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) close();
            });
            modal.querySelector('#px-done-btn').onclick = close;

            modal.querySelector('#px-master-toggle').addEventListener('change', (e) => {
                LayoutEngine.unlockRailTransition(true);
                Store.state.enabled = e.target.checked;
                Store.save();
                LayoutEngine.apply();
                UI.syncEnabledState();
            });

            modal.querySelectorAll('input[data-key]').forEach((input) => {
                input.addEventListener('change', () => {
                    Store.state[input.dataset.key] = input.checked;
                    Store.save();
                    LayoutEngine.apply();
                });
            });

            const navCountEl = modal.querySelector('#px-nav-count');
            modal.querySelector('#px-chips-wrap').addEventListener('click', (e) => {
                const btn = e.target.closest('.px-chip[data-chip-key]');
                if (!btn) return;
                const key = btn.dataset.chipKey;
                const next = !Store.state[key];
                Store.state[key] = next;
                btn.dataset.hidden = String(next);
                navCountEl.textContent = L.hiddenCount(countHidden());
                Store.save();
                LayoutEngine.apply();
            });

            const rangeEl = modal.querySelector('#px-width-range');
            const trackEl = modal.querySelector('#px-width-track');
            const valEl = modal.querySelector('#px-width-val');
            const paintRange = () => {
                const v = parseInt(rangeEl.value, 10);
                const pct = ((v - 600) / 600) * 100;
                trackEl.style.background = `linear-gradient(to right, var(--px-accent) 0%, var(--px-accent) ${pct}%, var(--px-range-track) ${pct}%, var(--px-range-track) 100%)`;
            };
            paintRange();
            rangeEl.addEventListener('input', () => {
                const v = parseInt(rangeEl.value, 10);
                valEl.textContent = `${v} px`;
                paintRange();
                Store.state.mainWidth = v;
                LayoutEngine.apply();
            });
            rangeEl.addEventListener('change', () => {
                Store.save();
            });
            modal.querySelectorAll('[data-snap]').forEach((snapEl) => {
                snapEl.addEventListener('click', () => {
                    const v = parseInt(snapEl.dataset.snap, 10);
                    rangeEl.value = String(v);
                    valEl.textContent = `${v} px`;
                    paintRange();
                    Store.state.mainWidth = v;
                    Store.save();
                    LayoutEngine.apply();
                });
            });

            modal.querySelector('#px-reset-btn').onclick = () => {
                LayoutEngine.unlockRailTransition(true);
                Store.reset();
                LayoutEngine.apply();
                UI.syncEnabledState();
                close();
                this.openPanel();
            };
        }
    };

    // =========================================================================
    // 生命周期与防丢兜底（SPA 路由切换 / 休眠唤醒 / document-start 注入）
    // =========================================================================
    const Bootstrap = {
        started: false,

        ensureAlive() {
            LayoutEngine.apply();
            UI.mountBottomTools();
        },

        startDom() {
            if (this.started) return;
            if (!document.body) {
                setTimeout(() => this.startDom(), 50);
                return;
            }
            this.started = true;
            this.ensureAlive();

            let mountRaf = 0;
            const observer = new MutationObserver(() => {
                if (document.getElementById(UI.toolsWrapId) || mountRaf) return;
                mountRaf = requestAnimationFrame(() => {
                    mountRaf = 0;
                    if (!document.getElementById(UI.toolsWrapId)) {
                        UI.mountBottomTools();
                    }
                });
            });
            observer.observe(document.body, { childList: true, subtree: true });

            const themeObserver = new MutationObserver(() => UI.syncTheme());
            themeObserver.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });

            document.addEventListener('keydown', (e) => {
                if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'x') {
                    const tag = document.activeElement?.tagName;
                    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;
                    e.preventDefault();
                    UI.togglePanel();
                }
            });

            window.addEventListener('pageshow', () => this.ensureAlive());
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) this.ensureAlive();
            });
            window.addEventListener('popstate', () => setTimeout(() => this.ensureAlive(), 120));

            const origPushState = pageWindow.history?.pushState;
            if (typeof origPushState === 'function' && !pageWindow.__purexHistoryHooked) {
                pageWindow.__purexHistoryHooked = true;
                pageWindow.history.pushState = function (...args) {
                    const ret = origPushState.apply(this, args);
                    setTimeout(() => Bootstrap.ensureAlive(), 120);
                    return ret;
                };
            }
        },

        init() {
            Store.load();
            LayoutEngine.apply();
            const scheduleUnlock = () => {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => LayoutEngine.unlockRailTransition());
                });
            };
            if (document.readyState === 'complete') {
                scheduleUnlock();
            } else {
                window.addEventListener('load', scheduleUnlock, { once: true });
                setTimeout(() => LayoutEngine.unlockRailTransition(), 2500);
            }
            if (typeof GM_registerMenuCommand === 'function') {
                GM_registerMenuCommand(getLocale().menuCmd, () => UI.togglePanel());
            }
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.startDom(), { once: true });
            } else {
                this.startDom();
            }
        }
    };

    Bootstrap.init();
})();
