/**
 * A floating toolbar over a block being edited: select text, then bold it, color it,
 * give it a background, change its size, weight or font. Every action edits the
 * block's markup in place (see syntax.ts), so Roam stays the source of truth and
 * undo works as usual.
 */
import React, { useEffect, useState } from "react";
import { useLive, useStrings } from "../ui/context";
import { HIGHLIGHT_SWATCHES, TEXT_SWATCHES } from "../ui/swatches";
import { caretOffset } from "./caret";
import { applyEdit, applyStyle, clearStyle, toggleMarker, tokenAt, type Edit, type StyleKey, type StyleMap } from "./syntax";

export const EDITOR_SELECTOR = "textarea.rm-block-input";

interface Target {
  textarea: HTMLTextAreaElement;
  start: number;
  end: number;
  top: number;
  left: number;
}

function currentTarget(): Target | null {
  const active = document.activeElement;
  if (!(active instanceof HTMLTextAreaElement) || !active.matches(EDITOR_SELECTOR)) return null;
  const { selectionStart: start, selectionEnd: end } = active;
  if (start === end) return null;
  const box = active.getBoundingClientRect();
  const caret = caretOffset(active, start);
  return { textarea: active, start, end, top: box.top + caret.top, left: Math.min(box.left + caret.left, window.innerWidth - 420) };
}

/** Until this time, a selection that vanishes is Roam re-creating the editor after our edit, not the user leaving. */
let settleUntil = 0;

/** Replaces text through the editor so Roam sees a normal edit (with undo). */
export function commitEdit(textarea: HTMLTextAreaElement, edit: Edit): void {
  settleUntil = Date.now() + KEEP_SELECTION_MS;
  const expected = applyEdit(textarea.value, edit);
  textarea.focus();
  textarea.setSelectionRange(edit.from, edit.to);
  let inserted: boolean;
  try {
    inserted = typeof document.execCommand === "function" && document.execCommand("insertText", false, edit.insert);
  } catch {
    inserted = false;
  }
  if (!inserted || textarea.value !== expected) {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set?.call(textarea, expected);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  }
  textarea.setSelectionRange(edit.selectionStart, edit.selectionEnd);
  keepSelection(textarea, expected, edit);
}

const KEEP_SELECTION_MS = 1500;
const USER_INPUT = ["keydown", "pointerdown"] as const;
const MODIFIERS = ["Shift", "Control", "Alt", "Meta"];
let stopKeepingSelection = () => {};

/**
 * After an edit Roam saves the block and, a few hundred milliseconds later, puts the
 * caret back where its own bookkeeping says typing ended (the end of our insert).
 * For a short while, undo exactly that collapse so the next toolbar action applies
 * to the same words. A key press or a click outside the toolbar ends this at once: from
 * then on the caret is the user's, even if it lands on the same spot (the End key).
 */
function keepSelection(textarea: HTMLTextAreaElement, expected: string, edit: Edit): void {
  const insertEnd = edit.from + edit.insert.length;
  // Roam re-creates the editor element when it saves, so find it again by id.
  const id = textarea.id;
  const restore = () => {
    const current = document.activeElement;
    if (!(current instanceof HTMLTextAreaElement) || (current !== textarea && (!id || current.id !== id)) || current.value !== expected) return;
    const { selectionStart, selectionEnd } = current;
    if (selectionStart === selectionEnd && selectionStart === insertEnd) {
      current.setSelectionRange(edit.selectionStart, edit.selectionEnd);
      document.dispatchEvent(new Event("selectionchange"));
    }
  };
  stopKeepingSelection();
  document.addEventListener("selectionchange", restore);
  const timers = [120, 400, 800, 1200].map((delay) => window.setTimeout(restore, delay));
  const takeOver = (event: Event) => {
    if (event instanceof KeyboardEvent ? MODIFIERS.includes(event.key) : event.target instanceof Element && event.target.closest(".rpt-fmt")) return;
    settleUntil = 0;
    stop();
  };
  // Capture on window: Roam's own handlers may stop the event before it bubbles.
  for (const name of USER_INPUT) window.addEventListener(name, takeOver, true);
  const stop = () => {
    for (const name of USER_INPUT) window.removeEventListener(name, takeOver, true);
    document.removeEventListener("selectionchange", restore);
    timers.forEach((timer) => window.clearTimeout(timer));
    window.clearTimeout(end);
  };
  const end = window.setTimeout(stop, KEEP_SELECTION_MS);
  stopKeepingSelection = stop;
}

type Panel = "c" | "b" | "s" | "w" | "f" | null;

const SIZE_LABELS: Record<string, string> = { xs: "XS", sm: "S", lg: "L", xl: "XL", xxl: "XXL" };
const WEIGHT_LABELS: Record<string, string> = { "3": "Light", "4": "Regular", "5": "Medium", "6": "Semibold", "7": "Bold", "8": "Heavy" };
const FONT_LABELS: Record<string, [string, string]> = { sans: ["Sans", "无衬线"], serif: ["Serif", "衬线"], mono: ["Mono", "等宽"], kai: ["Kai", "楷体"], song: ["Song", "宋体"] };

