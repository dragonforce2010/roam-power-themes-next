import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS } from "../tokens";

export const nightOwlish = defineTheme({
  id: "night-owlish",
  name: "Night Owlish",
  nameZh: "夜猫子",
  category: "classic",
  description: "Night Owl's deep-ocean blues for late sessions, Light Owl by day.",
  descriptionZh: "Night Owl 的深海蓝，适合熬夜；白天是 Light Owl。",
  credit: "Night Owl by Sarah Drasner (MIT)",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO },
  light: {
    bg: "#fbfbfb", bgAlt: "#f0f0f0", surface: "#f0f0f0", border: "#d9d9d9",
    text: "#403f53", textMuted: "#5f5e70", accent: "#3a66c4", link: "#3464c8",
    tag: "#7f3aa8", tagBg: "#f2e6f8", h1: "#994cc3", h2: "#3464c8", h3: "#0c7c68",
    bullet: "#4876d6", highlight: "#e0e7ff", code: "#0a6b59", codeBg: "#f0f0f0", quote: "#4876d6",
  },
  dark: {
    bg: "#011627", bgAlt: "#01111d", surface: "#0b2942", border: "#1d3b53",
    text: "#d6deeb", textMuted: "#8fa3b8", accent: "#82aaff", link: "#82aaff",
    tag: "#c792ea", tagBg: "#2a1f45", h1: "#c792ea", h2: "#82aaff", h3: "#7fdbca",
    bullet: "#7fdbca", highlight: "#1d3b53", code: "#addb67", codeBg: "#01111d", quote: "#82aaff",
  },
});
