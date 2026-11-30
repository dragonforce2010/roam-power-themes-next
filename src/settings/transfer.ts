/**
 * Export and import of the whole look: theme, appearance, customizations and
 * modules. Applying an import resets every key it does not mention, so the result
 * looks exactly like the exported graph.
 */
import { CUSTOM_ITEMS, isValidValue } from "./customize";
import { APPEARANCES, DEFAULT_THEME_ID, KEYS, SETTINGS, customKey, moduleKey } from "./schema";

export const EXPORT_FORMAT = "roam-power-themes";
export const EXPORT_VERSION = 3;

export interface ExportData {
  format: typeof EXPORT_FORMAT;
  version: number;
  theme: string;
  appearance: string;
  custom: Record<string, unknown>;
  modules: string[];
}

type Lookup = (key: string) => unknown;

export function exportSettings(get: Lookup, moduleIds: readonly string[], theme: string, appearance: string): ExportData {
  const custom: Record<string, unknown> = {};
  for (const item of CUSTOM_ITEMS) {
    const value = get(customKey(item.id));
    if (isValidValue(item, value)) custom[item.id] = value;
  }
  return {
    format: EXPORT_FORMAT,
    version: EXPORT_VERSION,
    theme,
    appearance,
    custom,
    modules: moduleIds.filter((id) => get(moduleKey(id)) === true),
  };
}

export interface ImportPlan {
  writes: { key: string; value: unknown }[];
  skipped: string[];
}

export function planImport(text: string, themeIds: readonly string[], moduleIds: readonly string[]): ImportPlan | null {
  let data: Partial<ExportData>;
  try {
    data = JSON.parse(text) as Partial<ExportData>;
  } catch {
    return null;
  }
  if (!data || data.format !== EXPORT_FORMAT) return null;
  const writes: { key: string; value: unknown }[] = [];
  const skipped: string[] = [];

  // A value equal to the default is stored as "nothing", like a fresh install.
  if (typeof data.theme === "string" && themeIds.includes(data.theme)) writes.push({ key: KEYS.theme, value: data.theme === DEFAULT_THEME_ID ? null : data.theme });
  else skipped.push(`theme: ${String(data.theme)}`);
  if (typeof data.appearance === "string" && (APPEARANCES as readonly string[]).includes(data.appearance)) writes.push({ key: KEYS.appearance, value: data.appearance === SETTINGS.appearance.defaultValue ? null : data.appearance });
  else skipped.push(`appearance: ${String(data.appearance)}`);

  const custom = data.custom && typeof data.custom === "object" ? data.custom : {};
  for (const [id, value] of Object.entries(custom)) {
    const item = CUSTOM_ITEMS.find((candidate) => candidate.id === id);
    if (!item || !isValidValue(item, value)) skipped.push(`custom.${id}`);
  }
  for (const item of CUSTOM_ITEMS) {
    const value = custom[item.id];
    writes.push({ key: customKey(item.id), value: isValidValue(item, value) ? value : null });
  }

  const modules = Array.isArray(data.modules) ? data.modules.filter((id): id is string => typeof id === "string") : [];
  for (const id of modules) if (!moduleIds.includes(id)) skipped.push(`module ${id}`);
  for (const id of moduleIds) writes.push({ key: moduleKey(id), value: modules.includes(id) ? true : null });

  return { writes, skipped };
}

export function changedWrites(plan: ImportPlan, get: Lookup): ImportPlan["writes"] {
  return plan.writes.filter(({ key, value }) => JSON.stringify(get(key) ?? null) !== JSON.stringify(value ?? null));
}
