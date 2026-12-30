import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatCss } from "../src/format/format-css";
import { applyEdit, applyStyle, clearStyle, decodeStyle, encodeStyle, findTokens, STYLE_VALUES, toggleMarker, type Edit } from "../src/format/syntax";
import extension from "../src/index";
import { HIGHLIGHT_SWATCHES, TEXT_SWATCHES } from "../src/ui/swatches";
import { fakeRoam, installMatchMedia, resetDom } from "./helpers";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const edit = (text: string, result: Edit | null) => (result ? applyEdit(text, result) : text);

describe("style encoding", () => {
  it("encodes keys in a stable order and drops unknown values", () => {
    expect(encodeStyle({ w: "7", c: "red", b: "nope" })).toBe("c=red;w=7;");
    expect(decodeStyle("w=7;c=red;x=1;s=huge;")).toEqual({ w: "7", c: "red" });
  });

  it("finds styled tokens", () => {
    const tokens = findTokens("a ^^hi^^#[[rpt:c=red;]] b ^^plain^^");
    expect(tokens).toHaveLength(1);
    expect(tokens[0]).toMatchObject({ text: "hi", style: { c: "red" }, start: 2 });
  });

  // roam-depot PR #1573: the token pattern started at the first ^^ of the block and swallowed an earlier plain highlight.
  it("leaves an earlier plain highlight alone when clearing or changing a later style", () => {
    const text = "^^important^^ and then ^^styled^^#[[rpt:c=red;]]";
    const at = text.indexOf("styled");
    expect(findTokens(text).map((token) => token.text)).toEqual(["styled"]);
    expect(edit(text, clearStyle(text, at, at + 6))).toBe("^^important^^ and then styled");
    expect(edit(text, applyStyle(text, at, at + 6, { c: "blue" }))).toBe("^^important^^ and then ^^styled^^#[[rpt:c=blue;]]");
  });

  it("still finds multi-line tokens and tokens containing a single caret", () => {
    expect(findTokens("^^a\nx^2^^#[[rpt:w=7;]]").map((token) => token.text)).toEqual(["a\nx^2"]);
  });

  it("has a swatch for every color value", () => {
    expect(TEXT_SWATCHES.map((s) => s.name)).toEqual([...STYLE_VALUES.c]);
    expect(HIGHLIGHT_SWATCHES.map((s) => s.name)).toEqual([...STYLE_VALUES.b]);
  });
});

describe("applyStyle", () => {
  const text = "say hello world";

  it("wraps a plain selection", () => {
    const result = applyStyle(text, 4, 9, { c: "red" });
    expect(edit(text, result)).toBe("say ^^hello^^#[[rpt:c=red;]] world");
    expect(result).toMatchObject({ selectionStart: 6, selectionEnd: 11 });
  });

  it("merges into an existing token when the selection is inside it", () => {
    const styled = "say ^^hello^^#[[rpt:c=red;]] world";
    expect(edit(styled, applyStyle(styled, 6, 11, { w: "7" }))).toBe("say ^^hello^^#[[rpt:c=red;w=7;]] world");
    expect(edit(styled, applyStyle(styled, 4, 28, { c: "blue" }))).toBe("say ^^hello^^#[[rpt:c=blue;]] world");
  });

  it("unwraps a token when its last style is removed", () => {
    const styled = "say ^^hello^^#[[rpt:c=red;]] world";
    expect(edit(styled, applyStyle(styled, 6, 11, { c: null }))).toBe(text);
    expect(edit(styled, clearStyle(styled, 7, 9))).toBe(text);
  });

  it("does nothing for an empty selection outside tokens", () => {
    expect(applyStyle(text, 3, 3, { c: "red" })).toBeNull();
    expect(clearStyle(text, 0, 3)).toBeNull();
  });
});

