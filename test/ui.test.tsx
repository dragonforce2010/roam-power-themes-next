import React, { act } from "react";
import ReactDOM from "react-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import extension from "../src/index";
import { THEMES } from "../src/themes/registry";
import { fakeRoam, installMatchMedia, resetDom, type FakeRoam } from "./helpers";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const TOPBAR = '<div class="rm-topbar"><div class="rm-find-or-create-wrapper"></div><span class="last"></span></div>';

let roam: FakeRoam;

function load(initial: Record<string, unknown> = {}, html = TOPBAR) {
  document.body.innerHTML = html;
  roam = fakeRoam(initial);
  act(() => extension.onload(roam.args));
}

const run = (label: string) => act(() => roam.commands.get(label)?.());
const click = (element: Element | null | undefined) => act(() => (element as HTMLElement).click());
const one = (selector: string) => document.querySelector(selector);
const all = (selector: string) => [...document.querySelectorAll(selector)];

function typeInto(element: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = element instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  act(() => {
    Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function choose(select: HTMLSelectElement, value: string) {
  act(() => {
    select.value = value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

beforeEach(() => {
  resetDom();
  installMatchMedia(false);
});
afterEach(() => act(() => extension.onunload()));

describe("mounting", () => {
  it("mounts the top bar buttons next to search and one dialogs root", () => {
    load();
    expect(one(".rm-find-or-create-wrapper + .rpt-topbar-host .rpt-topbar")).not.toBeNull();
    expect(all("[data-rpt-root]")).toHaveLength(2);
  });

  it("stays single after a second load and leaves nothing after unload", () => {
    load();
    act(() => extension.onload(roam.args));
    expect(all(".rpt-topbar")).toHaveLength(1);
    act(() => extension.onunload());
    expect(all("[data-rpt-root]")).toHaveLength(0);
    expect(all("style")).toHaveLength(0);
  });

  it("waits for the top bar when Roam renders it later", async () => {
    load({}, "");
    expect(one(".rpt-topbar")).toBeNull();
    await act(async () => {
      document.body.insertAdjacentHTML("afterbegin", TOPBAR);
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(one(".rpt-topbar")).not.toBeNull();
  });

  it("hides the top bar buttons when switched off", () => {
    load({ "rpt-topbar-button": false });
    expect(one(".rpt-topbar")).toBeNull();
  });

  it("registers a settings tab", () => {
    load();
    expect(roam.panels[0]?.tabTitle).toBe("Power Themes 2.0");
  });
});

describe("top bar", () => {
  it("cycles Auto -> Light -> Dark with the first button", () => {
    load();
    click(one(".rpt-topbar button"));
    expect(document.documentElement.classList.contains("rpt-light")).toBe(true);
    click(one(".rpt-topbar button"));
    expect(document.documentElement.classList.contains("rpt-dark")).toBe(true);
  });
});

describe("gallery", () => {
  const cards = () => all('[role="dialog"] .rpt-card');

  it("lists every theme and filters by search", () => {
    load();
    run("Power Themes 2.0: Open theme gallery");
    expect(cards()).toHaveLength(THEMES.length);
    typeInto(one('[role="dialog"] input') as HTMLInputElement, "dracula");
    expect(cards().map((card) => card.getAttribute("data-theme-id"))).toEqual(["dracula"]);
  });

  it("previews on hover, restores on leave, selects on click", () => {
    load();
    run("Power Themes 2.0: Open theme gallery");
    const card = one('[data-theme-id="lilac"]') as HTMLElement;
    act(() => void card.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })));
    expect(document.documentElement.dataset.rptTheme).toBe("lilac");
    act(() => void card.dispatchEvent(new MouseEvent("mouseout", { bubbles: true })));
    expect(document.documentElement.dataset.rptTheme).toBe("kortex");
    click(card);
    expect(document.documentElement.dataset.rptTheme).toBe("lilac");
    expect(one('[data-theme-id="lilac"]')?.classList.contains("rpt-card--current")).toBe(true);
  });

  it("drops the preview when the gallery closes", () => {
    load();
    run("Power Themes 2.0: Open theme gallery");
    const card = one('[data-theme-id="dracula"]') as HTMLElement;
    act(() => void card.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })));
    click(one(".stub-close"));
    expect(document.documentElement.dataset.rptTheme).toBe("kortex");
  });

  it("stars a theme into favorites", () => {
    load();
    run("Power Themes 2.0: Open theme gallery");
    click(one('[data-theme-id="dracula"] .rpt-star'));
    click(all('[role="tablist"] button').find((button) => button.textContent === "Favorites"));
    expect(cards().map((card) => card.getAttribute("data-theme-id"))).toEqual(["dracula"]);
  });
});

describe("customize", () => {
  it("applies a swatch and resets the group", () => {
    load();
    run("Power Themes 2.0: Customize");
    click(one('[data-custom="accent"] .rpt-swatch[title="green"]'));
    expect(one("#rpt-overrides")?.textContent).toContain("--rpt-accent: light-dark(#1a7f37, #6fdc8c)");
    expect(one('[data-group="colors"] .rpt-count')?.textContent).toContain("1");
    click(all('[data-group="colors"] button').find((button) => button.textContent === "Reset"));
    expect(one("#rpt-overrides")).toBeNull();
  });

  it("applies a typography choice", () => {
    load();
    run("Power Themes 2.0: Customize");
    click(one('[data-group="typography"] button'));
    choose(one('[data-custom="line-height"] select') as HTMLSelectElement, "loose");
    expect(one("#rpt-overrides")?.textContent).toContain("--rpt-line-height: 2;");
  });

  it("accepts a custom hex pair", () => {
    load();
    run("Power Themes 2.0: Customize");
    const input = one('[data-custom="link"] input') as HTMLInputElement;
    typeInto(input, "#123456 / #abcdef");
    act(() => void input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })));
    expect(one("#rpt-overrides")?.textContent).toContain("--rpt-link: light-dark(#123456, #abcdef)");
  });
});

