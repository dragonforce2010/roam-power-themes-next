import { Button, Callout, Classes, Collapse, Dialog, HTMLSelect, InputGroup, Switch } from "@blueprintjs/core";
import React, { useState } from "react";
import {
  CUSTOM_ITEMS,
  changedCount,
  isColorPair,
  weakContrast,
  type ChoiceItem,
  type ColorItem,
  type ColorPair,
  type CustomGroup,
} from "../settings/customize";
import { customKey, moduleKey } from "../settings/schema";
import { isHex } from "../themes/contrast";
import { CoexistenceBanner } from "./CoexistenceBanner";
import { useLive, useStrings } from "./context";
import { HIGHLIGHT_SWATCHES, TEXT_SWATCHES } from "./swatches";

const GROUPS: CustomGroup[] = ["colors", "typography", "layout"];

const Swatch = ({ pair, active, title, onClick }: { pair: ColorPair; active: boolean; title: string; onClick: () => void }) => (
  <button type="button" className={`rpt-swatch${active ? " rpt-swatch--active" : ""}`} title={title} aria-label={title} aria-pressed={active} onClick={onClick}>
    <span style={{ background: pair.light }} />
    <span style={{ background: pair.dark }} />
  </button>
);

const ColorRow = ({ item }: { item: ColorItem }) => {
  const { store, engine } = useLive();
  const { t, zh } = useStrings();
  const key = customKey(item.id);
  const value = store.raw(key);
  const pair = isColorPair(value) ? value : null;
  const [draft, setDraft] = useState(pair ? `${pair.light} / ${pair.dark}` : "");
  const swatches = item.id === "highlight" ? HIGHLIGHT_SWATCHES : TEXT_SWATCHES;
  const theme = engine.currentTheme;
  const background = { light: theme.light.bg, dark: theme.dark.bg };
  const set = (next: ColorPair | null) => {
    store.setRaw(key, next);
    setDraft(next ? `${next.light} / ${next.dark}` : "");
  };
  const commitDraft = () => {
    const [light, dark = light] = draft.split(/[\s/,]+/).filter(Boolean);
    if (light && isHex(light) && isHex(dark)) set({ light, dark });
  };
  const weak = pair !== null && item.id !== "highlight" && weakContrast(pair, background, item.id === "link" ? 4.5 : 3);
  return (
    <div className="rpt-row" data-custom={item.id}>
      <div className="rpt-row-label">{zh ? item.labelZh : item.label}</div>
      <div className="rpt-row-control">
        <div className="rpt-swatches">
          <Button small minimal={pair !== null} active={pair === null} text={t.themeDefault} onClick={() => set(null)} />
          {swatches.map((swatch) => (
            <Swatch key={swatch.name} title={swatch.name} pair={swatch.pair} active={pair?.light === swatch.pair.light && pair.dark === swatch.pair.dark} onClick={() => set(swatch.pair)} />
          ))}
        </div>
        <InputGroup small placeholder={t.customHex} value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => event.key === "Enter" && commitDraft()} />
        {weak && <div className="rpt-warning">⚠ {t.weakContrast}</div>}
      </div>
    </div>
  );
};

const ChoiceRow = ({ item }: { item: ChoiceItem }) => {
  const { store } = useLive();
  const { t, zh } = useStrings();
  const key = customKey(item.id);
  const value = store.raw(key);
  const current = item.options.some((option) => option.value === value) ? String(value) : "";
  return (
    <div className="rpt-row" data-custom={item.id}>
      <div className="rpt-row-label">{zh ? item.labelZh : item.label}</div>
      <div className="rpt-row-control">
        <HTMLSelect
          value={current}
          options={[{ value: "", label: t.themeDefault }, ...item.options.map((option) => ({ value: option.value, label: zh ? option.labelZh : option.label }))]}
          onChange={(event) => store.setRaw(key, event.target.value || null)}
        />
      </div>
    </div>
  );
};

const Group = ({ group }: { group: CustomGroup }) => {
  const { store } = useLive();
  const { t } = useStrings();
  const [open, setOpen] = useState(group === "colors");
  const get = (key: string) => store.raw(key);
  const count = changedCount(get, group);
  const items = CUSTOM_ITEMS.filter((item) => item.group === group);
  return (
    <section className="rpt-group" data-group={group}>
      <header className="rpt-group-header">
        <Button minimal icon={open ? "chevron-down" : "chevron-right"} text={t[group]} onClick={() => setOpen(!open)} />
        {count > 0 && <span className="rpt-count">{count} {t.changed}</span>}
        {count > 0 && <Button small minimal icon="reset" text={t.reset} onClick={() => items.forEach((item) => store.setRaw(customKey(item.id), null))} />}
      </header>
      <Collapse isOpen={open}>
        {items.map((item) => (item.kind === "color" ? <ColorRow key={item.id} item={item} /> : <ChoiceRow key={item.id} item={item} />))}
      </Collapse>
    </section>
  );
};

const ModulesGroup = () => {
  const { store, modules } = useLive();
  const { t, zh } = useStrings();
  const [open, setOpen] = useState(false);
  const count = modules.filter((module) => store.raw(moduleKey(module.id)) === true).length;
  return (
    <section className="rpt-group" data-group="modules">
      <header className="rpt-group-header">
        <Button minimal icon={open ? "chevron-down" : "chevron-right"} text={t.modules} onClick={() => setOpen(!open)} />
        {count > 0 && <span className="rpt-count">{count} {t.changed}</span>}
      </header>
      <Collapse isOpen={open}>
        <p className="rpt-muted">{t.modulesHint}</p>
        {modules.map((module) => (
          <div key={module.id} data-module={module.id}>
            <Switch
              checked={store.raw(moduleKey(module.id)) === true}
              label={zh ? `${module.labelZh} — ${module.descriptionZh}` : `${module.label} — ${module.description}`}
              onChange={(event) => store.setRaw(moduleKey(module.id), event.target.checked ? true : null)}
            />
          </div>
        ))}
      </Collapse>
    </section>
  );
};

export const CustomizeBody = ({ banner = true }: { banner?: boolean }) => (
  <div className="rpt-customize">
    {banner && <CoexistenceBanner />}
    {GROUPS.map((group) => (
      <Group key={group} group={group} />
    ))}
    <ModulesGroup />
  </div>
);

export const CustomizeDialog = () => {
  const { ui } = useLive();
  const { t } = useStrings();
  const isOpen = ui.open === "customize";
  return (
    <Dialog isOpen={isOpen} onClose={() => ui.hide()} title={t.customize.replace("…", "")} icon="settings" className="rpt-ui rpt-dialog" backdropClassName="rpt-backdrop">
      <div className={Classes.DIALOG_BODY}>{isOpen && <CustomizeBody />}</div>
    </Dialog>
  );
};

export const HintCallout = ({ text }: { text: string }) => <Callout className="rpt-hint" icon="info-sign">{text}</Callout>;
