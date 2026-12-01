/**
 * Mounts the UI: the dialogs root on <body>, the top-bar buttons in Roam's top bar
 * (waiting for it if Roam has not rendered it yet), and the settings tab.
 * Every mount is tracked and unmounted on unload.
 */
import React from "react";
import ReactDOM from "react-dom";
import type { Lifecycle } from "../core/lifecycle";
import type { ExtensionAPI } from "../types";
import { ServicesProvider, type Services } from "./context";
import { Dialogs } from "./Dialogs";
import { SettingsPanel } from "./SettingsPanel";
import { TopbarButton } from "./TopbarButton";

export const ROOT_ATTRIBUTE = "data-rpt-root";
const TOPBAR_TIMEOUT_MS = 60_000;

function mount(lifecycle: Lifecycle, name: string, container: HTMLElement, element: React.ReactElement): void {
  container.setAttribute(ROOT_ATTRIBUTE, name);
  ReactDOM.render(element, container);
  lifecycle.track(`mount ${name}`, () => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });
}

export function placeTopbarContainer(topbar: Element): HTMLElement {
  const container = document.createElement("div");
  container.className = "rpt-topbar-host";
  const search = topbar.querySelector(".rm-find-or-create-wrapper");
  if (search?.parentElement === topbar) search.insertAdjacentElement("afterend", container);
  else topbar.appendChild(container);
  return container;
}

export function mountUi(services: Services, api: ExtensionAPI, lifecycle: Lifecycle): void {
  const wrap = (element: React.ReactElement) => <ServicesProvider services={services}>{element}</ServicesProvider>;

  const root = document.createElement("div");
  document.body.appendChild(root);
  mount(lifecycle, "dialogs", root, wrap(<Dialogs />));

  const mountTopbar = (topbar: Element) => mount(lifecycle, "topbar", placeTopbarContainer(topbar), wrap(<TopbarButton />));
  const topbar = document.querySelector(".rm-topbar");
  if (topbar) mountTopbar(topbar);
  else {
    const observer = new MutationObserver(() => {
      const found = document.querySelector(".rm-topbar");
      if (!found) return;
      observer.disconnect();
      window.clearTimeout(timer);
      mountTopbar(found);
    });
    const timer = window.setTimeout(() => observer.disconnect(), TOPBAR_TIMEOUT_MS);
    observer.observe(document.body, { childList: true, subtree: true });
    lifecycle.track("topbar observer", () => {
      observer.disconnect();
      window.clearTimeout(timer);
    });
  }

  api.settings.panel?.create({
    tabTitle: "Power Themes 2.0",
    settings: [{ id: "rpt-panel", name: "", description: "", action: { type: "reactComponent", component: () => wrap(<SettingsPanel />) } }],
  });
}
