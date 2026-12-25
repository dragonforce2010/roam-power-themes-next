import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Coexistence, legacyPowerThemesInDom, roamStudioInDom } from "../src/core/coexistence";
import { SettingsStore } from "../src/core/settings-store";
import extension from "../src/index";
import { fakeRoam, installMatchMedia, resetDom, type FakeRoam } from "./helpers";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const RS = "rcvd+RoamStudio";
const LEGACY = "dragonforce2010+roam-power-themes";
let roam: FakeRoam;
let depot: { running: boolean; installed: boolean; disable: ReturnType<typeof vi.fn>; enable: ReturnType<typeof vi.fn> };

/** Installs a fake depot with one rival: Roam Studio (marks <html>) or the old Power Themes (marks <body>). */
function installDepot(running: boolean, id = RS) {
  const mark = (add: boolean) =>
    id === RS ? document.documentElement.classList.toggle("rs-auto", add) : document.body.classList.toggle("dracula", add);
  depot = {
    running,
    installed: true,
    disable: vi.fn(async () => {
      depot.running = false;
      mark(false);
    }),
    enable: vi.fn(async () => {
      depot.running = true;
      mark(true);
    }),
  };
  const name = id === RS ? "Roam Studio" : "Roam Power Themes";
  window.roamAlphaAPI = {
    depot: {
      getInstalledExtensions: async (): Promise<Record<string, RoamExtensionInfo>> =>
        depot.installed ? { [id]: { id, name, type: "marketplace", enabled: depot.running, running: depot.running } } : {},
      extension: { disable: depot.disable, enable: depot.enable },
    },
  };
  if (running) mark(true);
}

const flush = () => act(async () => void (await new Promise((resolve) => setTimeout(resolve, 0))));
const on = () => document.documentElement.classList.contains("rpt-on");

async function load(initial: Record<string, unknown> = {}) {
  document.body.insertAdjacentHTML("beforeend", '<div class="rm-topbar"><div class="rm-find-or-create-wrapper"></div></div>');
  roam = fakeRoam(initial);
  act(() => extension.onload(roam.args));
  await flush();
}

beforeEach(() => {
  resetDom();
  installMatchMedia(false);
});
afterEach(() => {
  act(() => extension.onunload());
  delete window.roamAlphaAPI;
});

describe("Roam Studio detection", () => {
  it("recognises the marks Roam Studio leaves", () => {
    expect(roamStudioInDom()).toBe(false);
    document.documentElement.classList.add("rs-auto");
    expect(roamStudioInDom()).toBe(true);
    document.documentElement.className = "";
    const style = document.createElement("style");
    style.id = "roamstudio-theme";
    document.head.appendChild(style);
    expect(roamStudioInDom()).toBe(true);
  });
});

describe("old Roam Power Themes detection", () => {
  it("recognises the theme class the old extension puts on <body>", () => {
    expect(legacyPowerThemesInDom()).toBe(false);
    document.body.classList.add("night-owlish");
    expect(legacyPowerThemesInDom()).toBe(true);
  });
});

describe("old Roam Power Themes", () => {
  it("pauses for it, names it in the banner, and switches only after the click", async () => {
    installDepot(true, LEGACY);
    await load();
    expect(on()).toBe(false);
    act(() => roam.commands.get("Power Themes 2.0: Open theme gallery")?.());
    expect(document.querySelector(".rpt-banner")?.textContent).toContain("Roam Power Themes is active");
    expect(depot.disable).not.toHaveBeenCalled();
    const use = [...document.querySelectorAll(".rpt-banner button")].find((b) => b.textContent === "Use Power Themes 2.0 (pause Roam Power Themes)") as HTMLElement;
    act(() => use.click());
    await flush();
    expect(depot.disable).toHaveBeenCalledWith({ id: LEGACY });
    expect(on()).toBe(true);
  });

  it("never removes the old extension's <body> class on unload", async () => {
    installDepot(true, LEGACY);
    await load();
    act(() => extension.onunload());
    expect(document.body.classList.contains("dracula")).toBe(true);
  });
});

