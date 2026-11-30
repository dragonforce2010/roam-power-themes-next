import { Button, Classes, Dialog, TextArea } from "@blueprintjs/core";
import React, { useState } from "react";
import { changedWrites, exportSettings, planImport } from "../settings/transfer";
import { THEMES } from "../themes/registry";
import { useLive, useStrings } from "./context";

export const TransferBody = () => {
  const { store, engine, modules } = useLive();
  const { t } = useStrings();
  const get = (key: string) => store.raw(key);
  const moduleIds = modules.map((m) => m.id);
  const exported = JSON.stringify(exportSettings(get, moduleIds, engine.currentTheme.id, store.get("appearance")), null, 2);
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState("");
  const plan = input.trim() ? planImport(input, THEMES.map((theme) => theme.id), moduleIds) : null;
  const changes = plan ? changedWrites(plan, get) : [];
  return (
    <div className="rpt-transfer">
      <h4>{t.export}</h4>
      <p className="rpt-muted">{t.exportHint}</p>
      <TextArea fill rows={6} readOnly value={exported} className="rpt-code" />
      <Button
        icon={copied ? "tick" : "clipboard"}
        text={copied ? t.copied : t.copy}
        onClick={() =>
          void navigator.clipboard
            ?.writeText(exported)
            .then(() => setCopied(true))
            .catch(() => setCopied(false))
        }
      />
      <h4>{t.import}</h4>
      <p className="rpt-muted">{t.importHint}</p>
      <TextArea fill rows={5} value={input} className="rpt-code" onChange={(event) => setInput(event.target.value)} />
      {input.trim() && !plan && <div className="rpt-warning">⚠ {t.importInvalid}</div>}
      {plan && (
        <div className="rpt-import-plan">
          <span>
            {changes.length} {t.importPreview}
            {plan.skipped.length > 0 && ` · ${plan.skipped.length} ${t.importSkipped} (${plan.skipped.join(", ")})`}
          </span>
          <Button
            intent="primary"
            text={t.apply}
            disabled={changes.length === 0}
            onClick={() => {
              changes.forEach(({ key, value }) => store.setRaw(key, value));
              setInput("");
            }}
          />
        </div>
      )}
    </div>
  );
};

export const TransferDialog = () => {
  const { ui } = useLive();
  const { t } = useStrings();
  const isOpen = ui.open === "transfer";
  return (
    <Dialog isOpen={isOpen} onClose={() => ui.hide()} title={t.importExport.replace("…", "")} icon="exchange" className="rpt-ui rpt-dialog" backdropClassName="rpt-backdrop">
      <div className={Classes.DIALOG_BODY}>{isOpen && <TransferBody />}</div>
    </Dialog>
  );
};
