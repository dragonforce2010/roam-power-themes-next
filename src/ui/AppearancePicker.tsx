import { Button, ButtonGroup } from "@blueprintjs/core";
import React from "react";
import { APPEARANCES, type Appearance } from "../settings/schema";
import { useLive, useStrings } from "./context";

export const APPEARANCE_ICON: Record<Appearance, string> = { auto: "contrast", light: "flash", dark: "moon" };

export const AppearancePicker = () => {
  const { store } = useLive();
  const { t } = useStrings();
  const current = store.get("appearance");
  return (
    <ButtonGroup className="rpt-segmented">
      {APPEARANCES.map((mode) => (
        <Button
          key={mode}
          small
          icon={APPEARANCE_ICON[mode]}
          text={t[mode]}
          active={current === mode}
          aria-pressed={current === mode}
          title={mode === "auto" ? t.autoHint : undefined}
          onClick={() => store.set("appearance", mode)}
        />
      ))}
    </ButtonGroup>
  );
};
