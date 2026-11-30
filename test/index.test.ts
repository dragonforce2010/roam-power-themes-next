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
    const roam = fakeRoam({ "rpt3-appearance": "dark" });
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
    roam.commands.get("Power Themes: Cycle appearance (Auto / Light / Dark)")?.();
    expect(document.documentElement.classList.contains("rpt-light")).toBe(true);
    roam.commands.get("Power Themes: Cycle appearance (Auto / Light / Dark)")?.();
    expect(document.documentElement.classList.contains("rpt-dark")).toBe(true);
    await Promise.resolve();
    expect(roam.stored.get("rpt3-appearance")).toBe("dark");
  });

  it("tolerates unload without load", () => {
    extension.onunload();
    expect(() => extension.onunload()).not.toThrow();
  });
});
