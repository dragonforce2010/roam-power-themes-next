import type { ColorPair } from "../settings/customize";

/** Text-weight colors: a darker shade for light mode, a lighter one for dark mode. */
export const TEXT_SWATCHES: { name: string; pair: ColorPair }[] = [
  { name: "red", pair: { light: "#b42318", dark: "#ff8a80" } },
  { name: "orange", pair: { light: "#b54708", dark: "#ffb26b" } },
  { name: "amber", pair: { light: "#8a6100", dark: "#f2c94c" } },
  { name: "green", pair: { light: "#1a7f37", dark: "#6fdc8c" } },
  { name: "teal", pair: { light: "#0f766e", dark: "#5eead4" } },
  { name: "cyan", pair: { light: "#0e7490", dark: "#67e8f9" } },
  { name: "blue", pair: { light: "#0b5cd5", dark: "#82b4ff" } },
  { name: "indigo", pair: { light: "#4338ca", dark: "#a5b4fc" } },
  { name: "violet", pair: { light: "#6d28d9", dark: "#c4b5fd" } },
  { name: "pink", pair: { light: "#be185d", dark: "#f9a8d4" } },
  { name: "brown", pair: { light: "#7c4a1e", dark: "#e0b48a" } },
  { name: "slate", pair: { light: "#334155", dark: "#cbd5e1" } },
];

/** Background-weight colors for highlights. */
export const HIGHLIGHT_SWATCHES: { name: string; pair: ColorPair }[] = [
  { name: "yellow", pair: { light: "#fff0a8", dark: "#5c4b00" } },
  { name: "green", pair: { light: "#d3f5dc", dark: "#1e4d2b" } },
  { name: "blue", pair: { light: "#dbeafe", dark: "#1e3a5f" } },
  { name: "pink", pair: { light: "#fce7f3", dark: "#5b2140" } },
  { name: "purple", pair: { light: "#ede9fe", dark: "#3b2a63" } },
  { name: "gray", pair: { light: "#ececec", dark: "#3a3a3a" } },
];
