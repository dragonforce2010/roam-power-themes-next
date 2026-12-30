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

interface Highlight extends Omit<Token, "style"> {
  /** `null` for a plain `^^highlight^^` without a style tag. */
  style: StyleMap | null;
}

const PLAIN = /\^\^((?:(?!\^\^)[\s\S])+?)\^\^/g;

/** Styled tokens and plain highlights, in order. */
function findHighlights(text: string): Highlight[] {
  const found: Highlight[] = [];
  let last = 0;
  const addPlain = (until: number) => {
    for (const match of text.slice(last, until).matchAll(PLAIN)) {
      const start = last + (match.index ?? 0);
      found.push({ start, end: start + match[0].length, innerStart: start + 2, innerEnd: start + 2 + match[1].length, text: match[1], style: null });
    }
  };
  for (const token of findTokens(text)) {
    addPlain(token.start);
    found.push(token);
    last = token.end;
  }
  addPlain(text.length);
  return found;
}

type Patch = Partial<Record<StyleKey, string | null>>;

function patched(style: StyleMap, patch: Patch): StyleMap {
  const next: StyleMap = { ...style };
  for (const [key, value] of Object.entries(patch) as [StyleKey, string | null][]) {
    if (value === null || value === undefined) delete next[key];
    else next[key] = value;
  }
  return next;
}

/** What a plain highlight looks like once a style tag replaces Roam's own background. */
const HIGHLIGHTED: StyleMap = { b: "yellow" };

/** Rewrites the text from the first to the last part; the selection goes from the first inner text to the last. */
function rewrite(from: number, to: number, parts: { text: string; style: StyleMap }[]): Edit {
  let insert = "";
  let selectionStart = -1;
  let selectionEnd = from;
  for (const { text, style } of parts) {
    // Markers go around the words, not the spaces at the edges.
    const [, before, inner, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text)!;
    if (!inner) {
      insert += text;
      continue;
    }
    const at = from + insert.length + before.length + (encodeStyle(style) ? 2 : 0);
    if (selectionStart < 0) selectionStart = at;
    selectionEnd = at + inner.length;
    insert += before + render(inner, style) + after;
  }
  return { from, to, insert, selectionStart: Math.max(selectionStart, from), selectionEnd };
}

/**
 * Merges a style change into the selection. Highlights the selection overlaps are never
 * split or nested: each one takes the change as a whole and keeps its other styles, and the
 * plain text between them is wrapped. A value of `null` removes a key; a token left without
 * style turns back into plain text.
 */
export function applyStyle(text: string, start: number, end: number, patch: Patch): Edit | null {
  const all = findHighlights(text);
  const inside = all.find((h) => start >= h.start && end <= h.end);
  const hit = inside ? [inside] : all.filter((h) => h.start < end && h.end > start);
  if (!hit.length && (!text.slice(start, end).trim() || !encodeStyle(patched({}, patch)))) return null;
  const from = Math.min(start, hit[0]?.start ?? start);
  const to = Math.max(end, hit[hit.length - 1]?.end ?? end);
  const parts: { text: string; style: StyleMap }[] = [];
  // `^^a^^` directly before would run into our opening `^^`; its own tag keeps the two apart.
  const neighbour = all.find((h) => !h.style && h.end === from && !/\s/.test(text[from] ?? " "));
  if (neighbour) parts.push({ text: neighbour.text, style: HIGHLIGHTED });
  const own = parts.length;
  let last = from;
  for (const h of hit) {
    if (h.start > last) parts.push({ text: text.slice(last, h.start), style: patched({}, patch) });
    parts.push({ text: h.text, style: patched(h.style ?? HIGHLIGHTED, patch) });
    last = h.end;
  }
  if (to > last) parts.push({ text: text.slice(last, to), style: patched({}, patch) });
  const edit = rewrite(from, to, parts.slice(own));
  if (!neighbour) return edit;
  const before = rewrite(neighbour.start, from, parts.slice(0, own)).insert;
  const shift = neighbour.start + before.length - from;
  return { from: neighbour.start, to, insert: before + edit.insert, selectionStart: edit.selectionStart + shift, selectionEnd: edit.selectionEnd + shift };
}

/** Removes the styles of every token the selection overlaps; plain highlights stay. */
export function clearStyle(text: string, start: number, end: number): Edit | null {
  const token = tokenAt(text, start, end);
  const hit = token ? [token] : findTokens(text).filter((t) => t.start < end && t.end > start);
  if (!hit.length) return null;
  const from = hit[0].start;
  const to = hit[hit.length - 1].end;
  let insert = "";
  let last = from;
  for (const t of hit) {
    insert += text.slice(last, t.start) + t.text;
    last = t.end;
  }
  return { from, to, insert, selectionStart: from, selectionEnd: from + insert.length };
}

/**
 * Roam's highlight shares its `^^` with styled text, so it cannot be toggled like other markers:
 * styled text switches its background instead, a plain highlight is removed as a whole, and a
 * selection that overlaps or touches highlights is merged with them.
 */
function toggleHighlight(text: string, start: number, end: number): Edit | null {
  if (!text.slice(start, end).trim()) return null;
  const token = tokenAt(text, start, end);
  if (token) return applyStyle(text, start, end, { b: token.style.b ? null : HIGHLIGHTED.b });
  const near = findHighlights(text).filter((h) => h.start <= end && h.end >= start);
  if (near.some((h) => h.style)) return applyStyle(text, start, end, { b: HIGHLIGHTED.b });
  const plain = near.find((h) => start >= h.start && end <= h.end);
  if (plain) return { from: plain.start, to: plain.end, insert: plain.text, selectionStart: plain.start, selectionEnd: plain.start + plain.text.length };
  const from = Math.min(start, near[0]?.start ?? start);
  const to = Math.max(end, near[near.length - 1]?.end ?? end);
  let inner = "";
  let last = from;
  for (const h of near) {
    inner += text.slice(last, h.start) + h.text;
    last = h.end;
  }
  inner += text.slice(last, to);
  return { from, to, insert: `^^${inner}^^`, selectionStart: from + 2, selectionEnd: from + 2 + inner.length };
}

/** Roam's own markdown: toggles `marker` around the selection. */
export function toggleMarker(text: string, start: number, end: number, marker: string): Edit | null {
  if (start === end) return null;
  if (marker === "^^") return toggleHighlight(text, start, end);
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
