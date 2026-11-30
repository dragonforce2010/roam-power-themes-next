/**
 * Every stylesheet the extension injects lives in one named <style> slot
 * (`<style id="rpt-<name>" data-rpt>`). Updating a slot replaces its text; an
 * empty text removes it, so an unused feature adds no rule to the page.
 */
export const SLOT_ATTRIBUTE = "data-rpt";

export const slotId = (name: string) => `rpt-${name}`;

export function setSlot(name: string, css: string): void {
  const id = slotId(name);
  let style = document.getElementById(id);
  if (!css) {
    style?.remove();
    return;
  }
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    style.setAttribute(SLOT_ATTRIBUTE, "");
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

export function removeSlot(name: string): void {
  document.getElementById(slotId(name))?.remove();
}

export function removeAllSlots(): void {
  document.querySelectorAll(`style[${SLOT_ATTRIBUTE}]`).forEach((style) => style.remove());
}

export function slotNames(): string[] {
  return [...document.querySelectorAll(`style[${SLOT_ATTRIBUTE}]`)].map((style) => style.id.replace(/^rpt-/, ""));
}
