import { defineTheme } from "../compile";
import { SYSTEM_MONO } from "../tokens";

const SERIF = '"Playfair Display", Georgia, "Songti SC", serif';
const BODY = '"Source Serif 4", Georgia, "Songti SC", serif';

export const leyendecker = defineTheme({
  id: "leyendecker",
  name: "Leyendecker",
  nameZh: "莱恩德克",
  category: "classic",
  description: "Golden-age illustration: cream paper, navy ink and terracotta. Dark side is Leyendarker.",
  descriptionZh: "黄金时代插画风：奶油纸、藏青墨和赤陶色；暗色即 Leyendarker。",
  fonts: { body: BODY, heading: SERIF, mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap"],
  light: {
    bg: "#f8f1e3", bgAlt: "#efe4cf", surface: "#ece0c8", border: "#d8c7a6",
    text: "#2a2f3a", textMuted: "#5f5a4d", accent: "#b04a2f", link: "#1f3b63",
    tag: "#8e3a24", tagBg: "#f1dccd", h1: "#1f3b63", h2: "#b04a2f", h3: "#3d5a80",
    bullet: "#b04a2f", highlight: "#f0d9a8", code: "#8e3a24", codeBg: "#efe4cf", quote: "#b04a2f",
  },
  dark: {
    bg: "#151b26", bgAlt: "#10151e", surface: "#1d2533", border: "#2c3647",
    text: "#ece3d0", textMuted: "#b2a68c", accent: "#e08b5f", link: "#9bb8e0",
    tag: "#f0a57c", tagBg: "#3a2a22", h1: "#f0d9a8", h2: "#e08b5f", h3: "#9bb8e0",
    bullet: "#e08b5f", highlight: "#4a3c22", code: "#f0a57c", codeBg: "#10151e", quote: "#e08b5f",
  },
  css: `:theme .rm-title-display { font-weight: 700; letter-spacing: 0.01em; }`,
});
