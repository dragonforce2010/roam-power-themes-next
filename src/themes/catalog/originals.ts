/** Chinese reading themes, Power Themes originals and the Kortex series. */
import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS } from "../tokens";
import { kortex } from "./kortex";

const WENKAI = '"LXGW WenKai", "Kaiti SC", STKaiti, KaiTi, serif';
const NOTO_SERIF_SC = '"Noto Serif SC", "Songti SC", SimSun, serif';

export const xuanzhi = defineTheme({
  id: "xuanzhi", name: "Xuan Paper", nameZh: "宣纸", category: "chinese",
  description: "Rice paper, ink and a cinnabar seal, set in LXGW WenKai for long Chinese reading.",
  descriptionZh: "宣纸、墨色与朱砂印，霞鹜文楷排版，适合长时间中文阅读。",
  credit: "LXGW WenKai (SIL OFL)",
  fonts: { body: WENKAI, heading: WENKAI, mono: SYSTEM_MONO },
  fontUrls: ["https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css"],
  light: { bg: "#f7f3e8", bgAlt: "#efe9d9", surface: "#ece4d1", border: "#d9cfb6", text: "#2b2a27", textMuted: "#615c50", accent: "#b8312f", link: "#8c2a24", tag: "#8c2a24", tagBg: "#f3dcd3", h1: "#2b2a27", h2: "#b8312f", h3: "#3f5d4a", bullet: "#b8312f", highlight: "#f0dfa6", code: "#3f5d4a", codeBg: "#efe9d9" },
  dark: { bg: "#1c1b19", bgAlt: "#171614", surface: "#262421", border: "#38352f", text: "#e8e2d2", textMuted: "#aea690", accent: "#e06a5c", link: "#ea8a7d", tag: "#f0a296", tagBg: "#3d2420", h1: "#f2ead6", h2: "#e06a5c", h3: "#93b9a0", bullet: "#e06a5c", highlight: "#4a4020", code: "#93b9a0", codeBg: "#171614" },
  css: `:theme { --rpt-line-height: 1.85; }
:theme .rm-block-text { letter-spacing: 0.02em; }
:theme .rm-title-display { font-weight: 400; letter-spacing: 0.08em; }`,
});

