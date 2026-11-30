import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS } from "../tokens";

export const kortex = defineTheme({
  id: "kortex",
  name: "Kortex",
  nameZh: "Kortex",
  category: "kortex",
  description: "Quiet monochrome with crisp hierarchy. No color, just structure.",
  descriptionZh: "安静的黑白灰，靠层次而不是颜色说话。",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: {
    bg: "#ffffff", bgAlt: "#f7f7f7", surface: "#f5f5f5", border: "#e2e2e2",
    text: "#2b2b2b", textMuted: "#6b6b6b", accent: "#1a1a1a", link: "#1a1a1a",
    tag: "#3d3d3d", tagBg: "#efefef", h1: "#111111", h2: "#1a1a1a", h3: "#2b2b2b",
    bullet: "#9a9a9a", highlight: "#ececec", code: "#1a1a1a", codeBg: "#f5f5f5", quote: "#bdbdbd",
  },
  dark: {
    bg: "#1f1f1f", bgAlt: "#191919", surface: "#2a2a2a", border: "#3a3a3a",
    text: "#e6e6e6", textMuted: "#a3a3a3", accent: "#f2f2f2", link: "#ffffff",
    tag: "#e0e0e0", tagBg: "#333333", h1: "#ffffff", h2: "#f2f2f2", h3: "#e6e6e6",
    bullet: "#7a7a7a", highlight: "#3a3a3a", code: "#f2f2f2", codeBg: "#2a2a2a", quote: "#5c5c5c",
  },
  css: `:theme .rm-title-display { letter-spacing: -0.02em; font-weight: 700; }
:theme .rm-page-ref--link { text-decoration: underline; text-decoration-color: var(--rpt-border); text-underline-offset: 3px; }`,
});
