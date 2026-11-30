import { afterEach, beforeEach, describe, expect, it } from "vitest";
import extension from "../src/index";
import { legacyChoice } from "../src/settings/migrate-v2";
import { THEMES } from "../src/themes/registry";
import { fakeRoam, installMatchMedia, resetDom } from "./helpers";

const read = (values: Record<string, unknown>) => (key: string) => values[key];

describe("v2 migration", () => {
  it("maps v2 variant names, including typos, to v3 themes and appearance", () => {
    expect(legacyChoice(read({ currentThemeName: "dracula-dark" }))).toEqual({ theme: "dracula", appearance: "dark" });
    expect(legacyChoice(read({ currentThemeName: "tokwiwa-light" }))).toEqual({ theme: "tokiwa", appearance: "light" });
    expect(legacyChoice(read({ currentThemeName: "night-owl-dark" }))).toEqual({ theme: "night-owlish", appearance: "dark" });
    expect(legacyChoice(read({ currentThemeName: "rails-orange-light" }))).toEqual({ theme: "railscast", appearance: "light" });
    expect(legacyChoice(read({ roam_default_theme: "leyendarker" }))).toEqual({ theme: "leyendecker", appearance: "dark" });
    expect(legacyChoice(read({ roam_default_theme: "rails-purple" }))).toEqual({ theme: "railscast-purple" });
    expect(legacyChoice(read({ roam_default_theme: "hipster2" }))).toEqual({ theme: "hipster" });
  });

  it("prefers v2 over v1 and ignores unknown names", () => {
    expect(legacyChoice(read({ currentThemeName: "lilac-light", roam_default_theme: "dracula" }))?.theme).toBe("lilac");
    expect(legacyChoice(read({ currentThemeName: "mystery" }))).toBeNull();
    expect(legacyChoice(read({}))).toBeNull();
  });

  it("only maps to themes that exist", () => {
    const ids = new Set(THEMES.map((t) => t.id));
    for (const name of ["bear-gotham", "bear-panic", "bubblegum", "caesar", "darkage", "dracula", "float", "gambler", "hipster", "leyendecker", "lilac", "magazine", "mermaid", "night-owl", "rails-orange", "rails-purple", "tokiwa", "zenithdecker", "kortex"]) {
      expect(ids.has(legacyChoice(read({ roam_default_theme: name }))!.theme), name).toBe(true);
    }
  });
});

describe("migration through the extension", () => {
  beforeEach(() => {
    resetDom();
    installMatchMedia(false);
  });
  afterEach(() => extension.onunload());

  it("starts a v2 user on their theme and appearance without writing anything", () => {
    const roam = fakeRoam({ currentThemeName: "zenithdecker-dark" });
    extension.onload(roam.args);
    expect(document.documentElement.dataset.rptTheme).toBe("zenithdecker");
    expect(document.documentElement.classList.contains("rpt-dark")).toBe(true);
    expect([...roam.stored.keys()]).toEqual(["currentThemeName"]);
  });

  it("lets a v3 choice win over v2", () => {
    extension.onload(fakeRoam({ currentThemeName: "zenithdecker-dark", "rpt3-theme": "nord" }).args);
    expect(document.documentElement.dataset.rptTheme).toBe("nord");
  });
});

describe("modules", () => {
  beforeEach(() => {
    resetDom();
    installMatchMedia(false);
  });
  afterEach(() => extension.onunload());

  it("injects a module only while it is on", () => {
    extension.onload(fakeRoam({ "rpt3-module-focus": true }).args);
    expect(document.getElementById("rpt-module-focus")?.textContent).toContain("opacity");
    expect(document.getElementById("rpt-module-cjk")).toBeNull();
    extension.onunload();
    expect(document.getElementById("rpt-module-focus")).toBeNull();
  });
});
