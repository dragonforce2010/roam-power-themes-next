import { Button, Callout } from "@blueprintjs/core";
import React from "react";
import { fill } from "../core/i18n";
import { useLive, useStrings } from "./context";

/** Shown while another theme extension styles the graph and Power Themes 2.0 is paused for it. */
export const CoexistenceBanner = () => {
  const { coexistence } = useLive();
  const { t } = useStrings();
  if (!coexistence) return null;
  const name = { name: coexistence.rivalName() ?? "" };
  if (!coexistence.yielded()) {
    if (coexistence.choice() !== "power-themes" || !coexistence.rivalInstalled()) return null;
    return (
      <div className="rpt-banner rpt-banner--quiet">
        <Button small minimal icon="swap-horizontal" text={fill(t.restoreRival, name)} onClick={() => void coexistence.restoreRival()} />
      </div>
    );
  }
  if (coexistence.choice() === "rival") {
    return (
      <Callout className="rpt-banner" icon="pause" title={fill(t.pausedBadge, name)}>
        <Button small text={fill(t.usePowerThemes, name)} onClick={() => void coexistence.usePowerThemes()} />
      </Callout>
    );
  }
  return (
    <Callout className="rpt-banner" intent="warning" icon="swap-horizontal" title={fill(t.yieldTitle, name)}>
      <p>{t.yieldBody}</p>
      <div className="rpt-banner-actions">
        <Button intent="primary" text={fill(t.usePowerThemes, name)} onClick={() => void coexistence.usePowerThemes()} />
        <Button minimal text={fill(t.keepRival, name)} onClick={() => coexistence.keepRival()} />
      </div>
    </Callout>
  );
};
