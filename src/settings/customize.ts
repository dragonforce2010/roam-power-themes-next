/**
 * User customizations layered over any theme. Every item is stored under
 * `rpt3-custom-<id>`; an item that is not stored follows the theme, so switching
 * themes keeps only what the user changed.
 */
import { contrastRatio, isHex, readableOn } from "../themes/contrast";
import { SYSTEM_MONO, SYSTEM_SANS, SYSTEM_SERIF } from "../themes/tokens";
import { customKey } from "./schema";

export interface ColorPair {
  light: string;
  dark: string;
}

export type CustomGroup = "colors" | "typography" | "layout";

interface BaseItem {
  id: string;
  group: CustomGroup;
  label: string;
  labelZh: string;
}

export interface ColorItem extends BaseItem {
  kind: "color";
  tokens: string[];
  /** A token whose text color is derived to stay readable on this color. */
  readableToken?: string;
}

export interface ChoiceOption {
  value: string;
  label: string;
  labelZh: string;
  css: string;
  fontUrl?: string;
}

export interface ChoiceItem extends BaseItem {
  kind: "choice";
  variable: string;
  options: ChoiceOption[];
}

export type CustomItem = ColorItem | ChoiceItem;

const font = (value: string, label: string, labelZh: string, css: string, fontUrl?: string): ChoiceOption => ({ value, label, labelZh, css, fontUrl });

const FONT_OPTIONS: ChoiceOption[] = [
  font("sans", "System sans", "系统无衬线", SYSTEM_SANS),
  font("serif", "Serif", "衬线", SYSTEM_SERIF),
  font("literata", "Literata", "Literata", '"Literata", Georgia, serif', "https://fonts.googleapis.com/css2?family=Literata:ital,wght@0,400;0,600;1,400&display=swap"),
  font("inter-tight", "Inter Tight", "Inter Tight", '"Inter Tight", Inter, sans-serif', "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600;700&display=swap"),
  font("wenkai", "LXGW WenKai", "霞鹜文楷", '"LXGW WenKai", "Kaiti SC", STKaiti, serif', "https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css"),
  font("noto-serif-sc", "Noto Serif SC", "思源宋体", '"Noto Serif SC", "Songti SC", serif', "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&display=swap"),
  font("mono", "Monospace", "等宽", SYSTEM_MONO),
];

export const CUSTOM_ITEMS: CustomItem[] = [
  { kind: "color", id: "accent", group: "colors", label: "Accent", labelZh: "强调色", tokens: ["--rpt-accent", "--rpt-selection", "--rpt-quote"], readableToken: "--rpt-on-accent" },
  { kind: "color", id: "link", group: "colors", label: "Links", labelZh: "链接", tokens: ["--rpt-link"] },
  { kind: "color", id: "heading", group: "colors", label: "Headings", labelZh: "标题", tokens: ["--rpt-title", "--rpt-h1", "--rpt-h2", "--rpt-h3"] },
  { kind: "color", id: "tag", group: "colors", label: "Tags", labelZh: "标签", tokens: ["--rpt-tag"] },
  { kind: "color", id: "highlight", group: "colors", label: "Highlight", labelZh: "高亮", tokens: ["--rpt-highlight"], readableToken: "--rpt-highlight-text" },
  { kind: "choice", id: "body-font", group: "typography", label: "Body font", labelZh: "正文字体", variable: "--rpt-font-body", options: FONT_OPTIONS },
  { kind: "choice", id: "heading-font", group: "typography", label: "Heading font", labelZh: "标题字体", variable: "--rpt-font-heading", options: FONT_OPTIONS },
  {
    kind: "choice", id: "font-size", group: "typography", label: "Text size", labelZh: "字号", variable: "--rpt-font-size",
    options: ["13", "14", "15", "16", "17", "18"].map((px) => ({ value: px, label: `${px}px`, labelZh: `${px}px`, css: `${px}px` })),
  },
  {
    kind: "choice", id: "line-height", group: "typography", label: "Line height", labelZh: "行高", variable: "--rpt-line-height",
    options: [
      { value: "compact", label: "Compact", labelZh: "紧凑", css: "1.4" },
      { value: "normal", label: "Normal", labelZh: "适中", css: "1.6" },
      { value: "relaxed", label: "Relaxed", labelZh: "宽松", css: "1.8" },
      { value: "loose", label: "Loose", labelZh: "疏朗", css: "2" },
    ],
  },
  {
    kind: "choice", id: "content-width", group: "layout", label: "Content width", labelZh: "内容宽度", variable: "--rpt-content-width",
    options: [
      { value: "narrow", label: "Narrow", labelZh: "窄", css: "680px" },
      { value: "medium", label: "Medium", labelZh: "中", css: "820px" },
      { value: "wide", label: "Wide", labelZh: "宽", css: "1040px" },
      { value: "full", label: "Full", labelZh: "满宽", css: "100%" },
    ],
  },
  {
    kind: "choice", id: "radius", group: "layout", label: "Corners", labelZh: "圆角", variable: "--rpt-radius",
    options: [
      { value: "sharp", label: "Sharp", labelZh: "直角", css: "0px" },
      { value: "soft", label: "Soft", labelZh: "柔和", css: "6px" },
      { value: "round", label: "Round", labelZh: "圆润", css: "12px" },
    ],
  },
];

