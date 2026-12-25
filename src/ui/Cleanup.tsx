import { Button, Classes, Dialog } from "@blueprintjs/core";
import React, { useState } from "react";
import { fill } from "../core/i18n";
import { removeStylePages, unusedStylePages, type CleanupResult, type RoamPagesApi } from "../format/cleanup";
import { useLive, useStrings } from "./context";

function pagesApi(): RoamPagesApi | null {
  const roam = window.roamAlphaAPI;
  if (!roam?.q || !roam.deletePage) return null;
  const { q, deletePage } = roam;
  return { q, deletePage };
}

/** Lists the pages that would go, each with a sample of its style; deletes only after the user confirms. */
const CleanupBody = () => {
  const { ui } = useLive();
  const { t } = useStrings();
  const [pages] = useState(() => {
    const api = pagesApi();
    return api ? unusedStylePages(api) : [];
  });
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<CleanupResult | null>(null);

  const count = (one: string, many: string, n: number) => fill(n === 1 ? one : many, { count: String(n) });
  const confirm = async () => {
    const api = pagesApi();
    if (!api) return;
    setBusy(true);
    setResult(await removeStylePages(api, pages.map((page) => page.uid)));
    setBusy(false);
  };

  const listing = !result && pages.length > 0;
  return (
    <>
      <div className={Classes.DIALOG_BODY}>
        {listing && (
          <>
            <p className="rpt-cleanup-intro">{t.cleanupHint}</p>
            <ul className="rpt-cleanup-list">
              {pages.map((page) => (
                <li key={page.uid}>
                  <span className="rpt-cleanup-sample" aria-hidden="true">
                    {/* The markup format-css.ts styles, so the sample looks exactly like the text would. */}
                    <span className="rm-highlight">{t.cleanupSample}</span>
                    <span className="rm-page-ref--tag" data-tag={page.title} />
                  </span>
                  <code className="rpt-cleanup-title">{page.title}</code>
                </li>
              ))}
            </ul>
          </>
        )}
        {!result && pages.length === 0 && <p className="rpt-cleanup-intro">{t.cleanupNone}</p>}
        {result && (
          <div role="status">
            <p className="rpt-cleanup-intro">{count(t.cleanupDoneOne, t.cleanupDone, result.deleted)}</p>
            {result.failed > 0 && <p className="rpt-warning">⚠ {count(t.cleanupFailedOne, t.cleanupFailed, result.failed)}</p>}
          </div>
        )}
      </div>
      <div className={Classes.DIALOG_FOOTER}>
        <div className={Classes.DIALOG_FOOTER_ACTIONS}>
          <Button text={listing ? t.cancel : t.close} disabled={busy} onClick={() => ui.hide()} />
          {listing && <Button intent="danger" disabled={busy} text={count(t.cleanupDeleteOne, t.cleanupDelete, pages.length)} onClick={() => void confirm()} />}
        </div>
      </div>
    </>
  );
};

export const CleanupDialog = () => {
  const { ui } = useLive();
  const { t } = useStrings();
  const isOpen = ui.open === "cleanup";
  return (
    <Dialog isOpen={isOpen} onClose={() => ui.hide()} title={t.cleanupTitle} icon="highlight" className="rpt-ui rpt-dialog rpt-dialog--cleanup" backdropClassName="rpt-backdrop">
      {isOpen && <CleanupBody />}
    </Dialog>
  );
};
