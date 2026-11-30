/**
 * Popular open-source editor palettes. Where an official color is too faint to read
 * as text in Roam, a slightly deeper or lighter shade of it is used.
 */
import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS } from "../tokens";

const sans = { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO };

export const nord = defineTheme({
  id: "nord", name: "Nord", nameZh: "北境", category: "editor",
  description: "Arctic, north-bluish calm: Polar Night by dark, Snow Storm by day.",
  descriptionZh: "北极般的冷蓝：夜里是 Polar Night，白天是 Snow Storm。",
  credit: "Nord by Arctic Ice Studio (MIT)",
  fonts: sans,
  light: { bg: "#eceff4", bgAlt: "#e5e9f0", surface: "#dde3ec", border: "#c5cddb", text: "#2e3440", textMuted: "#4c566a", accent: "#4c6f99", link: "#3f5f87", tag: "#7f4f74", tagBg: "#ece0ea", h1: "#3b5578", h2: "#4c6f99", h3: "#5d7a3c", bullet: "#5e81ac", highlight: "#ebdcb2", code: "#4f6b35", codeBg: "#e5e9f0" },
  dark: { bg: "#2e3440", bgAlt: "#272c36", surface: "#3b4252", border: "#434c5e", text: "#eceff4", textMuted: "#b6bdcb", accent: "#88c0d0", link: "#88c0d0", tag: "#c8a6c1", tagBg: "#3f3a4d", h1: "#8fbcbb", h2: "#88c0d0", h3: "#a3be8c", bullet: "#81a1c1", highlight: "#4c566a", highlightText: "#ebcb8b", code: "#a3be8c", codeBg: "#272c36" },
});

export const tokyoNight = defineTheme({
  id: "tokyo-night", name: "Tokyo Night", nameZh: "东京之夜", category: "editor",
  description: "Neon-lit Tokyo after dark; Tokyo Day for daylight.",
  descriptionZh: "霓虹下的东京夜色；白天是 Tokyo Day。",
  credit: "Tokyo Night by enkia (MIT)",
  fonts: sans,
  light: { bg: "#e1e2e7", bgAlt: "#d5d6db", surface: "#d0d1d8", border: "#b9bbc6", text: "#343b58", textMuted: "#4d5170", accent: "#2e66c9", link: "#2659b8", tag: "#6b3db0", tagBg: "#e6dcf4", h1: "#6b3db0", h2: "#2659b8", h3: "#485f2e", bullet: "#2e7de9", highlight: "#c4c8da", code: "#485f2e", codeBg: "#d5d6db" },
  dark: { bg: "#1a1b26", bgAlt: "#16161e", surface: "#24283b", border: "#2f3549", text: "#c0caf5", textMuted: "#9aa5ce", accent: "#7aa2f7", link: "#7aa2f7", tag: "#bb9af7", tagBg: "#2e2a45", h1: "#bb9af7", h2: "#7aa2f7", h3: "#7dcfff", bullet: "#7aa2f7", highlight: "#33467c", code: "#9ece6a", codeBg: "#16161e" },
});

export const rosePine = defineTheme({
  id: "rose-pine", name: "Rosé Pine", nameZh: "玫瑰松", category: "editor",
  description: "All natural pine, faux fur and a bit of soho vibes. Dawn by day.",
  descriptionZh: "松木、绒毛与一点苏活区情调；白天是 Dawn。",
  credit: "Rosé Pine (MIT)",
  fonts: sans,
  light: { bg: "#faf4ed", bgAlt: "#f2e9e1", surface: "#f2e9e1", border: "#dfdad9", text: "#575279", textMuted: "#5f5a80", accent: "#286983", link: "#286983", tag: "#9a4a62", tagBg: "#f5e2e6", h1: "#7a6596", h2: "#286983", h3: "#9a4a62", bullet: "#d7827e", highlight: "#f6dfc0", code: "#286983", codeBg: "#f2e9e1" },
  dark: { bg: "#191724", bgAlt: "#1f1d2e", surface: "#26233a", border: "#403d52", text: "#e0def4", textMuted: "#a6a2c4", accent: "#c4a7e7", link: "#9ccfd8", tag: "#ebbcba", tagBg: "#3a2b35", h1: "#c4a7e7", h2: "#ebbcba", h3: "#9ccfd8", bullet: "#eb6f92", highlight: "#403d52", highlightText: "#f6c177", code: "#f6c177", codeBg: "#1f1d2e" },
});

