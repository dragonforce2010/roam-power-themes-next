import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS } from "../tokens";

export const bearGotham = defineTheme({
  id: "bear-gotham",
  name: "Bear Gotham",
  nameZh: "哥谭",
  category: "classic",
  description: "Deep teal night with a calm jade accent, and a warm paper day.",
  descriptionZh: "深青色夜晚配玉绿点缀，白天是温暖的纸色。",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: {
    bg: "#faf9f6", bgAlt: "#f1efe9", surface: "#eeece5", border: "#dcd9cf",
    text: "#26302e", textMuted: "#5f6b68", accent: "#17795d", link: "#17795d",
    tag: "#17795d", tagBg: "#e2f1ec", h1: "#145f4a", h2: "#17795d", h3: "#2b6f63",
    bullet: "#2eb88c", highlight: "#d7efe6", code: "#145f4a", codeBg: "#eeece5", quote: "#2eb88c",
  },
  dark: {
    bg: "#0f1a1c", bgAlt: "#0b1416", surface: "#16262a", border: "#24393d",
    text: "#cfe3df", textMuted: "#8aa6a1", accent: "#3fd0a0", link: "#5ad8b0",
    tag: "#5ad8b0", tagBg: "#163a33", h1: "#7fe6c4", h2: "#5ad8b0", h3: "#9cc9c2",
    bullet: "#3fd0a0", highlight: "#1f4a40", code: "#7fe6c4", codeBg: "#0b1416", quote: "#3fd0a0",
  },
});
