/**
 * Rendering for inline styles (syntax.ts). Content formatting stays visible whether
 * or not a Power Themes theme is active, so these rules are not scoped to rpt-on.
 */
import { HIGHLIGHT_SWATCHES, TEXT_SWATCHES } from "../ui/swatches";
import { STYLE_VALUES, type StyleKey } from "./syntax";

const TAG = '.rm-page-ref--tag[data-tag^="rpt:"]';

/** Matches a highlight followed by a style tag containing `key=value;`. */
// `:root` keeps these above the theme's own highlight rule whatever the slot order.
const styled = (key: StyleKey, value: string) =>
  `:root .rm-highlight:has(+ .rm-page-ref--tag[data-tag^="rpt:${key}=${value};"]), :root .rm-highlight:has(+ ${TAG}[data-tag*=";${key}=${value};"])`;

const SIZES: Record<string, string> = { xs: "0.8em", sm: "0.9em", lg: "1.2em", xl: "1.45em", xxl: "1.8em" };
export const FONT_STACKS: Record<string, string> = {
  sans: 'Inter, -apple-system, "PingFang SC", sans-serif',
  serif: 'Georgia, "Songti SC", "Noto Serif SC", serif',
  mono: '"SF Mono", Menlo, Consolas, monospace',
  kai: '"LXGW WenKai", "Kaiti SC", STKaiti, KaiTi, serif',
  song: '"Noto Serif SC", "Songti SC", SimSun, serif',
};

export function formatCss(): string {
  const rules = [
    `${TAG} { display: none !important; }`,
    `:root .rm-highlight:has(+ ${TAG}) { background: transparent; color: inherit; padding: 0; border-radius: 3px; }`,
  ];
  for (const { name, pair } of TEXT_SWATCHES) rules.push(`${styled("c", name)} { color: light-dark(${pair.light}, ${pair.dark}) !important; }`);
  for (const { name, pair } of HIGHLIGHT_SWATCHES) rules.push(`${styled("b", name)} { background: light-dark(${pair.light}, ${pair.dark}) !important; padding: 0 2px; }`);
  for (const weight of STYLE_VALUES.w) rules.push(`${styled("w", weight)} { font-weight: ${Number(weight) * 100}; }`);
  for (const size of STYLE_VALUES.s) rules.push(`${styled("s", size)} { font-size: ${SIZES[size]}; }`);
  for (const font of STYLE_VALUES.f) rules.push(`${styled("f", font)} { font-family: ${FONT_STACKS[font]}; }`);
  rules.push(`${styled("u", "1")} { text-decoration: underline; text-underline-offset: 3px; }`);
  return rules.join("\n");
}