export const one = defineTheme({
  id: "one", name: "One", nameZh: "One", category: "editor",
  description: "Atom's One Dark and One Light, the classic editor pair.",
  descriptionZh: "Atom 的 One Dark 与 One Light，经典编辑器双子。",
  credit: "One Dark / One Light from Atom (MIT)",
  fonts: sans,
  light: { bg: "#fafafa", bgAlt: "#f0f0f1", surface: "#eaeaeb", border: "#d4d4d6", text: "#383a42", textMuted: "#5c5f69", accent: "#3a6fe0", link: "#2f5fcf", tag: "#a626a4", tagBg: "#f5e3f5", h1: "#a626a4", h2: "#3a6fe0", h3: "#986801", bullet: "#4078f2", highlight: "#fdf1c7", code: "#3a7a39", codeBg: "#f0f0f1" },
  dark: { bg: "#282c34", bgAlt: "#21252b", surface: "#2c313a", border: "#3e4451", text: "#abb2bf", textMuted: "#9da5b4", accent: "#61afef", link: "#61afef", tag: "#d398e6", tagBg: "#3b2f44", h1: "#c678dd", h2: "#61afef", h3: "#98c379", bullet: "#61afef", highlight: "#3e4451", highlightText: "#e5c07b", code: "#98c379", codeBg: "#21252b" },
});

export const kanagawa = defineTheme({
  id: "kanagawa", name: "Kanagawa", nameZh: "神奈川", category: "editor",
  description: "Inspired by The Great Wave off Kanagawa: wave by night, lotus by day.",
  descriptionZh: "取自《神奈川冲浪里》：夜是 Wave，昼是 Lotus。",
  credit: "Kanagawa by rebelot (MIT)",
  fonts: sans,
  light: { bg: "#f2ecbc", bgAlt: "#e7dba0", surface: "#e5ddb0", border: "#cfc49a", text: "#43435a", textMuted: "#55546a", accent: "#4d699b", link: "#435d8c", tag: "#8f3d5a", tagBg: "#f2dccc", h1: "#624c83", h2: "#4d699b", h3: "#5a7140", bullet: "#c84053", highlight: "#e9cf8f", code: "#46602f", codeBg: "#e7dba0" },
  dark: { bg: "#1f1f28", bgAlt: "#16161d", surface: "#2a2a37", border: "#363646", text: "#dcd7ba", textMuted: "#a6a69c", accent: "#7e9cd8", link: "#7e9cd8", tag: "#d27e99", tagBg: "#3a2a33", h1: "#957fb8", h2: "#7e9cd8", h3: "#98bb6c", bullet: "#ffa066", highlight: "#2d4f67", code: "#98bb6c", codeBg: "#16161d" },
});

export const github = defineTheme({
  id: "github", name: "GitHub", nameZh: "GitHub", category: "editor",
  description: "Familiar GitHub Primer colors, light and dark default.",
  descriptionZh: "熟悉的 GitHub Primer 配色，亮暗两套默认主题。",
  credit: "GitHub Primer primitives (MIT)",
  fonts: { body: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif', heading: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif', mono: SYSTEM_MONO },
  light: { bg: "#ffffff", bgAlt: "#f6f8fa", surface: "#f6f8fa", border: "#d1d9e0", text: "#1f2328", textMuted: "#59636e", accent: "#0969da", link: "#0969da", tag: "#0550ae", tagBg: "#ddf4ff", h1: "#1f2328", h2: "#1f2328", h3: "#1f2328", bullet: "#59636e", highlight: "#fff8c5", code: "#1f2328", codeBg: "#eff2f5", quote: "#d1d9e0" },
  dark: { bg: "#0d1117", bgAlt: "#151b23", surface: "#151b23", border: "#3d444d", text: "#f0f6fc", textMuted: "#9198a1", accent: "#4493f8", link: "#4493f8", tag: "#79c0ff", tagBg: "#0d2542", h1: "#f0f6fc", h2: "#f0f6fc", h3: "#f0f6fc", bullet: "#9198a1", highlight: "#3b2f00", highlightText: "#f0f6fc", code: "#f0f6fc", codeBg: "#262c36", quote: "#3d444d" },
  css: `:theme .rm-heading-level-1 > .rm-block-main, :theme .rm-heading-level-2 > .rm-block-main { border-bottom: 1px solid var(--rpt-border); }`,
});