describe("toggleMarker", () => {
  it("adds and removes Roam markdown around the selection", () => {
    const bold = toggleMarker("a word b", 2, 6, "**");
    const once = edit("a word b", bold);
    expect(once).toBe("a **word** b");
    expect(edit(once, toggleMarker(once, bold!.selectionStart, bold!.selectionEnd, "**"))).toBe("a word b");
    expect(edit(once, toggleMarker(once, 2, 10, "**"))).toBe("a word b");
  });
});

// roam-depot PR #1573, follow-up: H stripped the ^^ of a styled word but left its hidden tag behind.
describe("highlight button on styled or highlighted text", () => {
  const styled = "say ^^hello^^#[[rpt:c=red;]] world";
  const h = (text: string, start: number, end: number) => edit(text, toggleMarker(text, start, end, "^^"));

  it("turns the background of styled text on and off and never strands the tag", () => {
    const on = toggleMarker(styled, 6, 11, "^^");
    expect(edit(styled, on)).toBe("say ^^hello^^#[[rpt:c=red;b=yellow;]] world");
    expect(h(edit(styled, on), on!.selectionStart, on!.selectionEnd)).toBe(styled);
    expect(h("say ^^hello^^#[[rpt:b=blue;]] world", 6, 11)).toBe("say hello world");
    expect(h(styled, 7, 9)).toBe("say ^^hello^^#[[rpt:c=red;b=yellow;]] world");
  });

  it("still toggles a plain highlight, also from a part of it", () => {
    expect(h("say hello world", 4, 9)).toBe("say ^^hello^^ world");
    expect(h("say ^^hello^^ world", 6, 11)).toBe("say hello world");
    expect(h("say ^^hello^^ world", 4, 13)).toBe("say hello world");
    expect(h("say ^^hello you^^ world", 12, 15)).toBe("say hello you world");
  });

  it("extends over the highlights it overlaps or touches instead of nesting them", () => {
    expect(h("aa ^^bb^^ cc", 0, 12)).toBe("^^aa bb cc^^");
    expect(h("^^a^^ b ^^c^^", 5, 8)).toBe("^^a b c^^");
    expect(h("aa ^^bb^^#[[rpt:c=red;]] cc", 0, 27)).toBe("^^aa^^#[[rpt:b=yellow;]] ^^bb^^#[[rpt:c=red;b=yellow;]] ^^cc^^#[[rpt:b=yellow;]]");
  });
});

