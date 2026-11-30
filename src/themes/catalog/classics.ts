/** Classic Power Themes, reimagined on the token system with light and dark sides. */
import { defineTheme } from "../compile";
import { SYSTEM_MONO, SYSTEM_SANS, SYSTEM_SERIF } from "../tokens";

const sans = { body: SYSTEM_SANS, heading: SYSTEM_SANS, mono: SYSTEM_MONO };
const PLAYFAIR = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap";

export const bearPanic = defineTheme({
  id: "bear-panic", name: "Bear Panic", nameZh: "熊之惊慌", category: "classic",
  description: "Charcoal night with a hot-pink pulse; blush-white day.",
  descriptionZh: "炭黑夜色配一抹亮粉，白天是淡淡的腮红白。",
  fonts: sans,
  light: { bg: "#fffafa", bgAlt: "#f7eef0", surface: "#f5e9ec", border: "#e8d3d9", text: "#2c2326", textMuted: "#6e5a60", accent: "#c2185b", link: "#b0164f", tag: "#a3164f", tagBg: "#fbe3ec", h1: "#a3164f", h2: "#c2185b", h3: "#7b2d4a", bullet: "#e2486f", highlight: "#ffd6e3", code: "#a3164f", codeBg: "#f5e9ec" },
  dark: { bg: "#1c1a1e", bgAlt: "#161417", surface: "#262328", border: "#36313a", text: "#e8e1e6", textMuted: "#a89ca4", accent: "#ff5c8a", link: "#ff7aa0", tag: "#ff9cba", tagBg: "#3d2230", h1: "#ff7aa0", h2: "#ff5c8a", h3: "#f2a7c0", bullet: "#ff5c8a", highlight: "#4a2333", code: "#ff9cba", codeBg: "#161417" },
});

export const bubblegum = defineTheme({
  id: "bubblegum", name: "Bubblegum", nameZh: "泡泡糖", category: "classic",
  description: "Candy pink and mint, playful but still easy to read.",
  descriptionZh: "糖果粉配薄荷绿，俏皮又不失可读性。",
  fonts: sans,
  light: { bg: "#fff7fb", bgAlt: "#fdeef6", surface: "#fbe7f2", border: "#f2d1e3", text: "#3b2340", textMuted: "#75587a", accent: "#c2257a", link: "#a8246a", tag: "#0f7a63", tagBg: "#d8f5ec", h1: "#a8246a", h2: "#8e44ad", h3: "#0f7a63", bullet: "#f06fb0", highlight: "#ffe0f0", code: "#8e44ad", codeBg: "#fbe7f2" },
  dark: { bg: "#241826", bgAlt: "#1d131f", surface: "#30203a", border: "#45304f", text: "#f6e6f2", textMuted: "#c7a9c2", accent: "#ff8cc6", link: "#ff9fd0", tag: "#7ee8c8", tagBg: "#1f3d36", h1: "#ffa8d6", h2: "#d9a6ff", h3: "#7ee8c8", bullet: "#ff8cc6", highlight: "#4d2645", code: "#d9a6ff", codeBg: "#1d131f" },
});

