/**
 * The extension's settings. Keys use the `rpt3-` prefix so they never collide with
 * the v2 keys (`currentThemeName`, `roam-power-theme-*`, `roam_default_theme`).
 * A missing or invalid stored value reads as the setting's default; nothing is
 * written on load.
 */
export const APPEARANCES = ["auto", "light", "dark"] as const;
export type Appearance = (typeof APPEARANCES)[number];

export const LANGUAGES = ["en", "zh", "auto"] as const;
export type Language = (typeof LANGUAGES)[number];

export const COEXISTENCE_CHOICES = ["ask", "roam-studio", "power-themes"] as const;
export type CoexistenceChoice = (typeof COEXISTENCE_CHOICES)[number];

export const DEFAULT_THEME_ID = "kortex";

export const KEYS = {
  theme: "rpt3-theme",
  appearance: "rpt3-appearance",
  favorites: "rpt3-favorites",
  recent: "rpt3-recent",
  language: "rpt3-language",
  coexistence: "rpt3-coexistence",
  topbarButton: "rpt3-topbar-button",
  formatToolbar: "rpt3-format-toolbar",
  customPrefix: "rpt3-custom-",
  modulePrefix: "rpt3-module-",
} as const;

type Validator<T> = (value: unknown) => value is T;

export interface Setting<T = unknown> {
  key: string;
  defaultValue: T;
  isValid: Validator<T>;
}

const isOneOf =
  <T extends string>(values: readonly T[]): Validator<T> =>
  (value): value is T =>
    typeof value === "string" && (values as readonly string[]).includes(value);
const isString: Validator<string> = (value): value is string => typeof value === "string" && value.length > 0;
const isBoolean: Validator<boolean> = (value): value is boolean => typeof value === "boolean";
const isStringList: Validator<string[]> = (value): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

export const SETTINGS = {
  theme: { key: KEYS.theme, defaultValue: DEFAULT_THEME_ID, isValid: isString } as Setting<string>,
  appearance: { key: KEYS.appearance, defaultValue: "auto", isValid: isOneOf(APPEARANCES) } as Setting<Appearance>,
  favorites: { key: KEYS.favorites, defaultValue: [], isValid: isStringList } as Setting<string[]>,
  recent: { key: KEYS.recent, defaultValue: [], isValid: isStringList } as Setting<string[]>,
  language: { key: KEYS.language, defaultValue: "en", isValid: isOneOf(LANGUAGES) } as Setting<Language>,
  coexistence: { key: KEYS.coexistence, defaultValue: "ask", isValid: isOneOf(COEXISTENCE_CHOICES) } as Setting<CoexistenceChoice>,
  topbarButton: { key: KEYS.topbarButton, defaultValue: true, isValid: isBoolean } as Setting<boolean>,
  formatToolbar: { key: KEYS.formatToolbar, defaultValue: true, isValid: isBoolean } as Setting<boolean>,
};

export type SettingName = keyof typeof SETTINGS;
export type SettingValue<N extends SettingName> = (typeof SETTINGS)[N]["defaultValue"];

/** Customization values (`rpt3-custom-<id>`) and module switches (`rpt3-module-<id>`). */
export const customKey = (id: string) => `${KEYS.customPrefix}${id}`;
export const moduleKey = (id: string) => `${KEYS.modulePrefix}${id}`;