// roam-depot PR #1573, follow-up: wrapping a selection that overlaps a highlight nested the markers.
describe("styling text that overlaps a highlight", () => {
  const red = (text: string, start: number, end: number) => applyStyle(text, start, end, { c: "red" });

  it("styles a plain highlight as a whole and keeps it highlighted", () => {
    const text = "say ^^hello you^^ world";
    const expected = "say ^^hello you^^#[[rpt:c=red;b=yellow;]] world";
    for (const [start, end] of [[6, 15], [4, 17], [12, 15]]) expect(edit(text, red(text, start, end))).toBe(expected);
    expect(red(text, 12, 15)).toMatchObject({ selectionStart: 6, selectionEnd: 15 });
    expect(edit(text, applyStyle(text, 6, 15, { b: "blue" }))).toBe("say ^^hello you^^#[[rpt:b=blue;]] world");
  });

  it("styles plain and highlighted parts side by side", () => {
    const text = "aa ^^bb^^ cc ^^dd^^#[[rpt:w=7;]]";
    const result = red(text, 1, 15);
    expect(edit(text, result)).toBe("a^^a^^#[[rpt:c=red;]] ^^bb^^#[[rpt:c=red;b=yellow;]] ^^cc^^#[[rpt:c=red;]] ^^dd^^#[[rpt:c=red;w=7;]]");
    const next = edit(text, result);
    expect(next.slice(result!.selectionStart, result!.selectionStart + 1)).toBe("a");
    expect(next.slice(result!.selectionEnd - 2, result!.selectionEnd)).toBe("dd");
    // the kept selection still covers all parts for the next style, and for Clear
    expect(findTokens(edit(next, applyStyle(next, result!.selectionStart, result!.selectionEnd, { u: "1" }))).map((t) => t.style.u)).toEqual(["1", "1", "1", "1"]);
    expect(edit(next, clearStyle(next, result!.selectionStart, result!.selectionEnd))).toBe("aa bb cc dd");
  });

  it("never produces nested or unbalanced markers, wherever the selection starts and ends", () => {
    const text = "ab ^^cd ef^^ gh^^ij^^#[[rpt:c=blue;]] kl";
    const plain = "ab cd ef ghij kl";
    for (let start = 0; start < text.length; start++)
      for (let end = start + 1; end <= text.length; end++)
        for (const change of [red(text, start, end), toggleMarker(text, start, end, "^^")]) {
          if (!change) continue;
          const next = edit(text, change);
          const bare = next.replace(/#\[\[rpt:[a-z0-9=;]*\]\]/g, "").replace(/\^\^/g, "");
          expect(bare, `${start}-${end}: ${next}`).toBe(plain);
          expect(next.replace(/\^\^((?!\^\^).)+\^\^(#\[\[rpt:[a-z0-9=;]+\]\])?/g, ""), `${start}-${end}: ${next}`).not.toMatch(/\^\^|rpt:/);
        }
  });
});

describe("format css", () => {
  it("hides style tags and covers every value", () => {
    const css = formatCss();
    expect(css).toContain('.rm-page-ref--tag[data-tag^="rpt:"] { display: none !important; }');
    for (const [key, values] of Object.entries(STYLE_VALUES)) for (const value of values) expect(css).toContain(`[data-tag^="rpt:${key}=${value};"]`);
    // must outrank base.css ":root.rpt-on .rm-highlight" regardless of slot order (seen in Roam)
    expect(css).toContain(":root .rm-highlight:has(+ ");
    expect(css).not.toMatch(/(^|\n)\.rm-highlight/);
  });
});

describe("toolbar", () => {
  beforeEach(() => {
    resetDom();
    installMatchMedia(false);
  });
  afterEach(() => act(() => extension.onunload()));

  function editing(value: string, start: number, end: number, initial: Record<string, unknown> = {}) {
    act(() => extension.onload(fakeRoam(initial).args));
    const textarea = document.createElement("textarea");
    textarea.className = "rm-block-input";
    textarea.id = "block-input-test-uid";
    textarea.value = value;
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.setSelectionRange(start, end);
    act(() => void document.dispatchEvent(new Event("selectionchange")));
    return textarea;
  }
  const button = (label: string) => document.querySelector(`.rpt-fmt [aria-label="${label}"]`) as HTMLElement;

  it("appears for a selection and makes text bold", () => {
    const textarea = editing("make this bold", 5, 9);
    expect(document.querySelector('[role="toolbar"]')).not.toBeNull();
    act(() => button("Bold").click());
    expect(textarea.value).toBe("make **this** bold");
  });

  it("colors and resizes the selection through panels", () => {
    const textarea = editing("make this pop", 5, 9);
    act(() => button("Text color").click());
    act(() => button("violet").click());
    expect(textarea.value).toBe("make ^^this^^#[[rpt:c=violet;]] pop");
    act(() => button("Size").click());
    act(() => button("XL").click());
    expect(textarea.value).toBe("make ^^this^^#[[rpt:c=violet;s=xl;]] pop");
    act(() => button("Clear style").click());
    expect(textarea.value).toBe("make this pop");
  });

  it("keeps the selection when Roam collapses the caret after saving (seen in Roam)", () => {
    vi.useFakeTimers();
    try {
      const textarea = editing("make this pop", 5, 9);
      act(() => button("Text color").click());
      act(() => button("violet").click());
      const end = "make ^^this^^#[[rpt:c=violet;]]".length;
      textarea.setSelectionRange(end, end); // what Roam does ~300ms after the edit
      act(() => void document.dispatchEvent(new Event("selectionchange")));
      expect([textarea.selectionStart, textarea.selectionEnd]).toEqual([7, 11]);
      // Roam then replaces the editor element with a fresh one (same id) and collapses again
      const fresh = document.createElement("textarea");
      fresh.className = "rm-block-input";
      fresh.id = textarea.id;
      fresh.value = textarea.value;
      textarea.replaceWith(fresh);
      fresh.focus();
      fresh.setSelectionRange(end, end);
      act(() => void document.dispatchEvent(new Event("selectionchange")));
      expect([fresh.selectionStart, fresh.selectionEnd]).toEqual([7, 11]);
      act(() => void vi.advanceTimersByTime(2000));
      fresh.setSelectionRange(2, 2); // a later caret move by the user is respected
      act(() => void document.dispatchEvent(new Event("selectionchange")));
      expect(fresh.selectionStart).toBe(2);
    } finally {
      vi.useRealTimers();
    }
  });

  // roam-depot PR #1573, follow-up: End within 1.5s of formatting was undone, and the next key replaced the text.
  it.each([
    ["a key press", (textarea: HTMLElement) => textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }))],
    ["a click in the text", (textarea: HTMLElement) => textarea.dispatchEvent(new Event("pointerdown", { bubbles: true }))],
  ])("leaves the caret where the user puts it with %s right after formatting", (_, act_) => {
    vi.useFakeTimers();
    try {
      const textarea = editing("make this", 5, 9);
      act(() => button("Text color").click());
      act(() => button("violet").click());
      const end = textarea.value.length;
      act(() => void act_(textarea));
      textarea.setSelectionRange(end, end);
      act(() => void document.dispatchEvent(new Event("selectionchange")));
      act(() => void vi.advanceTimersByTime(2000));
      expect([textarea.selectionStart, textarea.selectionEnd]).toEqual([end, end]);
      expect(document.querySelector('[role="toolbar"]')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("still keeps the selection while the user only holds a modifier or clicks the toolbar", () => {
    const textarea = editing("make this pop", 5, 9);
    act(() => button("Text color").click());
    act(() => button("violet").click());
    act(() => void textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Shift", bubbles: true })));
    act(() => void button("Size").dispatchEvent(new Event("pointerdown", { bubbles: true })));
    const end = "make ^^this^^#[[rpt:c=violet;]]".length;
    textarea.setSelectionRange(end, end);
    act(() => void document.dispatchEvent(new Event("selectionchange")));
    expect([textarea.selectionStart, textarea.selectionEnd]).toEqual([7, 11]);
  });

  it("keeps an open panel when Roam re-creates the editor late, and edits the new editor (seen in Roam)", () => {
    vi.useFakeTimers();
    try {
      const textarea = editing("make this pop", 5, 9);
      act(() => button("Text color").click());
      act(() => button("red").click());
      act(() => button("Background").click()); // the user opens the next panel right away
      const end = "make ^^this^^#[[rpt:c=red;]]".length;
      // ~1s later Roam swaps in a fresh editor: for a moment nothing is focused
      const fresh = document.createElement("textarea");
      fresh.className = "rm-block-input";
      fresh.id = textarea.id;
      fresh.value = textarea.value;
      textarea.remove();
      act(() => void document.dispatchEvent(new Event("selectionchange")));
      document.body.appendChild(fresh);
      fresh.focus();
      fresh.setSelectionRange(end, end);
      act(() => void document.dispatchEvent(new Event("selectionchange")));
      expect(button("yellow")).not.toBeNull();
      act(() => button("yellow").click());
      expect(fresh.value).toBe("make ^^this^^#[[rpt:c=red;b=yellow;]] pop");
      act(() => void vi.advanceTimersByTime(2000));
      fresh.blur(); // leaving the block later still hides the toolbar
      act(() => void document.dispatchEvent(new Event("selectionchange")));
      expect(document.querySelector('[role="toolbar"]')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("stays hidden without a selection or when switched off", () => {
    editing("nothing selected", 3, 3);
    expect(document.querySelector('[role="toolbar"]')).toBeNull();
    act(() => extension.onunload());
    editing("make this bold", 5, 9, { "rpt-format-toolbar": false });
    expect(document.querySelector('[role="toolbar"]')).toBeNull();
  });

  it("injects the format rules and removes them on unload", () => {
    editing("x", 0, 0);
    expect(document.getElementById("rpt-format")?.textContent).toContain("rm-highlight");
    act(() => extension.onunload());
    expect(document.getElementById("rpt-format")).toBeNull();
  });
});

describe("unused style tag cleanup", () => {
  const LABEL = "Power Themes 2.0: Remove unused style tags";
  let pages: [string, string][];
  let deleted: string[];
  const button = (label: string) => [...document.querySelectorAll<HTMLElement>(".rpt-dialog--cleanup button")].find((b) => b.textContent === label);
  const openDialog = () => {
    const roam = fakeRoam({ "rpt-language": "en" });
    act(() => extension.onload(roam.args));
    act(() => roam.commands.get(LABEL)?.());
  };
  const click = (label: string) => act(async () => button(label)?.click());

  beforeEach(() => {
    resetDom();
    installMatchMedia(false);
    pages = [["u1", "rpt:c=red;"], ["u2", "rpt:c=red;b=yellow;"], ["x", "not-a-style-page"]];
    deleted = [];
    window.roamAlphaAPI = {
      q: (query: string) => {
        expect(query).toContain('starts-with? ?title "rpt:"');
        expect(query).toContain("(not [_ :block/refs ?p])");
        return pages;
      },
      deletePage: async ({ page }) => {
        deleted.push(page.uid);
        pages = pages.filter(([uid]) => uid !== page.uid);
      },
    };
  });
  afterEach(() => {
    act(() => extension.onunload());
    delete window.roamAlphaAPI;
  });

  // roam-depot PR #1573: the command deleted pages without asking.
  it("lists the pages first and deletes nothing until confirmed", async () => {
    openDialog();
    expect([...document.querySelectorAll(".rpt-cleanup-title")].map((e) => e.textContent)).toEqual(["rpt:c=red;", "rpt:c=red;b=yellow;"]);
    expect(deleted).toEqual([]);
    await click("Cancel");
    expect(document.querySelector(".rpt-dialog--cleanup")).toBeNull();
    expect(deleted).toEqual([]);
  });

  it("deletes the listed pages after confirmation", async () => {
    openDialog();
    await click("Delete 2 pages");
    expect(deleted).toEqual(["u1", "u2"]);
    expect(document.querySelector(".rpt-dialog--cleanup")?.textContent).toContain("Deleted 2 pages");
  });

  it("keeps a listed page that came into use, and never deletes one that was not listed", async () => {
    openDialog();
    pages = [["u2", "rpt:c=red;b=yellow;"], ["u3", "rpt:w=7;"]];
    await click("Delete 2 pages");
    expect(deleted).toEqual(["u2"]);
  });

  it("says so when there is nothing to remove", () => {
    pages = [];
    openDialog();
    expect(document.querySelector(".rpt-dialog--cleanup")?.textContent).toContain("No unused style tags");
    expect(button("Close")).toBeDefined();
  });

  it("reports a failed deletion instead of claiming success", async () => {
    window.roamAlphaAPI!.deletePage = async () => { throw new Error("offline"); };
    openDialog();
    await click("Delete 2 pages");
    const text = document.querySelector(".rpt-dialog--cleanup")?.textContent;
    expect(text).toContain("could not be deleted");
    expect(text).not.toContain("Deleted 2 pages");
  });
});
