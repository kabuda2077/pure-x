// ==UserScript==
// @name         PureX - Clean Widescreen & Sidebar Customizer for New X (Twitter)
// @name:zh-CN   PureX - 新版 X/Twitter 纯净宽屏与侧边栏定制
// @name:zh-TW   PureX - 新版 X/Twitter 純淨寬螢幕與側邊欄客製化
// @namespace    https://github.com/kabuda2077/pure-x
// @version      0.1.1
// @description  Lightweight pure-CSS layout enhancer for the new X (2026 Tailwind/Grid UI). Hide right sidebar, customize left navigation & floating buttons, and widen timeline smoothly with live preview.
// @description:zh-CN 专为新版 X（2026 新架构）打造的轻量纯净宽屏脚本：隐藏右侧栏、定制左侧导航与右下角悬浮球，基于原生 CSS 变量无损加宽内容区，实时预览免刷新。
// @description:zh-TW 專為新版 X（2026 新架構）打造的輕量純淨寬螢幕腳本：隱藏右側欄、客製化左側導覽與右下角懸浮球，基於原生 CSS 變數無損加寬內容區，即時預覽免重整。
// @author       kabuda2077
// @license      MIT
// @homepageURL  https://github.com/kabuda2077/pure-x
// @supportURL   https://github.com/kabuda2077/pure-x/issues
// @match        https://x.com/*
// @match        https://twitter.com/*
// @match        https://mobile.x.com/*
// @match        https://mobile.twitter.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=x.com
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
            panelTitle: 'PureX 布局',
            liveTag: '实时生效',
            closeAria: '关闭',
            secCanvas: '画布与右侧栏',
            contentWidth: '内容区宽度',
            hideRightColumn: '隐藏整个右侧栏',
            hideFloatGrok: '隐藏右下角 Grok 悬浮球',
            hideFloatChat: '隐藏右下角聊天悬浮球',
            secLeftRail: '左侧栏形态',
            compactLeftRail: '左侧栏精简为仅图标',
            hideLeftPostBtn: '隐藏「帖子」发布按钮',
            secLeftNav: '隐藏左侧导航项',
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
            panelTitle: 'PureX Layout',
            liveTag: 'Live',
            closeAria: 'Close',
            secCanvas: 'Canvas & Right Sidebar',
            contentWidth: 'Content Width',
            hideRightColumn: 'Hide Right Sidebar',
            hideFloatGrok: 'Hide Floating Grok Button',
            hideFloatChat: 'Hide Floating Chat Button',
            secLeftRail: 'Left Sidebar Mode',
            compactLeftRail: 'Compact Icon-Only Rail',
            hideLeftPostBtn: 'Hide Post Button',
            secLeftNav: 'Hide Left Navigation Items',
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
                hideLeftHistory: 'History / Bookmarks',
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
        { key: 'hideLeftProfile', defaultVal: false, selector: 'a[aria-label="个人资料"], a[aria-label="Profile"], a[aria-label="個人資料"]' },
        { key: 'hideLeftMore', defaultVal: false, selector: '> button:not(#purex-nav-btn)' }
    ];

    const DEFAULTS = {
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

        buildCss() {
            const s = Store.state;
            const width = Math.min(1200, Math.max(600, Number(s.mainWidth) || 820));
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

            // 2. 左侧栏收起为紧凑图标模式（复用 X 原生 CSS 变量）
            if (s.compactLeftRail) {
                rules.push(`
                    div:has(> div > div > main) {
                        --x-sidebar-wide: 0 !important;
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
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="Chat"]),
                    div.pointer-events-none.fixed > div:has(> div[role="region"][aria-label="Messages"]) {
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
            this.styleEl.textContent = this.buildCss();
        }
    };

    // =========================================================================
    // UI 主题检测 + 左侧栏原生入口 + 无蒙版实时预览面板
    // =========================================================================
    const UI = {
        uiStyleId: 'purex-ui-style',
        panelId: 'purex-settings-modal',
        navBtnId: 'purex-nav-btn',

        getTheme() {
            const bg = document.body ? getComputedStyle(document.body).backgroundColor : 'rgb(255, 255, 255)';
            const m = bg.match(/\d+/g);
            if (m && m.length >= 3) {
                const [r, g, b] = m.map(Number);
                if (r < 15 && g < 15 && b < 15) {
                    return {
                        bg: '#000000',
                        surface: '#16181c',
                        text: '#e7e9ea',
                        muted: '#71767b',
                        border: '#2f3336',
                        trackOff: '#3e4144'
                    };
                }
                if (r < 60 && g < 60 && b < 80) {
                    return {
                        bg: '#15202b',
                        surface: '#1e2732',
                        text: '#f7f9f9',
                        muted: '#8b98a5',
                        border: '#38444d',
                        trackOff: '#3d5466'
                    };
                }
            }
            return {
                bg: '#ffffff',
                surface: '#f7f9f9',
                text: '#0f1419',
                muted: '#536471',
                border: '#eff3f4',
                trackOff: '#cfd9de'
            };
        },

        ensureUiStyles() {
            const target = document.head || document.documentElement;
            if (!target || document.getElementById(this.uiStyleId)) return;
            const style = document.createElement('style');
            style.id = this.uiStyleId;
            style.textContent = `
                #${this.navBtnId} {
                    display: flex;
                    align-items: center;
                    height: 48px;
                    width: calc(48px + (100% - 48px) * var(--x-sidebar-expanded, 1));
                    padding: 0;
                    border: none;
                    background: transparent;
                    color: inherit;
                    cursor: pointer;
                    font-family: inherit;
                    font-size: 15px;
                    font-weight: 400;
                    line-height: 20px;
                    box-sizing: border-box;
                }
                #${this.navBtnId} .px-nav-pill {
                    display: inline-flex;
                    align-items: center;
                    height: 100%;
                    width: fit-content;
                    max-width: 100%;
                    min-width: 0;
                    padding: 10px;
                    border-radius: 9999px;
                    transition: background-color 0.1s ease;
                    box-sizing: border-box;
                }
                #${this.navBtnId}:hover .px-nav-pill,
                #${this.navBtnId}:focus-visible .px-nav-pill {
                    background: var(--color-btn-ghost-hover, rgba(128, 128, 128, 0.12));
                }
                #${this.navBtnId} .px-nav-icon {
                    width: 28px;
                    height: 28px;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                #${this.navBtnId} .px-nav-label {
                    padding-inline-start: calc(20px * var(--x-sidebar-expanded, 1));
                    padding-inline-end: calc(12px * var(--x-sidebar-expanded, 1));
                    max-width: calc(200px * var(--x-sidebar-expanded, 1));
                    opacity: var(--x-sidebar-expanded, 1);
                    font-size: 17px;
                    font-weight: 500;
                    line-height: 20px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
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
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                }
                .px-card {
                    width: 460px;
                    max-width: 100%;
                    max-height: 90vh;
                    display: flex;
                    flex-direction: column;
                    border-radius: 16px;
                    box-shadow: 0 12px 44px rgba(0, 0, 0, 0.22), 0 2px 10px rgba(0, 0, 0, 0.08);
                    overflow: hidden;
                }
                .px-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 14px 20px;
                }
                .px-body {
                    padding: 12px 20px 16px;
                    overflow-y: auto;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .px-section-title {
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.3px;
                    margin: 0 0 6px 2px;
                }
                .px-group {
                    border-radius: 12px;
                    overflow: hidden;
                }
                .px-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 9px 14px;
                    font-size: 14px;
                    cursor: pointer;
                    user-select: none;
                }
                .px-grid-nav {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1px;
                }
                .px-grid-nav .px-row {
                    padding: 8px 12px;
                    font-size: 13px;
                }
                .px-switch {
                    position: relative;
                    width: 38px;
                    height: 22px;
                    flex-shrink: 0;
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
                    transition: background-color 0.18s ease;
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
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
                    transition: transform 0.18s ease;
                }
                .px-switch input:checked + .px-slider {
                    background: #1d9bf0 !important;
                }
                .px-switch input:checked + .px-slider::before {
                    transform: translateX(16px);
                }
                .px-range-wrap {
                    padding: 12px 14px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                .px-range-head {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    font-size: 14px;
                }
                .px-range {
                    width: 100%;
                    accent-color: #1d9bf0;
                    cursor: pointer;
                }
                .px-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 12px 20px;
                }
                .px-btn {
                    border: none;
                    border-radius: 9999px;
                    padding: 8px 18px;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                }
            `;
            target.appendChild(style);
        },

        mountNavButton() {
            const nav = document.querySelector('nav:has(a[href="/home"])');
            if (!nav || document.getElementById(this.navBtnId)) return;

            this.ensureUiStyles();
            const L = getLocale();
            const btn = document.createElement('button');
            btn.id = this.navBtnId;
            btn.type = 'button';
            btn.title = L.navTitle;
            btn.setAttribute('aria-label', L.navTitle);
            btn.innerHTML = `
                <span class="px-nav-pill">
                    <span class="px-nav-icon">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2.5" y="3" width="19" height="18" rx="3.2"/>
                            <line x1="9" y1="3" x2="9" y2="21"/>
                        </svg>
                    </span>
                    <span class="px-nav-label">${L.navLabel}</span>
                </span>
            `;
            btn.onclick = () => this.togglePanel();
            nav.appendChild(btn);
        },

        togglePanel() {
            const existing = document.getElementById(this.panelId);
            if (existing) {
                existing.remove();
                return;
            }
            this.openPanel();
        },

        openPanel() {
            if (!document.body || document.getElementById(this.panelId)) return;
            this.ensureUiStyles();
            const t = this.getTheme();
            const L = getLocale();
            const s = Store.state;

            const makeToggleRow = (key, label, borderBottom = true) => `
                <label class="px-row" style="background:${t.surface};${borderBottom ? `border-bottom:1px solid ${t.border};` : ''}">
                    <span>${label}</span>
                    <span class="px-switch">
                        <input type="checkbox" data-key="${key}" ${s[key] ? 'checked' : ''}>
                        <span class="px-slider" style="background:${t.trackOff};"></span>
                    </span>
                </label>
            `;

            const navGridHtml = LEFT_NAV_ITEMS.map((item) => `
                <label class="px-row" style="background:${t.surface};">
                    <span>${L.nav[item.key]}</span>
                    <span class="px-switch">
                        <input type="checkbox" data-key="${item.key}" ${s[item.key] ? 'checked' : ''}>
                        <span class="px-slider" style="background:${t.trackOff};"></span>
                    </span>
                </label>
            `).join('');

            const modal = document.createElement('div');
            modal.id = this.panelId;
            modal.innerHTML = `
                <div class="px-card" style="background:${t.bg};color:${t.text};border:1px solid ${t.border};">
                    <div class="px-header" style="border-bottom:1px solid ${t.border};">
                        <div style="display:flex;align-items:baseline;gap:8px;">
                            <span style="font-size:16px;font-weight:700;">${L.panelTitle}</span>
                            <span style="font-size:12px;color:${t.muted};">${L.liveTag}</span>
                        </div>
                        <button id="px-close-btn" type="button" aria-label="${L.closeAria}" style="background:none;border:none;color:${t.muted};font-size:20px;cursor:pointer;line-height:1;padding:4px;">&times;</button>
                    </div>

                    <div class="px-body">
                        <div>
                            <div class="px-section-title" style="color:${t.muted};">${L.secCanvas}</div>
                            <div class="px-group" style="border:1px solid ${t.border};">
                                <div class="px-range-wrap" style="background:${t.surface};border-bottom:1px solid ${t.border};">
                                    <div class="px-range-head">
                                        <span>${L.contentWidth}</span>
                                        <span id="px-width-val" style="font-weight:700;color:#1d9bf0;font-variant-numeric:tabular-nums;">${s.mainWidth} px</span>
                                    </div>
                                    <input id="px-width-range" class="px-range" type="range" min="600" max="1200" step="20" value="${s.mainWidth}">
                                </div>
                                ${makeToggleRow('hideRightColumn', L.hideRightColumn, true)}
                                ${makeToggleRow('hideFloatGrok', L.hideFloatGrok, true)}
                                ${makeToggleRow('hideFloatChat', L.hideFloatChat, false)}
                            </div>
                        </div>

                        <div>
                            <div class="px-section-title" style="color:${t.muted};">${L.secLeftRail}</div>
                            <div class="px-group" style="border:1px solid ${t.border};">
                                ${makeToggleRow('compactLeftRail', L.compactLeftRail, true)}
                                ${makeToggleRow('hideLeftPostBtn', L.hideLeftPostBtn, false)}
                            </div>
                        </div>

                        <div>
                            <div class="px-section-title" style="color:${t.muted};">${L.secLeftNav}</div>
                            <div class="px-group px-grid-nav" style="border:1px solid ${t.border};background:${t.border};">
                                ${navGridHtml}
                            </div>
                        </div>
                    </div>

                    <div class="px-footer" style="border-top:1px solid ${t.border};">
                        <button id="px-reset-btn" class="px-btn" type="button" style="background:transparent;color:${t.muted};padding-left:6px;">${L.reset}</button>
                        <button id="px-done-btn" class="px-btn" type="button" style="background:#1d9bf0;color:#ffffff;">${L.done}</button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const close = () => {
                document.removeEventListener('keydown', onKeyDown);
                modal.remove();
            };
            const onKeyDown = (e) => {
                if (e.key === 'Escape') close();
            };
            document.addEventListener('keydown', onKeyDown);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) close();
            });
            modal.querySelector('#px-close-btn').onclick = close;
            modal.querySelector('#px-done-btn').onclick = close;

            modal.querySelectorAll('input[data-key]').forEach((input) => {
                input.addEventListener('change', () => {
                    Store.state[input.dataset.key] = input.checked;
                    Store.save();
                    LayoutEngine.apply();
                });
            });

            const rangeEl = modal.querySelector('#px-width-range');
            const valEl = modal.querySelector('#px-width-val');
            rangeEl.addEventListener('input', () => {
                const v = parseInt(rangeEl.value, 10);
                valEl.textContent = `${v} px`;
                Store.state.mainWidth = v;
                LayoutEngine.apply();
            });
            rangeEl.addEventListener('change', () => {
                Store.save();
            });

            modal.querySelector('#px-reset-btn').onclick = () => {
                Store.reset();
                LayoutEngine.apply();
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
            UI.mountNavButton();
        },

        startDom() {
            if (this.started) return;
            if (!document.body) {
                setTimeout(() => this.startDom(), 50);
                return;
            }
            this.started = true;
            this.ensureAlive();

            const observer = new MutationObserver(() => {
                if (!document.getElementById(UI.navBtnId)) {
                    UI.mountNavButton();
                }
            });
            observer.observe(document.body, { childList: true, subtree: true });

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
