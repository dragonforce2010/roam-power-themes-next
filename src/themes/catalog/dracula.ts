import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS } from "../tokens";

export const dracula = defineTheme({
  id: "dracula",
  name: "Dracula",
  nameZh: "德古拉",
  category: "classic",
  description: "The beloved Dracula palette, with its official Alucard light variant.",
  descriptionZh: "经典 Dracula 配色，亮色版采用官方的 Alucard。",
  credit: "Dracula color scheme (MIT), draculatheme.com",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: {
    bg: "#fffbeb", bgAlt: "#f5f0dc", surface: "#f2ecd3", border: "#ddd6bd",
    text: "#1f1f1f", textMuted: "#635d45", accent: "#644ac9", link: "#644ac9",
    tag: "#a3144d", tagBg: "#f7e3e6", h1: "#644ac9", h2: "#a3144d", h3: "#036a96",
    bullet: "#a3144d", highlight: "#f1e3a6", code: "#14710a", codeBg: "#f2ecd3", quote: "#644ac9",
  },
  dark: {
    bg: "#282a36", bgAlt: "#21222c", surface: "#343746", border: "#44475a",
    text: "#f8f8f2", textMuted: "#a7acc8", accent: "#bd93f9", link: "#8be9fd",
    tag: "#ff79c6", tagBg: "#3d2f45", h1: "#bd93f9", h2: "#ff79c6", h3: "#50fa7b",
    bullet: "#ff79c6", highlight: "#5c5a2e", highlightText: "#f1fa8c", code: "#50fa7b", codeBg: "#21222c", quote: "#bd93f9",
  },
});
