import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppearanceController, resolveScheme } from "../src/core/appearance";
import { Lifecycle, startInstance, stopInstance } from "../src/core/lifecycle";
import { SettingsStore } from "../src/core/settings-store";
import { removeAllSlots, setSlot, slotNames } from "../src/core/style-slots";
import type { Appearance } from "../src/settings/schema";
import { fakeRoam, installMatchMedia, resetDom } from "./helpers";

beforeEach(() => {
  resetDom();
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
});
afterEach(() => {
  stopInstance();
  vi.restoreAllMocks();
});

describe("Lifecycle", () => {
  it("disposes in reverse order", () => {
    const order: string[] = [];
    const lifecycle = new Lifecycle();
    lifecycle.track("a", () => order.push("a"));
    lifecycle.track("b", () => order.push("b"));
    lifecycle.dispose();
    expect(order).toEqual(["b", "a"]);
  });

  it("keeps disposing when one disposer throws (the v2 unload bug)", () => {
    const ran: string[] = [];
    const lifecycle = new Lifecycle();
    lifecycle.track("first", () => ran.push("first"));
    lifecycle.track("broken", () => document.body.classList.remove(""));
    lifecycle.track("last", () => ran.push("last"));
    const errors = lifecycle.dispose();
    expect(ran).toEqual(["last", "first"]);
    expect(errors).toHaveLength(1);
  });

  it("disposes immediately what is tracked after dispose", () => {
    const lifecycle = new Lifecycle();
    lifecycle.dispose();
    const fn = vi.fn();
    lifecycle.track("late", fn);
    expect(fn).toHaveBeenCalledOnce();
  });

  it("startInstance disposes the previous instance", () => {
    const first = startInstance();
    const fn = vi.fn();
    first.track("ui", fn);
    startInstance();
    expect(fn).toHaveBeenCalledOnce();
    expect(first.isDisposed).toBe(true);
  });
});

describe("style slots", () => {
  it("creates, updates and removes one element per slot", () => {
    setSlot("theme", "a{}");
    setSlot("theme", "b{}");
    expect(document.querySelectorAll("#rpt-theme")).toHaveLength(1);
    expect(document.getElementById("rpt-theme")?.textContent).toBe("b{}");
    setSlot("theme", "");
    expect(document.getElementById("rpt-theme")).toBeNull();
  });

  it("removeAllSlots removes only extension slots", () => {
    const foreign = document.createElement("style");
    document.head.appendChild(foreign);
    setSlot("a", "x{}");
    setSlot("b", "y{}");
    expect(slotNames().sort()).toEqual(["a", "b"]);
    removeAllSlots();
    expect(document.querySelectorAll("style")).toHaveLength(1);
  });
});

describe("SettingsStore", () => {
  it("reads defaults without writing anything", () => {
    const roam = fakeRoam();
    const store = new SettingsStore(roam.api);
    expect(store.get("appearance")).toBe("auto");
    expect(store.get("topbarButton")).toBe(true);
    expect(store.get("language")).toBe("en");
    expect(roam.stored.size).toBe(0);
  });

  it("falls back to the default for an invalid stored value", () => {
    const store = new SettingsStore(fakeRoam({ "rpt3-appearance": "sepia" }).api);
    expect(store.get("appearance")).toBe("auto");
  });

  it("returns a written value before Roam has stored it, then Roam's value", async () => {
    const roam = fakeRoam();
    const store = new SettingsStore(roam.api);
    store.set("appearance", "dark");
    expect(roam.stored.has("rpt3-appearance")).toBe(false);
    expect(store.get("appearance")).toBe("dark");
    await Promise.resolve();
    expect(roam.stored.get("rpt3-appearance")).toBe("dark");
    expect(store.get("appearance")).toBe("dark");
  });

  it("notifies subscribers and survives a throwing listener", () => {
    const store = new SettingsStore(fakeRoam().api);
    const seen: string[] = [];
    store.subscribe(() => {
      throw new Error("boom");
    });
    const off = store.subscribe((key) => seen.push(key));
    store.set("theme", "dracula");
    off();
    store.set("theme", "nord");
    expect(seen).toEqual(["rpt3-theme"]);
  });
});

describe("appearance", () => {
  it("resolves auto from the system preference", () => {
    expect(resolveScheme("auto", true)).toBe("dark");
    expect(resolveScheme("auto", false)).toBe("light");
    expect(resolveScheme("light", true)).toBe("light");
  });

  it("sets classes while active, follows the system in auto, and cleans up", () => {
    const media = installMatchMedia(false);
    let mode: Appearance = "auto";
    const controller = new AppearanceController(() => mode);
    controller.start();
    controller.setActive(true);
    const root = document.documentElement.classList;
    expect(root.contains("rpt-light")).toBe(true);
    media.setDark(true);
    expect(root.contains("rpt-dark")).toBe(true);
    expect(root.contains("bp3-dark")).toBe(true);
    mode = "light";
    controller.render();
    expect(root.contains("bp3-dark")).toBe(false);
    controller.stop();
    expect(document.documentElement.className).toBe("");
    expect(media.listenerCount()).toBe(0);
  });

  it("never removes a bp3-dark it did not add", () => {
    installMatchMedia(false);
    document.documentElement.classList.add("bp3-dark");
    const controller = new AppearanceController(() => "dark");
    controller.start();
    controller.setActive(true);
    controller.stop();
    expect(document.documentElement.classList.contains("bp3-dark")).toBe(true);
  });

  it("sets nothing while inactive", () => {
    installMatchMedia(true);
    const controller = new AppearanceController(() => "dark");
    controller.start();
    controller.setActive(false);
    expect(document.documentElement.className).toBe("");
  });
});

describe("language", () => {
  it("defaults to English and follows the browser only when set to auto", async () => {
    const { resolveLanguage } = await import("../src/core/i18n");
    expect(resolveLanguage("en", "zh-CN")).toBe("en");
    expect(resolveLanguage("zh", "en-US")).toBe("zh");
    expect(resolveLanguage("auto", "zh-CN")).toBe("zh");
    expect(resolveLanguage("auto", "en-US")).toBe("en");
  });
});