export const caesar = defineTheme({
  id: "caesar", name: "Caesar", nameZh: "凯撒", category: "classic",
  description: "Imperial crimson and gold with Roman capitals for headings.",
  descriptionZh: "帝国绯红与金色，标题用罗马碑刻体。",
  fonts: { body: SYSTEM_SANS, heading: '"Cinzel", Georgia, serif', mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&display=swap"],
  light: { bg: "#fbf8f3", bgAlt: "#f2ebe0", surface: "#efe6d8", border: "#ddd0bb", text: "#2b2420", textMuted: "#6b5d52", accent: "#9b1c1c", link: "#9b1c1c", tag: "#6e5200", tagBg: "#f6ebc7", h1: "#7f1616", h2: "#9b1c1c", h3: "#7a5b00", bullet: "#b8860b", highlight: "#f7e4a8", code: "#7f1616", codeBg: "#f2ebe0" },
  dark: { bg: "#1a1214", bgAlt: "#140e10", surface: "#251a1d", border: "#3a2a2e", text: "#efe4d8", textMuted: "#b3a08f", accent: "#e0a63a", link: "#f0b44c", tag: "#f0c96a", tagBg: "#3d2f12", h1: "#f0c96a", h2: "#e86a5a", h3: "#e0a63a", bullet: "#e0a63a", highlight: "#4a3510", code: "#f0c96a", codeBg: "#140e10" },
});

export const darkage = defineTheme({
  id: "darkage", name: "Darkage", nameZh: "黑暗时代", category: "classic",
  description: "Parchment and candlelight amber, like a scriptorium at night.",
  descriptionZh: "羊皮纸与烛光琥珀，像深夜的抄经室。",
  fonts: { body: SYSTEM_SANS, heading: '"Cormorant Garamond", Georgia, serif', mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&display=swap"],
  light: { bg: "#f6efe1", bgAlt: "#ece1cc", surface: "#e9dcc3", border: "#d2c1a0", text: "#2e2418", textMuted: "#66563f", accent: "#8a4b08", link: "#7a3f05", tag: "#6b3a10", tagBg: "#efdcc0", h1: "#5c3310", h2: "#8a4b08", h3: "#6b5a2a", bullet: "#a0642a", highlight: "#f0d9a0", code: "#6b3a10", codeBg: "#ece1cc" },
  dark: { bg: "#1b1610", bgAlt: "#15110c", surface: "#261f17", border: "#3a3024", text: "#eadcc4", textMuted: "#b0a084", accent: "#e0a24a", link: "#f0b866", tag: "#f2c48a", tagBg: "#3d2c18", h1: "#f2c48a", h2: "#e0a24a", h3: "#c9b28a", bullet: "#e0a24a", highlight: "#4d3818", code: "#f2c48a", codeBg: "#15110c" },
  css: `:theme .rm-title-display { font-size: 2.6em; font-weight: 700; }`,
});

export const float = defineTheme({
  id: "float", name: "Float", nameZh: "浮云", category: "classic",
  description: "Airy sky blue and lots of white space.",
  descriptionZh: "轻盈的天空蓝，大量留白。",
  fonts: sans,
  light: { bg: "#f9fbfe", bgAlt: "#f1f5fb", surface: "#edf2fa", border: "#dbe4f0", text: "#24303f", textMuted: "#5b6b80", accent: "#2f6fdb", link: "#2a63c9", tag: "#2a63c9", tagBg: "#e3ecfb", h1: "#1f4fa3", h2: "#2f6fdb", h3: "#3c6e8f", bullet: "#7aa5ec", highlight: "#dcebff", code: "#1f4fa3", codeBg: "#edf2fa" },
  dark: { bg: "#141a23", bgAlt: "#10151d", surface: "#1c2430", border: "#2b3646", text: "#dfe7f2", textMuted: "#9aa9bd", accent: "#79a8ff", link: "#8cb4ff", tag: "#a9c6ff", tagBg: "#213252", h1: "#a9c6ff", h2: "#79a8ff", h3: "#9fc3d6", bullet: "#79a8ff", highlight: "#25395a", code: "#a9c6ff", codeBg: "#10151d" },
  css: `:theme .rm-reference-item, :theme .rm-embed-container { box-shadow: 0 6px 20px rgba(30, 60, 120, 0.08); border-color: transparent; }`,
});

export const gambler = defineTheme({
  id: "gambler", name: "Gambler", nameZh: "赌徒", category: "classic",
  description: "Card-table green felt and gold chips.",
  descriptionZh: "牌桌的绿呢与金色筹码。",
  fonts: { body: '"Rubik", Inter, sans-serif', heading: '"Rubik", Inter, sans-serif', mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700&display=swap"],
  light: { bg: "#f7f6ef", bgAlt: "#ecebe0", surface: "#e8e7da", border: "#d3d1bf", text: "#1f2a22", textMuted: "#56604f", accent: "#0f6b3a", link: "#0f6b3a", tag: "#7a5600", tagBg: "#f4e8c2", h1: "#0b5530", h2: "#0f6b3a", h3: "#7a5600", bullet: "#c9a227", highlight: "#efe0a6", code: "#0b5530", codeBg: "#ecebe0" },
  dark: { bg: "#0f2418", bgAlt: "#0b1c13", surface: "#163321", border: "#23472f", text: "#e9efe3", textMuted: "#a5b8a4", accent: "#e2b64a", link: "#f0c860", tag: "#f0c860", tagBg: "#3a3315", h1: "#f0c860", h2: "#e2b64a", h3: "#9ad6a5", bullet: "#e2b64a", highlight: "#45401a", code: "#f0c860", codeBg: "#0b1c13" },
});

export const hipster = defineTheme({
  id: "hipster", name: "Hipster", nameZh: "文艺范", category: "classic",
  description: "Retro mustard, teal and geometric type.",
  descriptionZh: "复古芥末黄、青绿色和几何字体。",
  fonts: { body: SYSTEM_SANS, heading: '"Josefin Sans", Inter, sans-serif', mono: SYSTEM_MONO },
  fontUrls: ["https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@600;700&display=swap"],
  light: { bg: "#faf6ec", bgAlt: "#f1eadb", surface: "#eee5d2", border: "#dccfb3", text: "#2f2a24", textMuted: "#6a6052", accent: "#1f6f78", link: "#1f6f78", tag: "#8a4f16", tagBg: "#f5e3c6", h1: "#1f6f78", h2: "#b35c1e", h3: "#6b5d2a", bullet: "#d9a13b", highlight: "#f3dfa2", code: "#8a4f16", codeBg: "#f1eadb" },
  dark: { bg: "#1e2324", bgAlt: "#181c1d", surface: "#283031", border: "#384243", text: "#ece4d4", textMuted: "#b3a891", accent: "#5fc2cb", link: "#7dd0d8", tag: "#f2b56b", tagBg: "#3d2f1d", h1: "#7dd0d8", h2: "#f2b56b", h3: "#d9c27a", bullet: "#d9a13b", highlight: "#4a3f1f", code: "#f2b56b", codeBg: "#181c1d" },
  css: `:theme .rm-title-display { text-transform: uppercase; letter-spacing: 0.04em; }`,
});

export const magazine = defineTheme({
  id: "magazine", name: "Magazine", nameZh: "杂志", category: "classic",
  description: "Glossy editorial: big serif headlines and a red masthead accent.",
  descriptionZh: "杂志排版：大号衬线标题，配一抹刊头红。",
  fonts: { body: SYSTEM_SANS, heading: '"Playfair Display", Georgia, serif', mono: SYSTEM_MONO },
  fontUrls: [PLAYFAIR],
  light: { bg: "#ffffff", bgAlt: "#f6f5f3", surface: "#f3f1ee", border: "#e1ddd6", text: "#1a1a1a", textMuted: "#5c5c5c", accent: "#c8102e", link: "#b30e29", tag: "#b30e29", tagBg: "#fbe4e8", h1: "#111111", h2: "#c8102e", h3: "#333333", bullet: "#c8102e", highlight: "#ffe5b4", code: "#b30e29", codeBg: "#f3f1ee" },
  dark: { bg: "#121212", bgAlt: "#0d0d0d", surface: "#1d1d1d", border: "#2f2f2f", text: "#ececec", textMuted: "#a8a8a8", accent: "#ff5a6e", link: "#ff7083", tag: "#ff8a9a", tagBg: "#3d1a20", h1: "#ffffff", h2: "#ff5a6e", h3: "#d6d6d6", bullet: "#ff5a6e", highlight: "#4a3a14", code: "#ff8a9a", codeBg: "#0d0d0d" },
  css: `:theme .rm-title-display { font-size: 2.8em; font-weight: 800; border-bottom: 3px solid var(--rpt-accent); padding-bottom: 6px; }`,
});

export const mermaid = defineTheme({
  id: "mermaid", name: "Mermaid", nameZh: "人鱼", category: "classic",
  description: "Sea glass teal with a hint of pearl violet.",
  descriptionZh: "海玻璃般的青绿，点缀珍珠紫。",
  fonts: sans,
  light: { bg: "#f4fafa", bgAlt: "#e9f4f4", surface: "#e3f0f0", border: "#c9e0e0", text: "#1d3336", textMuted: "#4f6b6e", accent: "#0e7c86", link: "#0e6f78", tag: "#0e6f78", tagBg: "#d6eff0", h1: "#0b5c64", h2: "#0e7c86", h3: "#6a4c93", bullet: "#39a2ae", highlight: "#cdeff1", code: "#0b5c64", codeBg: "#e3f0f0" },
  dark: { bg: "#0d1f24", bgAlt: "#0a181c", surface: "#13292f", border: "#1f3d44", text: "#dcefef", textMuted: "#93b4b6", accent: "#5fd0d9", link: "#74d8e0", tag: "#9be4ea", tagBg: "#173c42", h1: "#9be4ea", h2: "#5fd0d9", h3: "#c3a6f2", bullet: "#39a2ae", highlight: "#1c4a50", code: "#9be4ea", codeBg: "#0a181c" },
});

export const railscast = defineTheme({
  id: "railscast", name: "Railscast", nameZh: "铁轨", category: "classic",
  description: "The Railscasts palette: warm charcoal, copper and gold.",
  descriptionZh: "Railscasts 配色：暖炭灰、铜色和金色。",
  credit: "Railscasts color scheme by Ryan Bates",
  fonts: sans,
  light: { bg: "#fbf8f4", bgAlt: "#f2ede6", surface: "#efe9e1", border: "#ddd4c8", text: "#2b2b2b", textMuted: "#5e5a55", accent: "#a85a1f", link: "#9a521c", tag: "#3f6d8f", tagBg: "#e2edf5", h1: "#8f4a14", h2: "#a85a1f", h3: "#4f6b2a", bullet: "#cc7833", highlight: "#f6e2b8", code: "#8f4a14", codeBg: "#efe9e1" },
  dark: { bg: "#2b2b2b", bgAlt: "#232323", surface: "#333333", border: "#444444", text: "#e6e1dc", textMuted: "#aaa49c", accent: "#cc7833", link: "#ffc66d", tag: "#a5c261", tagBg: "#3a4224", h1: "#ffc66d", h2: "#da8a4c", h3: "#a5c261", bullet: "#cc7833", highlight: "#4f3f1a", code: "#ffc66d", codeBg: "#232323" },
});

export const railscastPurple = defineTheme({
  id: "railscast-purple", name: "Railscast Purple", nameZh: "铁轨·紫", category: "classic",
  description: "Railscast's warm charcoal with a lavender accent.",
  descriptionZh: "Railscast 的暖炭灰，换上薰衣草紫。",
  credit: "Railscasts color scheme by Ryan Bates",
  fonts: sans,
  light: { bg: "#fbf8f4", bgAlt: "#f2ede6", surface: "#efe9e1", border: "#ddd4c8", text: "#2b2b2b", textMuted: "#5e5a55", accent: "#6a4fb0", link: "#6a4fb0", tag: "#6a4fb0", tagBg: "#ece8fa", h1: "#563d99", h2: "#6a4fb0", h3: "#8f4a14", bullet: "#9b87dd", highlight: "#e6e0fa", code: "#563d99", codeBg: "#efe9e1" },
  dark: { bg: "#2b2b2b", bgAlt: "#232323", surface: "#333333", border: "#444444", text: "#e6e1dc", textMuted: "#aaa49c", accent: "#b6b3eb", link: "#c9c6f2", tag: "#c9c6f2", tagBg: "#3a3654", h1: "#d0cdf5", h2: "#b6b3eb", h3: "#ffc66d", bullet: "#b6b3eb", highlight: "#3d3a5c", code: "#d0cdf5", codeBg: "#232323" },
});

export const tokiwa = defineTheme({
  id: "tokiwa", name: "Tokiwa", nameZh: "常磐", category: "classic",
  description: "Japanese evergreen (常磐色) on washi, with a bengara red accent.",
  descriptionZh: "和纸上的常磐绿，点缀弁柄红。",
  fonts: { body: SYSTEM_SANS, heading: SYSTEM_SERIF, mono: SYSTEM_MONO },
  light: { bg: "#f7f6f0", bgAlt: "#edece3", surface: "#e9e8dd", border: "#d4d3c4", text: "#1f2a24", textMuted: "#56625a", accent: "#007b43", link: "#006b3a", tag: "#006b3a", tagBg: "#dcefe3", h1: "#005c32", h2: "#007b43", h3: "#8b4c39", bullet: "#2e8b57", highlight: "#e0efd6", code: "#005c32", codeBg: "#edece3" },
  dark: { bg: "#10201a", bgAlt: "#0c1914", surface: "#172c23", border: "#24402f", text: "#e4ece6", textMuted: "#a1b5a8", accent: "#4cc38a", link: "#63d29c", tag: "#8ee0b6", tagBg: "#1a3d2b", h1: "#8ee0b6", h2: "#4cc38a", h3: "#e3a38c", bullet: "#4cc38a", highlight: "#1f4a35", code: "#8ee0b6", codeBg: "#0c1914" },
});

export const zenithdecker = defineTheme({
  id: "zenithdecker", name: "Zenithdecker", nameZh: "天顶", category: "classic",
  description: "Leyendecker's modern sibling: cool blues, copper and elegant serifs.",
  descriptionZh: "Leyendecker 的现代版：冷调蓝、铜色与优雅衬线。",
  fonts: { body: SYSTEM_SANS, heading: '"Playfair Display", Georgia, serif', mono: SYSTEM_MONO },
  fontUrls: [PLAYFAIR],
  light: { bg: "#f5f7fa", bgAlt: "#e9eef4", surface: "#e5ebf2", border: "#cfd8e3", text: "#1e2733", textMuted: "#536176", accent: "#1d5c96", link: "#1d5c96", tag: "#a14b1f", tagBg: "#f5e1d5", h1: "#13406b", h2: "#1d5c96", h3: "#a14b1f", bullet: "#3b82c4", highlight: "#dbe8f6", code: "#13406b", codeBg: "#e9eef4" },
  dark: { bg: "#0f1824", bgAlt: "#0b131d", surface: "#16222f", border: "#253446", text: "#e3e9f1", textMuted: "#9eaec2", accent: "#6fb0ea", link: "#86bdf0", tag: "#f2a57c", tagBg: "#3d2619", h1: "#a9d0f5", h2: "#6fb0ea", h3: "#f2a57c", bullet: "#6fb0ea", highlight: "#1f3550", code: "#a9d0f5", codeBg: "#0b131d" },
});