export const CUSTOM_KEYS = CUSTOM_ITEMS.map((item) => customKey(item.id));

export function isColorPair(value: unknown): value is ColorPair {
  return (
    typeof value === "object" && value !== null &&
    isHex(String((value as ColorPair).light)) && isHex(String((value as ColorPair).dark))
  );
}

export function isValidValue(item: CustomItem, value: unknown): boolean {
  return item.kind === "color" ? isColorPair(value) : item.options.some((o) => o.value === value);
}

type Lookup = (key: string) => unknown;

function storedValue(item: CustomItem, get: Lookup): unknown {
  const value = get(customKey(item.id));
  return isValidValue(item, value) ? value : null;
}

/** Declarations for the overrides slot; empty when nothing is customized. */
export function overridesCss(get: Lookup): string {
  const decls: string[] = [];
  const rules: string[] = [];
  for (const item of CUSTOM_ITEMS) {
    const value = storedValue(item, get);
    if (value === null) continue;
    if (item.kind === "color") {
      const pair = value as ColorPair;
      for (const token of item.tokens) decls.push(`  ${token}: light-dark(${pair.light}, ${pair.dark});`);
      if (item.readableToken) decls.push(`  ${item.readableToken}: light-dark(${readableOn(pair.light)}, ${readableOn(pair.dark)});`);
    } else {
      const option = item.options.find((o) => o.value === value);
      if (option) decls.push(`  ${item.variable}: ${option.css};`);
      if (item.id === "font-size") rules.push(FONT_SIZE_RULE);
      if (item.id === "content-width") rules.push(CONTENT_WIDTH_RULE);
    }
  }
  if (!decls.length) return "";
  // Higher specificity than a theme's own `:theme { … }` rules, so the user always wins.
  return [`:root.rpt-on.rpt-on[data-rpt-theme] {\n${decls.join("\n")}\n}`, ...rules].join("\n");
}

export function overrideFontUrls(get: Lookup): string[] {
  return CUSTOM_ITEMS.flatMap((item) => {
    if (item.kind !== "choice") return [];
    const option = item.options.find((o) => o.value === storedValue(item, get));
    return option?.fontUrl ? [option.fontUrl] : [];
  });
}

export function changedCount(get: Lookup, group?: CustomGroup): number {
  return CUSTOM_ITEMS.filter((item) => (!group || item.group === group) && storedValue(item, get) !== null).length;
}

/** Warns when a customized text color is hard to read on the theme background. */
export function weakContrast(pair: ColorPair, background: ColorPair, min = 3): boolean {
  return contrastRatio(pair.light, background.light) < min || contrastRatio(pair.dark, background.dark) < min;
}

const FONT_SIZE_RULE = `:root.rpt-on .roam-block-container:not(.rm-heading-level-1):not(.rm-heading-level-2):not(.rm-heading-level-3) > .rm-block-main .rm-block-text,
:root.rpt-on textarea.rm-block-input { font-size: var(--rpt-font-size); }`;

const CONTENT_WIDTH_RULE = `:root.rpt-on .roam-article,
:root.rpt-on .roam-log-container { max-width: var(--rpt-content-width) !important; margin-left: auto; margin-right: auto; }`;
