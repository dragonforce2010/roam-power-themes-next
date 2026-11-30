/** Plain-HTML stand-ins for the Blueprint components Roam provides at runtime. */
import React from "react";

type Props = Record<string, unknown> & { children?: React.ReactNode };
const text = (value: unknown) => (typeof value === "string" || typeof value === "number" ? String(value) : null);

export const Button = ({ text: label, children, onClick, title, active, className, ...rest }: Props) =>
  React.createElement(
    "button",
    { onClick: onClick as () => void, title: title as string, className: className as string, "data-active": active ? "true" : undefined, "aria-label": rest["aria-label"] as string, "aria-pressed": rest["aria-pressed"] as boolean },
    text(label),
    children,
  );
export const ButtonGroup = ({ children, className }: Props) => React.createElement("div", { className: `bp3-button-group ${(className as string) ?? ""}` }, children);
export const Dialog = ({ isOpen, title, children, onClose, className }: Props) =>
  isOpen ? React.createElement("div", { role: "dialog", className: className as string, "data-title": text(title) }, React.createElement("button", { className: "stub-close", onClick: onClose as () => void }), children) : null;
export const Menu = ({ children }: Props) => React.createElement("ul", { role: "menu" }, children);
export const MenuItem = ({ text: label, onClick, active }: Props) =>
  React.createElement("li", { role: "menuitem", onClick: onClick as () => void, "data-active": active ? "true" : undefined }, text(label) ?? (label as React.ReactNode));
export const MenuDivider = ({ title }: Props) => React.createElement("li", { role: "separator" }, text(title));
export const Popover = ({ content, children }: Props) => React.createElement("div", { className: "stub-popover" }, children, content as React.ReactNode);
export const Tooltip = ({ children }: Props) => React.createElement(React.Fragment, null, children);
export const InputGroup = ({ value, placeholder, onChange, onKeyDown }: Props) =>
  React.createElement("input", { value: value as string, placeholder: placeholder as string, onChange: onChange as () => void, onKeyDown: onKeyDown as () => void });
export const TextArea = ({ value, onChange, readOnly }: Props) => React.createElement("textarea", { value: value as string, onChange: onChange as () => void, readOnly: readOnly as boolean });
export const HTMLSelect = ({ value, options, onChange }: Props) =>
  React.createElement("select", { value: value as string, onChange: onChange as () => void }, (options as { value: string; label: string }[]).map((o) => React.createElement("option", { key: o.value, value: o.value }, o.label)));
export const Switch = ({ checked, label, onChange }: Props) =>
  React.createElement("label", null, React.createElement("input", { type: "checkbox", checked: checked as boolean, onChange: onChange as () => void }), text(label));
export const Tag = ({ children, onClick }: Props) => React.createElement("span", { onClick: onClick as () => void }, children);
export const Callout = ({ title, children, className }: Props) => React.createElement("div", { role: "note", className: className as string }, text(title), children);
export const Collapse = ({ isOpen, children }: Props) => (isOpen ? React.createElement("div", null, children) : null);
export const Icon = () => null;
export const NonIdealState = ({ title }: Props) => React.createElement("div", null, text(title));
export const Position = { BOTTOM: "bottom", BOTTOM_LEFT: "bottom-left", BOTTOM_RIGHT: "bottom-right", TOP: "top" };
export const Classes = { DIALOG_BODY: "bp3-dialog-body", DIALOG_FOOTER: "bp3-dialog-footer", DIALOG_FOOTER_ACTIONS: "bp3-dialog-footer-actions", POPOVER_DISMISS: "bp3-popover-dismiss", DARK: "bp3-dark" };
