import { Button, HTMLSelect, Switch } from "@blueprintjs/core";
import React from "react";
import { selectTheme } from "../actions";
import { LANGUAGES, moduleKey, type Language } from "../settings/schema";
import { THEMES } from "../themes/registry";
import { AppearancePicker } from "./AppearancePicker";
import { CoexistenceBanner } from "./CoexistenceBanner";
import { useLive, useStrings } from "./context";
import { CustomizeBody } from "./Customize";

const LANGUAGE_LABEL: Record<Language, string> = { en: "English", zh: "简体中文", auto: "Auto (browser) / 跟随浏览器" };

/** The extension's tab in Roam Depot settings. */
export const SettingsPanel = () => {
  const { store, engine, ui, modules } = useLive();
  const { t, zh } = useStrings();
  return (
    <div className="rpt-ui rpt-settings">
      <CoexistenceBanner />
      <p className="rpt-muted">{t.settingsIntro}</p>
      <div className="rpt-row">
        <div className="rpt-row-label">{t.theme}</div>
        <div className="rpt-row-control rpt-inline">
          <HTMLSelect
            value={engine.currentTheme.id}
            options={THEMES.map((theme) => ({ value: theme.id, label: zh ? `${theme.nameZh} · ${theme.name}` : theme.name }))}
            onChange={(event) => selectTheme(store, event.target.value)}
          />
          <Button small icon="tint" text={t.browseThemes} onClick={() => ui.show("gallery")} />
        </div>
      </div>
      <div className="rpt-row">
        <div className="rpt-row-label">{t.appearance}</div>
        <div className="rpt-row-control">
          <AppearancePicker />
        </div>
      </div>
      <div className="rpt-row">
        <div className="rpt-row-label">{t.language}</div>
        <div className="rpt-row-control rpt-inline">
          <HTMLSelect
            value={store.get("language")}
            options={LANGUAGES.map((language) => ({ value: language, label: LANGUAGE_LABEL[language] }))}
            onChange={(event) => store.set("language", event.target.value as Language)}
          />
          <Switch checked={store.get("topbarButton")} label={t.showTopbarButton} inline onChange={(event) => store.set("topbarButton", event.target.checked)} />
          <Switch checked={store.get("formatToolbar")} label={t.showFormatToolbar} inline onChange={(event) => store.set("formatToolbar", event.target.checked)} />
        </div>
      </div>
      <CustomizeBody banner={false} />
      {modules.length > 0 && (
        <section className="rpt-group" data-group="modules">
          <header className="rpt-group-header">
            <strong>{t.modules}</strong>
          </header>
          <p className="rpt-muted">{t.modulesHint}</p>
          {modules.map((module) => (
            <Switch
              key={module.id}
              checked={store.raw(moduleKey(module.id)) === true}
              label={zh ? `${module.labelZh} — ${module.descriptionZh}` : `${module.label} — ${module.description}`}
              onChange={(event) => store.setRaw(moduleKey(module.id), event.target.checked ? true : null)}
            />
          ))}
        </section>
      )}
      <Button small icon="exchange" text={t.importExport} onClick={() => ui.show("transfer")} />
    </div>
  );
};