describe("import / export", () => {
  it("exports the look and imports it back, resetting what the export omits", () => {
    load({ "rpt-theme": "dracula", "rpt-custom-radius": "round" });
    run("Power Themes 2.0: Import / export");
    const exported = JSON.parse((all('[role="dialog"] textarea')[0] as HTMLTextAreaElement).value) as { theme: string; custom: Record<string, unknown> };
    expect(exported.theme).toBe("dracula");
    expect(exported.custom.radius).toBe("round");

    typeInto(all('[role="dialog"] textarea')[1] as HTMLTextAreaElement, JSON.stringify({ ...exported, theme: "lilac", custom: {} }));
    expect(one(".rpt-import-plan")?.textContent).toContain("2 settings will change");
    click(all(".rpt-import-plan button")[0]);
    expect(document.documentElement.dataset.rptTheme).toBe("lilac");
    expect(one("#rpt-overrides")).toBeNull();
  });

  it("rejects text that is not an export", () => {
    load();
    run("Power Themes 2.0: Import / export");
    typeInto(all('[role="dialog"] textarea')[1] as HTMLTextAreaElement, '{"hello":1}');
    expect(one(".rpt-warning")?.textContent).toContain("not a Power Themes 2.0 export");
  });
});

describe("settings tab", () => {
  it("renders the theme picker and switches theme", () => {
    load();
    const host = document.createElement("div");
    document.body.appendChild(host);
    act(() => void ReactDOM.render(roam.panels[0].settings[0].action.component() as React.ReactElement, host));
    choose(host.querySelector("select") as HTMLSelectElement, "night-owlish");
    expect(document.documentElement.dataset.rptTheme).toBe("night-owlish");
    act(() => void ReactDOM.unmountComponentAtNode(host));
  });

  it("switches the UI language", () => {
    load({ "rpt-language": "zh" });
    run("Power Themes 2.0: Open theme gallery");
    expect(all('[role="tablist"] button').map((button) => button.textContent)).toContain("收藏");
  });
});

describe("ui stylesheet", () => {
  it("keeps the settings tab readable inside Roam's always-dark settings dialog (seen in Roam)", async () => {
    const css = (await import("../src/ui/ui.css")).default;
    expect(css).toMatch(/\.rm-settings \.rpt-ui[\s\S]*--rpt-ui-text: #e1e8ed/);
  });

  it("keeps format toolbar labels readable in dark mode, above Roam's `.bp3-dark button` color (seen in Roam)", async () => {
    const css = (await import("../src/ui/ui.css")).default;
    expect(css).toMatch(/\.rpt-fmt \.rpt-fmt-btn, \.rpt-fmt \.rpt-fmt-opt \{[^}]*color: var\(--rpt-ui-text\)/);
    expect(css).not.toMatch(/(^|\n)\.rpt-fmt-btn, \.rpt-fmt-opt \{/);
  });
});
