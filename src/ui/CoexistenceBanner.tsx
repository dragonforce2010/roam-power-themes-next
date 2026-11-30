import { Button, Callout } from "@blueprintjs/core";
import React from "react";
import { useLive, useStrings } from "./context";

/** Shown while Roam Studio styles the graph and Power Themes is paused for it. */
export const CoexistenceBanner = () => {
  const { coexistence } = useLive();
  const { t } = useStrings();
  if (!coexistence) return null;
  if (!coexistence.yielded()) {
    if (coexistence.choice() !== "power-themes" || !coexistence.roamStudioInstalled()) return null;
    return (
      <div className="rpt-banner rpt-banner--quiet">
        <Button small minimal icon="swap-horizontal" text={t.restoreRoamStudio} onClick={() => void coexistence.restoreRoamStudio()} />
      </div>
    );
  }
  if (coexistence.choice() === "roam-studio") {
    return (
      <Callout className="rpt-banner" icon="pause" title={t.pausedBadge}>
        <Button small text={t.usePowerThemes} onClick={() => void coexistence.usePowerThemes()} />
      </Callout>
    );
  }
  return (
    <Callout className="rpt-banner" intent="warning" icon="swap-horizontal" title={t.yieldTitle}>
      <p>{t.yieldBody}</p>
      <div className="rpt-banner-actions">
        <Button intent="primary" text={t.usePowerThemes} onClick={() => void coexistence.usePowerThemes()} />
        <Button minimal text={t.keepRoamStudio} onClick={() => coexistence.keepRoamStudio()} />
      </div>
    </Callout>
  );
};
