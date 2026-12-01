import { afterEach, beforeEach, describe, expect, it } from "vitest";
import extension from "../src/index";
import { fakeRoam, installMatchMedia, resetDom } from "./helpers";

beforeEach(() => {
  resetDom();
  installMatchMedia(false);
});
afterEach(() => extension.onunload());

describe("extension lifecycle", () => {
  it("registers each command once, even when loaded twice", () => {
    const roam = fakeRoam();
    extension.onload(roam.args);
    const count = roam.commands.size;
    extension.onload(roam.args);
    expect(roam.commands.size).toBe(count);
    expect(count).toBeGreaterThan(0);
  });

  it("leaves no classes, slots or commands after unload", () => {
    const roam = fakeRoam({ "rpt-appearance": "dark" });
    extension.onload(roam.args);
    expect(document.documentElement.classList.contains("rpt-dark")).toBe(true);
    extension.onunload();
    expect(document.documentElement.className).toBe("");
    expect(document.querySelectorAll("style[data-rpt]")).toHaveLength(0);
    expect(roam.commands.size).toBe(0);
  });

  it("does not write any setting on load", () => {
    const roam = fakeRoam();
    extension.onload(roam.args);
    expect(roam.stored.size).toBe(0);
  });

  it("cycles appearance from the command palette", async () => {
    const roam = fakeRoam();
    extension.onload(roam.args);
    roam.commands.get("Power Themes 2.0: Cycle appearance (Auto / Light / Dark)")?.();
    expect(document.documentElement.classList.contains("rpt-light")).toBe(true);
    roam.commands.get("Power Themes 2.0: Cycle appearance (Auto / Light / Dark)")?.();
    expect(document.documentElement.classList.contains("rpt-dark")).toBe(true);
    await Promise.resolve();
    expect(roam.stored.get("rpt-appearance")).toBe("dark");
  });

  it("tolerates unload without load", () => {
    extension.onunload();
    expect(() => extension.onunload()).not.toThrow();
  });
});

describe("theme engine through the extension", () => {
  it("applies the default theme without writing settings", () => {
    const roam = fakeRoam();
    extension.onload(roam.args);
    const root = document.documentElement;
    expect(root.classList.contains("rpt-on")).toBe(true);
    expect(root.dataset.rptTheme).toBe("kortex");
    expect(document.getElementById("rpt-base")?.textContent).toContain(":root.rpt-on");
    expect(document.getElementById("rpt-theme")?.textContent).toContain("--rpt-bg: light-dark(");
    expect(document.getElementById("rpt-overrides")).toBeNull();
    expect(roam.stored.size).toBe(0);
  });

  it("switches theme from the palette and records it as recent", async () => {
    const roam = fakeRoam();
    extension.onload(roam.args);
    roam.commands.get("Power Themes 2.0: Next theme")?.();
    expect(document.documentElement.dataset.rptTheme).not.toBe("kortex");
    await Promise.resolve();
    expect(roam.stored.get("rpt-recent")).toEqual([roam.stored.get("rpt-theme")]);
  });

  it("loads theme fonts only for themes that need them", () => {
    extension.onload(fakeRoam({ "rpt-theme": "leyendecker" }).args);
    expect(document.getElementById("rpt-fonts")?.textContent).toContain("Playfair");
    extension.onload(fakeRoam({ "rpt-theme": "kortex" }).args);
    expect(document.getElementById("rpt-fonts")).toBeNull();
  });

  it("applies a stored customization and drops an invalid one", () => {
    extension.onload(fakeRoam({ "rpt-custom-accent": { light: "#ff0000", dark: "#00ff00" }, "rpt-custom-font-size": "99" }).args);
    const css = document.getElementById("rpt-overrides")?.textContent ?? "";
    expect(css).toContain("--rpt-accent: light-dark(#ff0000, #00ff00)");
    expect(css).toContain(":root.rpt-on.rpt-on[data-rpt-theme]");
    expect(css).not.toContain("--rpt-font-size");
  });

  it("removes every slot, class and data attribute on unload", () => {
    extension.onload(fakeRoam({ "rpt-theme": "leyendecker", "rpt-custom-line-height": "loose" }).args);
    extension.onunload();
    expect(document.querySelectorAll("style")).toHaveLength(0);
    expect(document.documentElement.className).toBe("");
    expect(document.documentElement.dataset.rptTheme).toBeUndefined();
  });
});

describe("public api", () => {
  it("selects themes and appearance, and is removed on unload", () => {
    extension.onload(fakeRoam().args);
    const api = window.roamPowerThemes!;
    expect(api.select("dracula")).toBe(true);
    expect(api.select("nope")).toBe(false);
    expect(api.setAppearance("dark")).toBe(true);
    expect(api.current()).toMatchObject({ theme: "dracula", appearance: "dark", scheme: "dark", active: true });
    expect(document.documentElement.dataset.rptTheme).toBe("dracula");
    extension.onunload();
    expect(window.roamPowerThemes).toBeUndefined();
  });
});