describe("coexistence", () => {
  it("applies the theme when Roam Studio is not running", async () => {
    installDepot(false);
    await load();
    expect(on()).toBe(true);
  });

  it("yields while Roam Studio runs: no theme, no appearance classes, UI kept", async () => {
    installDepot(true);
    await load({ "rpt-appearance": "dark" });
    expect(on()).toBe(false);
    expect(document.documentElement.classList.contains("rpt-dark")).toBe(false);
    expect(document.documentElement.classList.contains("bp3-dark")).toBe(false);
    expect(document.getElementById("rpt-theme")).toBeNull();
    expect(document.querySelector(".rpt-topbar")).not.toBeNull();
  });

  it("switches to Power Themes only after the user's click, through the depot API", async () => {
    installDepot(true);
    await load();
    act(() => roam.commands.get("Power Themes 2.0: Open theme gallery")?.());
    expect(document.querySelector(".rpt-banner")?.textContent).toContain("Roam Studio is active");
    expect(depot.disable).not.toHaveBeenCalled();
    const use = [...document.querySelectorAll(".rpt-banner button")].find((b) => b.textContent?.startsWith("Use Power Themes")) as HTMLElement;
    act(() => use.click());
    await flush();
    expect(depot.disable).toHaveBeenCalledWith({ id: RS });
    expect(on()).toBe(true);
    expect(roam.stored.get("rpt-coexistence")).toBe("power-themes");
  });

  it("offers to turn Roam Studio back on, and yields again when it runs", async () => {
    installDepot(false);
    await load({ "rpt-coexistence": "power-themes" });
    act(() => roam.commands.get("Power Themes 2.0: Open theme gallery")?.());
    const restore = [...document.querySelectorAll(".rpt-banner button")].find((b) => b.textContent?.includes("Roam Studio back on")) as HTMLElement;
    act(() => restore.click());
    await flush();
    expect(depot.enable).toHaveBeenCalledWith({ id: RS });
    expect(on()).toBe(false);
  });

  it("follows Roam Studio being switched off and on elsewhere", async () => {
    installDepot(true);
    await load();
    expect(on()).toBe(false);
    depot.running = false;
    // Within a burst of changes (here: right after loading) the next check runs at most RECHECK_MS later.
    act(() => document.documentElement.classList.remove("rs-auto"));
    await act(() => vi.waitFor(() => expect(on()).toBe(true), { timeout: 1500 }));
    depot.running = true;
    act(() => document.documentElement.classList.add("rs-auto"));
    await act(() => vi.waitFor(() => expect(on()).toBe(false), { timeout: 1500 }));
  });

  it("keeping Roam Studio quiets the prompt", async () => {
    installDepot(true);
    await load();
    act(() => roam.commands.get("Power Themes 2.0: Open theme gallery")?.());
    const keep = [...document.querySelectorAll(".rpt-banner button")].find((b) => b.textContent === "Keep Roam Studio") as HTMLElement;
    act(() => keep.click());
    expect(document.querySelector(".rpt-banner")?.textContent).toContain("Paused");
    expect(on()).toBe(false);
  });

  it("never touches Roam Studio's own marks on unload", async () => {
    installDepot(true);
    await load();
    act(() => extension.onunload());
    expect(document.documentElement.classList.contains("rs-auto")).toBe(true);
  });
});

describe("stale marks", () => {
  it("resumes when Roam Studio is switched off in Depot but leaves its class behind", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      installDepot(true);
      await load();
      expect(on()).toBe(false);
      depot.running = false; // Roam Studio stopped; its "rs-auto" class stays on <html>
      await act(async () => {
        await vi.advanceTimersByTimeAsync(5100);
      });
      expect(on()).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});

// roam-depot PR #1573
describe("depot checks", () => {
  type Installed = Record<string, RoamExtensionInfo>;
  const none: Installed = {};

  function coexistence(getInstalledExtensions: () => Promise<Installed>, actions: { disable?: () => Promise<unknown>; enable?: () => Promise<unknown> } = {}) {
    window.roamAlphaAPI = { depot: { getInstalledExtensions, extension: actions } };
    const onChange = vi.fn();
    const store = new SettingsStore(fakeRoam().api);
    return { instance: new Coexistence(store, onChange), onChange, store };
  }

  it("ignores a check that finishes after unload", async () => {
    document.documentElement.classList.add("rs-auto");
    let answer: (value: Installed) => void = () => {};
    const { instance, onChange } = coexistence(() => new Promise((resolve) => (answer = resolve)));
    instance.start();
    instance.stop();
    answer(none); // "no rival runs" would have re-activated the theme
    await flush();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not re-activate the theme when unloaded while a switch is in flight", async () => {
    document.documentElement.classList.add("rs-auto");
    let disabled: () => void = () => {};
    const { instance, onChange } = coexistence(async () => none, { disable: () => new Promise<void>((resolve) => (disabled = resolve)) });
    instance.start();
    const switching = instance.usePowerThemes();
    instance.stop();
    disabled();
    await switching;
    await flush();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("coalesces a burst of class changes into a few checks", async () => {
    vi.useFakeTimers();
    try {
      const get = vi.fn(async () => none);
      const { instance } = coexistence(get);
      instance.start();
      await vi.advanceTimersByTimeAsync(0);
      get.mockClear();
      for (let i = 0; i < 50; i++) {
        document.documentElement.classList.toggle("someone-elses-class");
        await vi.advanceTimersByTimeAsync(10);
      }
      expect(vi.getTimerCount()).toBeLessThanOrEqual(2);
      await vi.advanceTimersByTimeAsync(5000);
      expect(get.mock.calls.length).toBeLessThanOrEqual(3); // was 150
      expect(vi.getTimerCount()).toBe(0);
      instance.stop();
    } finally {
      vi.useRealTimers();
    }
  });
});
