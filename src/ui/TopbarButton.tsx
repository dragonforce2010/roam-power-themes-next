import { Button, ButtonGroup, Menu, MenuDivider, MenuItem, Popover, Position } from "@blueprintjs/core";
import React from "react";
import { selectTheme } from "../actions";
import { NEXT_APPEARANCE } from "../core/appearance";
import { fill } from "../core/i18n";
import { APPEARANCES } from "../settings/schema";
import { findTheme } from "../themes/registry";
import { APPEARANCE_ICON } from "./AppearancePicker";
import { useLive, useStrings } from "./context";

export const TopbarButton = () => {
  const services = useLive();
  const { store, ui, engine, coexistence } = services;
  const { t, zh } = useStrings();
  if (!store.get("topbarButton")) return null;
  const appearance = store.get("appearance");
  const yielded = coexistence?.yielded() ?? false;
  const current = engine.currentTheme;
  const recent = store.get("recent").map(findTheme).filter((theme) => theme !== undefined);

  const menu = (
    <Menu className="rpt-ui">
      {yielded && <MenuItem icon="pause" text={fill(t.pausedBadge, { name: coexistence?.rivalName() ?? "" })} onClick={() => ui.show("gallery")} />}
      <MenuDivider title={t.appearance} />
      {APPEARANCES.map((mode) => (
        <MenuItem key={mode} icon={APPEARANCE_ICON[mode]} text={t[mode]} active={appearance === mode} label={mode === "auto" ? t.autoHint : undefined} onClick={() => store.set("appearance", mode)} />
      ))}
      {recent.length > 0 && <MenuDivider title={t.recent} />}
      {recent.map((theme) => (
        <MenuItem key={theme.id} text={zh ? theme.nameZh : theme.name} active={theme.id === current.id} onClick={() => selectTheme(store, theme.id)} />
      ))}
      <MenuDivider />
      <MenuItem icon="tint" text={t.browseThemes} onClick={() => ui.show("gallery")} />
      <MenuItem icon="settings" text={t.customize} onClick={() => ui.show("customize")} />
      <MenuItem icon="exchange" text={t.importExport} onClick={() => ui.show("transfer")} />
    </Menu>
  );

  return (
    <ButtonGroup className="rpt-topbar">
      <Button
        minimal
        small
        icon={yielded ? "pause" : APPEARANCE_ICON[appearance]}
        title={`${t.appName}: ${t[appearance]} — ${t.cycleAppearance}`}
        aria-label={t.cycleAppearance}
        onClick={() => (yielded ? ui.show("gallery") : store.set("appearance", NEXT_APPEARANCE[appearance]))}
      />
      <Popover content={menu} position={Position.BOTTOM_RIGHT} minimal>
        <Button minimal small icon="tint" aria-label={t.browseThemes} title={zh ? current.nameZh : current.name} />
      </Popover>
    </ButtonGroup>
  );
};