export const FormatToolbar = () => {
  const { store } = useLive();
  const { t, zh } = useStrings();
  const [target, setTarget] = useState<Target | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const enabled = store.get("formatToolbar");

  useEffect(() => {
    if (!enabled) return;
    let retry: number | undefined;
    const update = () => {
      const next = currentTarget();
      window.clearTimeout(retry);
      if (!next && Date.now() < settleUntil) {
        // Keep the toolbar and its open panel through Roam's editor swap; decide once it settled.
        retry = window.setTimeout(update, settleUntil - Date.now() + 20);
        return;
      }
      setTarget(next);
      if (!next) setPanel(null);
    };
    const events = ["selectionchange", "mouseup", "keyup"] as const;
    events.forEach((name) => document.addEventListener(name, update));
    window.addEventListener("scroll", update, true);
    return () => {
      window.clearTimeout(retry);
      stopKeepingSelection();
      events.forEach((name) => document.removeEventListener(name, update));
      window.removeEventListener("scroll", update, true);
    };
  }, [enabled]);

  if (!enabled || !target) return null;
  const { textarea } = target;
  const style: StyleMap = tokenAt(textarea.value, target.start, target.end)?.style ?? {};

  const run = (makeEdit: (text: string, start: number, end: number) => Edit | null) => {
    // Roam may have swapped in a fresh editor (same id) since the toolbar last saw one.
    const fresh = textarea.isConnected || !textarea.id ? textarea : document.getElementById(textarea.id);
    const editor = fresh instanceof HTMLTextAreaElement ? fresh : textarea;
    const [start, end] = editor === textarea ? [editor.selectionStart, editor.selectionEnd] : [target.start, target.end];
    const edit = makeEdit(editor.value, start, end);
    if (edit) commitEdit(editor, edit);
    setTarget(currentTarget());
  };
  const setStyle = (key: StyleKey, value: string | null) => run((text, start, end) => applyStyle(text, start, end, { [key]: style[key] === value ? null : value }));
  const marker = (label: string, title: string, mark: string, className = "") => (
    <button type="button" className={`rpt-fmt-btn ${className}`} title={title} aria-label={title} onClick={() => run((text, start, end) => toggleMarker(text, start, end, mark))}>
      {label}
    </button>
  );
  const opener = (name: Exclude<Panel, null>, label: React.ReactNode, title: string) => (
    <button type="button" className={`rpt-fmt-btn${panel === name ? " rpt-fmt-btn--open" : ""}${style[name] ? " rpt-fmt-btn--on" : ""}`} title={title} aria-label={title} aria-expanded={panel === name} onClick={() => setPanel(panel === name ? null : name)}>
      {label}
    </button>
  );
  const option = (key: StyleKey, value: string, content: React.ReactNode, title: string) => (
    <button type="button" key={value} className={`rpt-fmt-opt${style[key] === value ? " rpt-fmt-opt--on" : ""}`} title={title} aria-label={title} aria-pressed={style[key] === value} onClick={() => setStyle(key, value)}>
      {content}
    </button>
  );

  return (
    <div
      // `dont-unfocus-block` is Roam's own marker for UI that must not end block editing.
      className="rpt-ui rpt-fmt dont-unfocus-block"
      role="toolbar"
      aria-label={t.formatToolbar}
      style={{ top: Math.max(8, target.top - (panel ? 84 : 44)), left: Math.max(8, target.left) }}
      // Keep focus (and the selection) in Roam's editor while clicking the toolbar.
      onMouseDown={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <div className="rpt-fmt-row">
        {marker("B", t.fmtBold, "**", "rpt-fmt-b")}
        {marker("I", t.fmtItalic, "__", "rpt-fmt-i")}
        {marker("S", t.fmtStrike, "~~", "rpt-fmt-s")}
        {marker("H", t.fmtHighlight, "^^", "rpt-fmt-h")}
        {marker("</>", t.fmtCode, "`")}
        <span className="rpt-fmt-sep" />
        {opener("c", <span className="rpt-fmt-a">A</span>, t.fmtColor)}
        {opener("b", <span className="rpt-fmt-bg">A</span>, t.fmtBackground)}
        {opener("s", "Aa", t.fmtSize)}
        {opener("w", "W", t.fmtWeight)}
        {opener("f", "Ff", t.fmtFont)}
        <button type="button" className={`rpt-fmt-btn${style.u ? " rpt-fmt-btn--on" : ""}`} title={t.fmtUnderline} aria-label={t.fmtUnderline} onClick={() => setStyle("u", "1")}>
          <u>U</u>
        </button>
        <button type="button" className="rpt-fmt-btn" title={t.fmtClear} aria-label={t.fmtClear} onClick={() => run(clearStyle)}>
          ⌫
        </button>
      </div>
      {panel && (
        <div className="rpt-fmt-row rpt-fmt-panel">
          {panel === "c" && TEXT_SWATCHES.map((s) => option("c", s.name, <span className="rpt-fmt-dot" style={{ background: s.pair.light }} />, s.name))}
          {panel === "b" && HIGHLIGHT_SWATCHES.map((s) => option("b", s.name, <span className="rpt-fmt-dot rpt-fmt-dot--bg" style={{ background: s.pair.light }} />, s.name))}
          {panel === "s" && Object.entries(SIZE_LABELS).map(([value, label]) => option("s", value, label, label))}
          {panel === "w" && Object.entries(WEIGHT_LABELS).map(([value, label]) => option("w", value, <span style={{ fontWeight: Number(value) * 100 }}>{label}</span>, label))}
          {panel === "f" && Object.entries(FONT_LABELS).map(([value, [en, cn]]) => option("f", value, zh ? cn : en, en))}
        </div>
      )}
    </div>
  );
};
