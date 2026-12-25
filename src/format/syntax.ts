/**
 * Inline formatting stored in plain Roam markup:
 *
 *   ^^text^^#[[rpt:c=red;w=7;]]
 *
 * The highlight carries the text, the tag right after it carries the style. CSS
 * (format-css.ts) hides the tag and styles the highlight through `:has(+ tag)`, so
 * Roam's rendered DOM is never touched. Without the extension the text degrades to
 * a normal highlight followed by a visible tag; nothing is lost.
 */
export const STYLE_VALUES = {
  c: ["red", "orange", "amber", "green", "teal", "cyan", "blue", "indigo", "violet", "pink", "brown", "slate"],
  b: ["yellow", "green", "blue", "pink", "purple", "gray"],
  w: ["3", "4", "5", "6", "7", "8"],
  s: ["xs", "sm", "lg", "xl", "xxl"],
  f: ["sans", "serif", "mono", "kai", "song"],
  u: ["1"],
} as const;

export type StyleKey = keyof typeof STYLE_VALUES;
export type StyleMap = Partial<Record<StyleKey, string>>;
export const STYLE_KEYS = Object.keys(STYLE_VALUES) as StyleKey[];

// The text stops at the first `^^`, so an earlier plain highlight is never part of a token.
const TOKEN = /\^\^((?:(?!\^\^)[\s\S])+?)\^\^#\[\[rpt:([a-z0-9=;]*)\]\]/g;

export function isValidStyle(key: string, value: string): key is StyleKey {
  return key in STYLE_VALUES && (STYLE_VALUES[key as StyleKey] as readonly string[]).includes(value);
}

export function encodeStyle(style: StyleMap): string {
  return STYLE_KEYS.filter((key) => style[key] && isValidStyle(key, style[key])).map((key) => `${key}=${style[key]};`).join("");
}

export function decodeStyle(encoded: string): StyleMap {
  const style: StyleMap = {};
  for (const part of encoded.split(";")) {
    const [key, value] = part.split("=");
    if (key && value && isValidStyle(key, value)) style[key] = value;
  }
  return style;
}

export interface Token {
  start: number;
  end: number;
  innerStart: number;
  innerEnd: number;
  text: string;
  style: StyleMap;
}

export function findTokens(text: string): Token[] {
  return [...text.matchAll(TOKEN)].map((match) => {
    const start = match.index ?? 0;
    return { start, end: start + match[0].length, innerStart: start + 2, innerEnd: start + 2 + match[1].length, text: match[1], style: decodeStyle(match[2]) };
  });
}

export interface Edit {
  /** Range of the original text to replace, and what to put there. */
  from: number;
  to: number;
  insert: string;
  /** The selection to restore afterwards, in the new text. */
  selectionStart: number;
  selectionEnd: number;
}

const render = (inner: string, style: StyleMap) => {
  const encoded = encodeStyle(style);
  return encoded ? `^^${inner}^^#[[rpt:${encoded}]]` : inner;
};

/** The styled token that contains (or exactly is) the selection, if any. */
export function tokenAt(text: string, start: number, end: number): Token | undefined {
  return findTokens(text).find((token) => start >= token.start && end <= token.end);
}

/**
 * Merges a style change into the selection: inside an existing token the token is
 * updated, otherwise the selection is wrapped. A value of `null` removes a key; a
 * token left without style turns back into plain text.
 */
export function applyStyle(text: string, start: number, end: number, patch: Partial<Record<StyleKey, string | null>>): Edit | null {
  const token = tokenAt(text, start, end);
  if (token) {
    const style: StyleMap = { ...token.style };
    for (const [key, value] of Object.entries(patch) as [StyleKey, string | null][]) {
      if (value === null || value === undefined) delete style[key];
      else style[key] = value;
    }
    const insert = render(token.text, style);
    const innerOffset = encodeStyle(style) ? 2 : 0;
    return { from: token.start, to: token.end, insert, selectionStart: token.start + innerOffset, selectionEnd: token.start + innerOffset + token.text.length };
  }
  if (start === end) return null;
  const selected = text.slice(start, end);
  const style: StyleMap = {};
  for (const [key, value] of Object.entries(patch) as [StyleKey, string | null][]) if (value) style[key] = value;
  if (!encodeStyle(style)) return null;
  const insert = render(selected, style);
  return { from: start, to: end, insert, selectionStart: start + 2, selectionEnd: start + 2 + selected.length };
}

export function clearStyle(text: string, start: number, end: number): Edit | null {
  const token = tokenAt(text, start, end);
  if (!token) return null;
  return { from: token.start, to: token.end, insert: token.text, selectionStart: token.start, selectionEnd: token.start + token.text.length };
}

/** Roam's own markdown: toggles `marker` around the selection. */
export function toggleMarker(text: string, start: number, end: number, marker: string): Edit | null {
  if (start === end) return null;
  const m = marker.length;
  const selected = text.slice(start, end);
  if (selected.length >= 2 * m && selected.startsWith(marker) && selected.endsWith(marker)) {
    const inner = selected.slice(m, -m);
    return { from: start, to: end, insert: inner, selectionStart: start, selectionEnd: start + inner.length };
  }
  if (text.slice(start - m, start) === marker && text.slice(end, end + m) === marker) {
    return { from: start - m, to: end + m, insert: selected, selectionStart: start - m, selectionEnd: end - m };
  }
  return { from: start, to: end, insert: `${marker}${selected}${marker}`, selectionStart: start + m, selectionEnd: end + m };
}

export function applyEdit(text: string, edit: Edit): string {
  return text.slice(0, edit.from) + edit.insert + text.slice(edit.to);
}