export const moyun = defineTheme({
  id: "moyun", name: "Ink Wash", nameZh: "墨韵", category: "chinese",
  description: "Ink-wash grays and indigo in Noto Serif SC, quiet as a scholar's study.",
  descriptionZh: "水墨灰与黛蓝，思源宋体排版，安静如书房。",
  credit: "Noto Serif SC (SIL OFL)",
  fonts: { body: NOTO_SERIF_SC, heading: NOTO_SERIF_SC, mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&display=swap"],
  light: { bg: "#f4f4f1", bgAlt: "#eaeae5", surface: "#e6e6e0", border: "#d0d0c8", text: "#222326", textMuted: "#5a5c60", accent: "#2f4f6f", link: "#2f4f6f", tag: "#2f4f6f", tagBg: "#dde5ee", h1: "#16181b", h2: "#2f4f6f", h3: "#5b4636", bullet: "#6b7b8c", highlight: "#e2e6ea", code: "#2f4f6f", codeBg: "#eaeae5" },
  dark: { bg: "#16171a", bgAlt: "#111214", surface: "#1f2125", border: "#30333a", text: "#e4e4e0", textMuted: "#a3a4a6", accent: "#8fb0cf", link: "#9dbad6", tag: "#b5cbe0", tagBg: "#24303d", h1: "#f2f2ee", h2: "#8fb0cf", h3: "#c9ad94", bullet: "#7d8b99", highlight: "#2b3542", code: "#b5cbe0", codeBg: "#111214" },
  css: `:theme { --rpt-line-height: 1.8; }`,
});

export const paper = defineTheme({
  id: "paper", name: "Paper", nameZh: "纸本", category: "original",
  description: "Warm paper with a faint grain and a bookish serif.",
  descriptionZh: "带细微纹理的暖色纸张，配书卷气的衬线体。",
  fonts: { body: '"Literata", Georgia, serif', heading: '"Literata", Georgia, serif', mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Literata:ital,wght@0,400;0,600;0,700;1,400&display=swap"],
  light: { bg: "#fbf8f1", bgAlt: "#f3eee3", surface: "#f0eadc", border: "#ddd4c0", text: "#2d2a24", textMuted: "#625b4f", accent: "#a4532b", link: "#8a4524", tag: "#55642f", tagBg: "#e8ecd8", h1: "#2d2a24", h2: "#a4532b", h3: "#5f6f3a", bullet: "#b9a98a", highlight: "#f2e3b3", code: "#8a4524", codeBg: "#f3eee3" },
  dark: { bg: "#1f1d1a", bgAlt: "#1a1816", surface: "#292622", border: "#3a3630", text: "#e9e3d6", textMuted: "#aaa292", accent: "#e0956a", link: "#eaa27a", tag: "#c4d18f", tagBg: "#2f3420", h1: "#f1ebdd", h2: "#e0956a", h3: "#c4d18f", bullet: "#8a806f", highlight: "#4a3f22", code: "#eaa27a", codeBg: "#1a1816" },
  css: `:theme .roam-body-main { background-image: radial-gradient(color-mix(in srgb, var(--rpt-text) 5%, transparent) 0.6px, transparent 0.6px); background-size: 4px 4px; }`,
});

export const glass = defineTheme({
  id: "glass", name: "Glass", nameZh: "琉璃", category: "original",
  description: "Frosted glass panels over a soft aurora glow.",
  descriptionZh: "磨砂玻璃面板，背后是柔和的极光。",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: { bg: "#f4f6fb", bgAlt: "#eef1f8", surface: "#ffffff", border: "#d9deea", text: "#1f2433", textMuted: "#565e72", accent: "#5b5bd6", link: "#4a4ac4", tag: "#4a4ac4", tagBg: "#e6e6fb", h1: "#2b2b8f", h2: "#5b5bd6", h3: "#0f766e", bullet: "#8b8be8", highlight: "#e0e7ff", code: "#4a4ac4", codeBg: "#eef1f8" },
  dark: { bg: "#12131c", bgAlt: "#171927", surface: "#1e2133", border: "#2c3047", text: "#e4e6f2", textMuted: "#a0a5bf", accent: "#9c9cff", link: "#aeaeff", tag: "#c2c2ff", tagBg: "#2a2a52", h1: "#c2c2ff", h2: "#9c9cff", h3: "#5eead4", bullet: "#9c9cff", highlight: "#2a2f55", code: "#c2c2ff", codeBg: "#171927" },
  css: `:theme .roam-body-main {
  background: radial-gradient(1100px 560px at 8% -12%, color-mix(in srgb, var(--rpt-accent) 20%, transparent), transparent 62%),
    radial-gradient(900px 520px at 108% 8%, color-mix(in srgb, var(--rpt-h3) 16%, transparent), transparent 60%), var(--rpt-bg) !important;
}
:theme .roam-article, :theme .rm-article-wrapper, :theme .roam-log-container, :theme .roam-log-page { background: transparent !important; }
:theme .rm-topbar, :theme .roam-sidebar-container, :theme #right-sidebar {
  background-color: color-mix(in srgb, var(--rpt-bg-alt) 68%, transparent) !important;
  backdrop-filter: blur(16px) saturate(1.4);
}
:theme .rm-reference-item, :theme .rm-embed-container, :theme .bp3-dialog, :theme .bp3-popover .bp3-popover-content {
  background-color: color-mix(in srgb, var(--rpt-surface) 78%, transparent) !important;
  backdrop-filter: blur(12px) saturate(1.3);
}`,
});

export const editorial = defineTheme({
  id: "editorial", name: "Editorial", nameZh: "编辑部", category: "original",
  description: "Swiss-style typography: tight bold headlines, black, white and electric blue.",
  descriptionZh: "瑞士风排版：紧凑的粗体标题，黑白配电光蓝。",
  fonts: { body: SYSTEM_SANS, heading: '"Inter Tight", Inter, sans-serif', mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800&display=swap"],
  light: { bg: "#ffffff", bgAlt: "#f4f4f4", surface: "#f2f2f2", border: "#dcdcdc", text: "#111111", textMuted: "#555555", accent: "#0047ff", link: "#0040e6", tag: "#0040e6", tagBg: "#e6edff", h1: "#000000", h2: "#111111", h3: "#0040e6", bullet: "#111111", highlight: "#fff27a", code: "#111111", codeBg: "#f2f2f2" },
  dark: { bg: "#0a0a0a", bgAlt: "#111111", surface: "#181818", border: "#2a2a2a", text: "#f2f2f2", textMuted: "#a6a6a6", accent: "#5b8cff", link: "#7aa2ff", tag: "#9cb8ff", tagBg: "#17244a", h1: "#ffffff", h2: "#f2f2f2", h3: "#7aa2ff", bullet: "#f2f2f2", highlight: "#5c5400", code: "#f2f2f2", codeBg: "#181818" },
  css: `:theme .rm-title-display { font-size: 3em; font-weight: 800; letter-spacing: -0.035em; line-height: 1.05; }
:theme .rm-heading-level-1 > .rm-block-main .rm-block-text, :theme .rm-heading-level-2 > .rm-block-main .rm-block-text { letter-spacing: -0.02em; font-weight: 700; }`,
});

export const highContrast = defineTheme({
  id: "high-contrast", name: "High Contrast", nameZh: "高对比", category: "original",
  description: "Maximum legibility (AAA): pure black and white, strong focus and underlined links.",
  descriptionZh: "最高可读性（AAA）：纯黑白、醒目焦点、链接带下划线。",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: { bg: "#ffffff", bgAlt: "#f0f0f0", surface: "#f0f0f0", border: "#000000", text: "#000000", textMuted: "#333333", accent: "#0000cc", link: "#0000cc", tag: "#000000", tagBg: "#ffe600", h1: "#000000", h2: "#000000", h3: "#000000", bullet: "#000000", highlight: "#ffe600", code: "#000000", codeBg: "#f0f0f0" },
  dark: { bg: "#000000", bgAlt: "#0a0a0a", surface: "#111111", border: "#ffffff", text: "#ffffff", textMuted: "#e0e0e0", accent: "#ffe600", link: "#ffe600", tag: "#000000", tagBg: "#ffe600", h1: "#ffffff", h2: "#ffffff", h3: "#ffffff", bullet: "#ffffff", highlight: "#ffe600", highlightText: "#000000", code: "#ffffff", codeBg: "#111111" },
  css: `:theme .rm-page-ref--link, :theme .rm-alias { text-decoration: underline; text-underline-offset: 3px; }
:theme :focus-visible { outline: 3px solid var(--rpt-accent) !important; outline-offset: 2px; }`,
});

export const kortexMono = defineTheme({
  id: "kortex-mono", name: "Kortex Mono", nameZh: "Kortex 等宽", category: "kortex",
  description: "Kortex's monochrome structure set entirely in a monospace face.",
  descriptionZh: "Kortex 的黑白结构，全部换成等宽字体。",
  fonts: { body: '"JetBrains Mono", ui-monospace, monospace', heading: '"JetBrains Mono", ui-monospace, monospace', mono: '"JetBrains Mono", ui-monospace, monospace' },
  fontUrls: ["https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;800&display=swap"],
  light: { ...kortex.light },
  dark: { ...kortex.dark },
  css: `:theme .roam-block-container:not(.rm-heading-level-1):not(.rm-heading-level-2):not(.rm-heading-level-3) > .rm-block-main .rm-block-text { font-size: 0.94em; }
:theme .rm-title-display { letter-spacing: -0.03em; }`,
});

export const kortexOcean = defineTheme({
  id: "kortex-ocean", name: "Kortex Ocean", nameZh: "Kortex 海洋", category: "kortex",
  description: "Kortex's restraint with a single ocean-blue accent.",
  descriptionZh: "Kortex 的克制，只加一抹海洋蓝。",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: { ...kortex.light, accent: "#0b6e99", link: "#0b6e99", tag: "#0b6e99", tagBg: "#e1f0f6", h2: "#0b6e99", bullet: "#5aa9c8", highlight: "#dff0f7", highlightText: "#2b2b2b", quote: "#5aa9c8", selection: "#0b6e99", onAccent: "#ffffff" },
  dark: { ...kortex.dark, accent: "#5cc6ef", link: "#7dd3f3", tag: "#9adcf5", tagBg: "#173544", h2: "#5cc6ef", bullet: "#4aa8cc", highlight: "#1d3a48", highlightText: "#e6e6e6", quote: "#4aa8cc", selection: "#5cc6ef", onAccent: "#111111" },
});
