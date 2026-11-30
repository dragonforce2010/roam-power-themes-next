import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS } from "../tokens";

export const lilac = defineTheme({
  id: "lilac",
  name: "Lilac",
  nameZh: "丁香",
  category: "classic",
  description: "Soft lavender light and a velvet plum night.",
  descriptionZh: "柔和的薰衣草白天，丝绒般的梅紫夜晚。",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: {
    bg: "#fbf9ff", bgAlt: "#f3eefc", surface: "#efe8fb", border: "#ddd2f2",
    text: "#2f2840", textMuted: "#6a5f80", accent: "#7a4fc9", link: "#6c43bd",
    tag: "#6c43bd", tagBg: "#ece3fb", h1: "#5b3aa0", h2: "#7a4fc9", h3: "#8d5fb8",
    bullet: "#a084d8", highlight: "#e7dcfb", code: "#6c43bd", codeBg: "#f3eefc", quote: "#a084d8",
  },
  dark: {
    bg: "#1e1a28", bgAlt: "#18141f", surface: "#28223a", border: "#3a3150",
    text: "#e9e3f5", textMuted: "#aea3c4", accent: "#c3a6f2", link: "#cdb3f7",
    tag: "#d6bff9", tagBg: "#3a2d55", h1: "#dcc8fb", h2: "#c3a6f2", h3: "#e0b3e6",
    bullet: "#a084d8", highlight: "#433463", code: "#d6bff9", codeBg: "#18141f", quote: "#a084d8",
  },
});
