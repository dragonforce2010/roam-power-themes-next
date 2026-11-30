/**
 * The Blueprint 3 components the UI uses. Roam provides them at runtime as
 * `window.Blueprint.Core` (a webpack external); only props the UI passes are declared.
 * Tests replace the module with test/stubs/blueprint.tsx.
 */
declare module "@blueprintjs/core" {
  import type { ChangeEvent, ComponentType, CSSProperties, KeyboardEvent, MouseEvent, ReactElement, ReactNode } from "react";

  type Intent = "none" | "primary" | "success" | "warning" | "danger";

  export interface ButtonProps {
    text?: ReactNode;
    icon?: string | ReactElement;
    rightIcon?: string | ReactElement;
    minimal?: boolean;
    small?: boolean;
    large?: boolean;
    active?: boolean;
    disabled?: boolean;
    fill?: boolean;
    intent?: Intent;
    className?: string;
    title?: string;
    style?: CSSProperties;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    children?: ReactNode;
    "aria-label"?: string;
    "aria-pressed"?: boolean;
  }
  export const Button: ComponentType<ButtonProps>;
  export const ButtonGroup: ComponentType<{ minimal?: boolean; className?: string; fill?: boolean; children?: ReactNode }>;

  export interface DialogProps {
    isOpen: boolean;
    onClose?: () => void;
    title?: ReactNode;
    icon?: string;
    className?: string;
    style?: CSSProperties;
    canOutsideClickClose?: boolean;
    backdropClassName?: string;
    enforceFocus?: boolean;
    autoFocus?: boolean;
    children?: ReactNode;
  }
  export const Dialog: ComponentType<DialogProps>;

  export const Menu: ComponentType<{ className?: string; children?: ReactNode }>;
  export interface MenuItemProps {
    text: ReactNode;
    icon?: string;
    label?: ReactNode;
    active?: boolean;
    disabled?: boolean;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    shouldDismissPopover?: boolean;
  }
  export const MenuItem: ComponentType<MenuItemProps>;
  export const MenuDivider: ComponentType<{ title?: ReactNode }>;

  export interface PopoverProps {
    content: ReactElement;
    position?: string;
    minimal?: boolean;
    className?: string;
    children?: ReactNode;
  }
  export const Popover: ComponentType<PopoverProps>;
  export const Tooltip: ComponentType<{ content: ReactNode; position?: string; children?: ReactNode }>;

  export interface InputGroupProps {
    value?: string;
    placeholder?: string;
    leftIcon?: string;
    small?: boolean;
    round?: boolean;
    className?: string;
    autoFocus?: boolean;
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  }
  export const InputGroup: ComponentType<InputGroupProps>;
  export const TextArea: ComponentType<{ value?: string; fill?: boolean; rows?: number; placeholder?: string; className?: string; readOnly?: boolean; onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void }>;
  export const HTMLSelect: ComponentType<{ value?: string; minimal?: boolean; fill?: boolean; options: { value: string; label: string }[]; onChange?: (event: ChangeEvent<HTMLSelectElement>) => void }>;
  export const Switch: ComponentType<{ checked?: boolean; label?: ReactNode; inline?: boolean; onChange?: (event: ChangeEvent<HTMLInputElement>) => void }>;
  export const Tag: ComponentType<{ minimal?: boolean; round?: boolean; intent?: Intent; interactive?: boolean; className?: string; onClick?: () => void; children?: ReactNode }>;
  export const Callout: ComponentType<{ intent?: Intent; icon?: string; title?: ReactNode; className?: string; children?: ReactNode }>;
  export const Collapse: ComponentType<{ isOpen: boolean; children?: ReactNode }>;
  export const Icon: ComponentType<{ icon: string; iconSize?: number; className?: string; color?: string }>;
  export const NonIdealState: ComponentType<{ icon?: string; title?: ReactNode; description?: ReactNode }>;

  export const Position: { BOTTOM: string; BOTTOM_LEFT: string; BOTTOM_RIGHT: string; TOP: string };
  export const Classes: { DIALOG_BODY: string; DIALOG_FOOTER: string; DIALOG_FOOTER_ACTIONS: string; POPOVER_DISMISS: string; DARK: string };
}
