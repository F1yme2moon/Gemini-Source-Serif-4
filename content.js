(function () {
    'use strict';

    const CJK_FONT_NAME = 'SourceHanSerifCN';
    const EN_FONT_NAME = 'Source Serif 4';
    const FONT_STACK = `'${EN_FONT_NAME}', '${CJK_FONT_NAME}', 'Noto Serif SC', 'PingFang SC', 'Microsoft YaHei', serif`;

    // 注入 @font-face
    function injectFontFace() {
        const enUrl = chrome.runtime.getURL('SourceSerif4-Regular.ttf');
        const enBoldUrl = chrome.runtime.getURL('SourceSerif4-Bold.ttf');
        const cjkUrl = chrome.runtime.getURL('SourceHanSerifCN-Medium.otf');
        const cjkBoldUrl = chrome.runtime.getURL('SourceHanSerifCN-Bold.otf');
        const style = document.createElement('style');
        style.id = 'gemini-wenkai-fontface';
        style.textContent = `
            @font-face {
                font-family: '${EN_FONT_NAME}';
                src: url('${enUrl}') format('truetype');
                font-weight: normal;
                font-style: normal;
                font-display: swap;
            }
            @font-face {
                font-family: '${EN_FONT_NAME}';
                src: url('${enBoldUrl}') format('truetype');
                font-weight: bold;
                font-style: normal;
                font-display: swap;
            }
            @font-face {
                font-family: '${CJK_FONT_NAME}';
                src: url('${cjkUrl}') format('opentype');
                font-weight: normal;
                font-style: normal;
                font-display: swap;
            }
            @font-face {
                font-family: '${CJK_FONT_NAME}';
                src: url('${cjkBoldUrl}') format('opentype');
                font-weight: bold;
                font-style: normal;
                font-display: swap;
            }
        `;
        document.head.appendChild(style);
    }

    // 判断元素是否属于图标，应跳过字体覆盖
    function isIconElement(el) {
        // KaTeX 公式
        if (el.closest('.katex')) return true;
        // SVG 图标
        if (el.closest('svg')) return true;
        if (el.tagName === 'SVG') return true;
        // Material Icons / Google 符号图标
        const cls = typeof el.className === 'string' ? el.className : '';
        if (/material-icons|material-symbols/i.test(cls)) return true;
        // 声明为图片角色的元素
        if (el.getAttribute('role') === 'img') return true;
        if (el.getAttribute('aria-hidden') === 'true') return true;
        return false;
    }

    // 给容器及其所有非图标元素应用字体
    function applyFont(root) {
        root.style.setProperty('font-family', FONT_STACK, 'important');

        const all = root.querySelectorAll('*');
        for (const el of all) {
            if (isIconElement(el)) continue;
            el.style.setProperty('font-family', FONT_STACK, 'important');
        }
    }

    // 在全部回答容器上应用
    function applyToAllContainers() {
        const selectors = [
            '.model-response-text',
            '[class*="message-content"]',
            '[class*="response-content"]',
            '[class*="conversation-turn"]',
            '[class*="model-response"]'
        ];
        const containers = document.querySelectorAll(selectors.join(','));
        for (const c of containers) applyFont(c);
    }

    // 监听新内容
    function observeChanges() {
        let timer = null;
        const observer = new MutationObserver(() => {
            // @font-face 被移除则重注
            if (!document.getElementById('gemini-wenkai-fontface')) {
                injectFontFace();
            }
            // 防抖：等待 DOM 稳定后再应用
            clearTimeout(timer);
            timer = setTimeout(applyToAllContainers, 100);
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            injectFontFace();
            setTimeout(applyToAllContainers, 300); // 等 Gemini 渲染
            observeChanges();
        });
    } else {
        injectFontFace();
        setTimeout(applyToAllContainers, 300);
        observeChanges();
    }
})();
