import { Button, Callout } from "@blueprintjs/core";
import React from "react";
import { useLive, useStrings } from "./context";

export const CoexistenceBanner = () => {
  const { coexistence } = useLive();
  const { t } = useStrings();
  if (!coexistence?.yielded()) return null;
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
