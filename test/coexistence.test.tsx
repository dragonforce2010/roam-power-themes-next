import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { roamStudioInDom } from "../src/core/coexistence";
import extension from "../src/index";
import { fakeRoam, installMatchMedia, resetDom, type FakeRoam } from "./helpers";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const RS = "rcvd+RoamStudio";
let roam: FakeRoam;
let depot: { running: boolean; installed: boolean; disable: ReturnType<typeof vi.fn>; enable: ReturnType<typeof vi.fn> };

function installDepot(running: boolean) {
  depot = {
    running,
    installed: true,
    disable: vi.fn(async () => {
      depot.running = false;
      document.documentElement.classList.remove("rs-auto");
    }),
    enable: vi.fn(async () => {
      depot.running = true;
      document.documentElement.classList.add("rs-auto");
    }),
  };
  window.roamAlphaAPI = {
    depot: {
      getInstalledExtensions: async (): Promise<Record<string, RoamExtensionInfo>> =>
        depot.installed ? { [RS]: { id: RS, name: "Roam Studio", type: "marketplace", enabled: depot.running, running: depot.running } } : {},
      extension: { disable: depot.disable, enable: depot.enable },
    },
  };
  if (running) document.documentElement.classList.add("rs-auto");
}

const flush = () => act(async () => void (await new Promise((resolve) => setTimeout(resolve, 0))));
const on = () => document.documentElement.classList.contains("rpt-on");

async function load(initial: Record<string, unknown> = {}) {
  document.body.innerHTML = '<div class="rm-topbar"><div class="rm-find-or-create-wrapper"></div></div>';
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

describe("coexistence", () => {
  it("applies the theme when Roam Studio is not running", async () => {
    installDepot(false);
    await load();
    expect(on()).toBe(true);
  });

  it("yields while Roam Studio runs: no theme, no appearance classes, UI kept", async () => {
    installDepot(true);
    await load({ "rpt3-appearance": "dark" });
    expect(on()).toBe(false);
    expect(document.documentElement.classList.contains("rpt-dark")).toBe(false);
    expect(document.documentElement.classList.contains("bp3-dark")).toBe(false);
    expect(document.getElementById("rpt-theme")).toBeNull();
    expect(document.querySelector(".rpt-topbar")).not.toBeNull();
  });

  it("switches to Power Themes only after the user's click, through the depot API", async () => {
    installDepot(true);
    await load();
    act(() => roam.commands.get("Power Themes: Open theme gallery")?.());
    expect(document.querySelector(".rpt-banner")?.textContent).toContain("Roam Studio is active");
    expect(depot.disable).not.toHaveBeenCalled();
    const use = [...document.querySelectorAll(".rpt-banner button")].find((b) => b.textContent?.startsWith("Use Power Themes")) as HTMLElement;
    act(() => use.click());
    await flush();
    expect(depot.disable).toHaveBeenCalledWith({ id: RS });
    expect(on()).toBe(true);
    expect(roam.stored.get("rpt3-coexistence")).toBe("power-themes");
  });

  it("offers to turn Roam Studio back on, and yields again when it runs", async () => {
    installDepot(false);
    await load({ "rpt3-coexistence": "power-themes" });
    act(() => roam.commands.get("Power Themes: Open theme gallery")?.());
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
    act(() => document.documentElement.classList.remove("rs-auto"));
    await flush();
    expect(on()).toBe(true);
    depot.running = true;
    act(() => document.documentElement.classList.add("rs-auto"));
    await flush();
    expect(on()).toBe(false);
  });

  it("keeping Roam Studio quiets the prompt", async () => {
    installDepot(true);
    await load();
    act(() => roam.commands.get("Power Themes: Open theme gallery")?.());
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
