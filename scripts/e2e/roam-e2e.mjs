// End-to-end regression for Roam Power Themes 2.0 in a real Roam graph.
//
// Runs inside ego-browser (https://github.com/…/ego-lite) against a signed-in TEST graph:
//   1. node scripts/dev-server.mjs            (serves the built extension.js)
//   2. ego-browser nodejs < scripts/e2e/roam-e2e.mjs
// Edit GRAPH below. The script creates/overwrites a page named "Power Themes E2E",
// installs the build as a developer extension and removes it again at the end.
//
// Each check guards a bug found in Roam (see CHANGELOG): leftovers after disable,
// double mounting on reload, lost light/dark choice, Roam's color-scheme override,
// formatting selection collapse, and mixing styles with Roam Studio or the original extension.

const GRAPH = "https://roamresearch.com/#/app/YOUR_TEST_GRAPH";
const DEV_URL = "http://127.0.0.1:8765";
const PROFILE = undefined; // e.g. "Profile 1" when the signed-in profile is not the default
const SHOTS = undefined; // e.g. an absolute directory, to save screenshots of the cleanup dialog
const ROAM_STUDIO = "rcvd+RoamStudio";
const LEGACY = "dragonforce2010+roam-power-themes"; // the original extension

// The first frame can time out in a background browser window; one retry is enough.
const shot = (name) => page.screenshot({ path: `${SHOTS}/${name}.png` }).catch(() => page.screenshot({ path: `${SHOTS}/${name}.png` }));
const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok: Boolean(ok), detail });

const task = await taskSpace("power themes e2e", PROFILE ? { profileId: PROFILE } : undefined);
const page = task.page("p1");
const wait = (ms) => page.waitForTimeout(ms);
const ready = () => page.waitForFunction(() => !!window.roamAlphaAPI?.depot && !!document.querySelector(".roam-body-main"), undefined, { timeout: 60000 });
const counts = () => page.evaluate(() => ({
  topbar: document.querySelectorAll(".rpt-topbar").length,
  roots: document.querySelectorAll("[data-rpt-root]").length,
  slots: document.querySelectorAll("style[data-rpt]").length,
  rptClasses: [...document.documentElement.classList].filter((c) => c.startsWith("rpt-")),
  api: typeof window.roamPowerThemes,
}));
const install = () => page.evaluate(async (url) => {
  const dev = window.roamAlphaAPI.depot.developer;
  const id = `${url}/`;
  if ((await window.roamAlphaAPI.depot.getInstalledExtensions())[id]) await dev.uninstall({ id });
  await dev.install({ url });
  for (let i = 0; i < 50 && !window.roamPowerThemes; i++) await new Promise((r) => setTimeout(r, 200));
  return !!window.roamPowerThemes;
}, DEV_URL);

await page.goto(GRAPH, { timeout: 60000 });
await ready();
const pageUid = await page.evaluate(async () => {
  const api = window.roamAlphaAPI;
  const title = "Power Themes E2E";
  let uid = api.q(`[:find ?u . :where [?p :node/title "${title}"] [?p :block/uid ?u]]`);
  if (!uid) { uid = api.util.generateUID(); await api.createPage({ page: { title, uid } }); }
  for (const k of api.q(`[:find [?u ...] :where [?p :block/uid "${uid}"] [?p :block/children ?c] [?c :block/uid ?u]]`) || []) await api.deleteBlock({ block: { uid: k } });
  const lines = ["Format these words please", "^^Highlight^^ and #tag", "Plain text"];
  for (let i = 0; i < lines.length; i++) await api.createBlock({ location: { "parent-uid": uid, order: i }, block: { string: lines[i] } });
  return uid;
});
await page.goto(`${GRAPH}/page/${pageUid}`, { timeout: 60000 });
await page.waitForSelector(".roam-article .rm-block-text", { timeout: 30000 });

// 1. install
check("installs as developer extension", await install());
await wait(1500);
let c = await counts();
check("single UI after install", c.topbar === 1 && c.roots === 2, JSON.stringify(c));

// 2. choice persists, single UI after reload (Roam loads extensions twice on start)
await page.evaluate(() => { window.roamPowerThemes.select("nord"); window.roamPowerThemes.setAppearance("dark"); });
await wait(1500);
await page.reload({ timeout: 60000 });
await ready();
await wait(6000);
c = await counts();
check("single UI after reload", c.topbar === 1 && c.roots === 2, JSON.stringify(c));
const cur = await page.evaluate(() => window.roamPowerThemes?.current());
check("theme and appearance persist across reload", cur?.theme === "nord" && cur?.appearance === "dark", JSON.stringify(cur));
const dark = await page.evaluate(() => ({ cs: getComputedStyle(document.documentElement).colorScheme, bg: getComputedStyle(document.querySelector(".roam-body-main")).backgroundColor }));
check("dark mode beats Roam's color-scheme override", dark.cs === "dark" && dark.bg === "rgb(46, 52, 64)", JSON.stringify(dark));

// 3. every theme renders differently in light and dark
const themes = await page.evaluate(async () => {
  const out = [];
  for (const { id } of window.roamPowerThemes.themes()) {
    const bg = {};
    for (const mode of ["light", "dark"]) {
      window.roamPowerThemes.select(id); window.roamPowerThemes.setAppearance(mode);
      await new Promise((r) => setTimeout(r, 120));
      bg[mode] = getComputedStyle(document.querySelector(".roam-body-main")).backgroundColor;
    }
    out.push({ id, ok: bg.light !== bg.dark && document.documentElement.dataset.rptTheme === id });
  }
  return out;
});
check(`all ${themes.length} themes render light and dark`, themes.every((t) => t.ok), themes.filter((t) => !t.ok).map((t) => t.id).join(","));

// 4. gallery preview restores
await page.evaluate(() => { window.roamPowerThemes.select("kortex"); window.roamPowerThemes.setAppearance("light"); });
await page.evaluate(() => document.querySelector(".rpt-topbar .bp3-popover-wrapper button, .rpt-topbar .bp3-popover-target button").click());
await wait(400);
await page.evaluate(() => [...document.querySelectorAll(".bp3-menu-item")].find((e) => /Browse themes/.test(e.textContent))?.click());
await page.waitForSelector(".rpt-dialog--gallery .rpt-card", { timeout: 8000 });
await page.hover('[data-theme-id="dracula"]');
await wait(400);
const during = await page.evaluate(() => document.documentElement.dataset.rptTheme);
await page.mouse.move(5, 500);
await wait(400);
const after = await page.evaluate(() => document.documentElement.dataset.rptTheme);
check("gallery hover previews and restores", during === "dracula" && after === "kortex", `${during} -> ${after}`);
await page.evaluate(() => document.querySelector(".bp3-dialog-close-button")?.click());
await wait(400);

// 5. formatting toolbar: several styles in a row keep the selection
await page.evaluate((uid) => window.roamAlphaAPI.ui.mainWindow.openPage({ page: { uid } }), pageUid);
await page.waitForFunction(() => document.querySelector(".roam-article .rm-title-display")?.textContent === "Power Themes E2E" && /Format these words please/.test(document.querySelector(".roam-article").textContent), undefined, { timeout: 10000 });
await page.click("text=Format these words please");
await page.waitForSelector("textarea.rm-block-input", { timeout: 8000 });
await page.evaluate(() => { const ta = document.querySelector("textarea.rm-block-input"); const s = ta.value.indexOf("these words"); ta.setSelectionRange(s, s + 11); document.dispatchEvent(new Event("selectionchange")); });
await page.waitForSelector(".rpt-fmt", { timeout: 5000 });
for (const [opener, option] of [["Text color", "red"], ["Background", "yellow"], ["Weight", "Bold"], ["Size", "L"]]) {
  await page.click(`.rpt-fmt [aria-label="${opener}"]`);
  await page.click(`.rpt-fmt .rpt-fmt-panel [aria-label="${option}"]`);
  await wait(900); // longer than Roam's save, which re-creates the editor and moves the caret
}
const value = await page.evaluate(() => document.querySelector("textarea.rm-block-input")?.value);
check("formatting toolbar merges four styles", value === "Format ^^these words^^#[[rpt:c=red;b=yellow;w=7;s=lg;]] please", value);
await page.mouse.click(5, 700);
// Roam can take a second or two to leave the editor and render the block.
await page.waitForFunction(() => [...document.querySelectorAll(".rm-highlight")].some((e) => e.textContent === "these words"), undefined, { timeout: 5000 }).catch(() => {});
const styled = await page.evaluate(() => { const hl = [...document.querySelectorAll(".rm-highlight")].find((e) => e.textContent === "these words"); if (!hl) return null; const cs = getComputedStyle(hl); return { color: cs.color, weight: cs.fontWeight, tagHidden: getComputedStyle(hl.nextElementSibling).display === "none" }; });
check("formatted text renders and hides its tag", styled?.weight === "700" && styled?.tagHidden, JSON.stringify(styled));

// 5b. clearing a style leaves an earlier plain highlight in the block alone (roam-depot PR #1573)
const mixedUid = await page.evaluate(async (uid) => {
  const u = window.roamAlphaAPI.util.generateUID();
  await window.roamAlphaAPI.createBlock({ location: { "parent-uid": uid, order: 1 }, block: { string: "^^important^^ and then ^^styled^^#[[rpt:c=green;]]", uid: u } });
  return u;
}, pageUid);
const blockString = () => page.evaluate((u) => window.roamAlphaAPI.pull("[:block/string]", [":block/uid", u])?.[":block/string"], mixedUid);
await page.waitForSelector(`[id$="${mixedUid}"].rm-block-text`, { timeout: 8000 });
await page.click(`[id$="${mixedUid}"].rm-block-text`);
await page.waitForSelector("textarea.rm-block-input", { timeout: 8000 });
await page.evaluate(() => { const ta = document.querySelector("textarea.rm-block-input"); const s = ta.value.indexOf("styled"); ta.setSelectionRange(s, s + 6); document.dispatchEvent(new Event("selectionchange")); });
await page.waitForSelector(".rpt-fmt", { timeout: 5000 });
await page.click('.rpt-fmt [aria-label="Clear style"]');
await wait(1200);
await page.mouse.click(5, 700);
await wait(800);
const cleared = await blockString();
check("clearing a style keeps an earlier highlight", cleared === "^^important^^ and then styled", cleared);

// 5b2. styling across a highlight, the highlight button on styled text, and the caret after formatting (roam-depot PR #1573)
const followUid = await page.evaluate(async (uid) => {
  const u = window.roamAlphaAPI.util.generateUID();
  await window.roamAlphaAPI.createBlock({ location: { "parent-uid": uid, order: 2 }, block: { string: "alpha ^^beta^^ gamma tail", uid: u } });
  return u;
}, pageUid);
const followString = () => page.evaluate((u) => window.roamAlphaAPI.pull("[:block/string]", [":block/uid", u])?.[":block/string"], followUid);
const editorValue = () => page.evaluate(() => document.querySelector("textarea.rm-block-input")?.value);
const selectInEditor = (from, to) => page.evaluate(([a, b]) => { const ta = document.querySelector("textarea.rm-block-input"); ta.setSelectionRange(a, b); document.dispatchEvent(new Event("selectionchange")); }, [from, to]);
await page.waitForSelector(`[id$="${followUid}"].rm-block-text`, { timeout: 8000 });
await page.click(`[id$="${followUid}"].rm-block-text`);
await page.waitForSelector("textarea.rm-block-input", { timeout: 8000 });
await selectInEditor(0, 20);
await page.waitForSelector(".rpt-fmt", { timeout: 5000 });
await page.click('.rpt-fmt [aria-label="Text color"]');
await page.click('.rpt-fmt .rpt-fmt-panel [aria-label="red"]');
await wait(900);
const across = await editorValue();
check("styling across a highlight keeps the parts side by side", across === "^^alpha^^#[[rpt:c=red;]] ^^beta^^#[[rpt:c=red;b=yellow;]] ^^gamma^^#[[rpt:c=red;]] tail", across);
if (SHOTS) for (const mode of ["light", "dark"]) {
  await page.evaluate((m) => window.roamPowerThemes.setAppearance(m), mode);
  await wait(500);
  await shot(`format-toolbar-${mode}`);
}
await page.evaluate(() => window.roamPowerThemes.setAppearance("light"));
await selectInEditor(2, 7);
await page.waitForSelector(".rpt-fmt", { timeout: 5000 });
await page.click('.rpt-fmt [aria-label="Highlight"]');
await page.keyboard.press("Meta+ArrowRight"); // right after formatting: the caret must stay at the end
await wait(100);
await page.keyboard.type(" end");
await wait(1600);
const typed = await editorValue();
check("the highlight button switches the background, and typing after moving the caret replaces nothing", typed === "^^alpha^^#[[rpt:c=red;b=yellow;]] ^^beta^^#[[rpt:c=red;b=yellow;]] ^^gamma^^#[[rpt:c=red;]] tail end", typed);
await page.mouse.click(5, 700);
await page.waitForFunction((u) => document.querySelectorAll(`[id$="${u}"].rm-block-text .rm-highlight`).length === 3, followUid, { timeout: 5000 }).catch(() => {});
const parts = await page.evaluate((u) => [...document.querySelectorAll(`[id$="${u}"].rm-block-text .rm-highlight`)].map((e) => ({ text: e.textContent, color: getComputedStyle(e).color, filled: getComputedStyle(e).backgroundColor !== "rgba(0, 0, 0, 0)", tagHidden: getComputedStyle(e.nextElementSibling).display === "none" })), followUid);
check("Roam renders the parts with one color, their own backgrounds and no visible tag", parts.length === 3 && new Set(parts.map((x) => x.color)).size === 1 && parts.map((x) => x.filled).join() === "true,true,false" && parts.every((x) => x.tagHidden), JSON.stringify({ parts, block: await followString() }));
if (SHOTS) for (const mode of ["light", "dark"]) {
  await page.evaluate((m) => window.roamPowerThemes.setAppearance(m), mode);
  await wait(500);
  await shot(`format-parts-${mode}`);
}
await page.evaluate(() => window.roamPowerThemes.setAppearance("light"));

// 5c. unused style tags: the formatting above left in-between pages; they are listed, and deleted only after confirming
const unusedPages = () => page.evaluate(() => window.roamAlphaAPI.q('[:find [?t ...] :where [?p :node/title ?t] [(clojure.string/starts-with? ?t "rpt:")] (not [_ :block/refs ?p]) (not [?p :block/children _])]').sort());
const openCleanup = async () => {
  await page.keyboard.press("Meta+p");
  await page.waitForSelector(".rm-command-palette input", { timeout: 5000 });
  await page.keyboard.type("Remove unused style tags");
  await wait(500);
  await page.keyboard.press("Enter");
  await page.waitForSelector(".rpt-dialog--cleanup", { timeout: 5000 });
  await wait(500);
};
const clickCleanup = (pattern) => page.evaluate((p) => [...document.querySelectorAll(".rpt-dialog--cleanup .bp3-dialog-footer button")].find((b) => new RegExp(p).test(b.textContent))?.click(), pattern);
const unusedBefore = await unusedPages();
await openCleanup();
const listed = await page.evaluate(() => [...document.querySelectorAll(".rpt-cleanup-title")].map((e) => e.textContent).sort());
check("cleanup lists exactly the unused style pages", unusedBefore.length > 0 && JSON.stringify(listed) === JSON.stringify(unusedBefore), JSON.stringify({ listed, unusedBefore }));
if (SHOTS) for (const mode of ["light", "dark"]) {
  await page.evaluate((m) => window.roamPowerThemes.setAppearance(m), mode);
  await wait(500);
  await shot(`cleanup-${mode}`);
}
await clickCleanup("Cancel");
await wait(500);
check("cancelling the cleanup deletes nothing", JSON.stringify(await unusedPages()) === JSON.stringify(unusedBefore));
await openCleanup();
await clickCleanup("^Delete");
await page.waitForFunction(() => /Deleted/.test(document.querySelector(".rpt-dialog--cleanup")?.textContent ?? ""), undefined, { timeout: 15000 }).catch(() => {});
if (SHOTS) await shot("cleanup-done");
const inUse = await page.evaluate(() => !!window.roamAlphaAPI.pull("[:db/id]", [":node/title", "rpt:c=red;b=yellow;w=7;s=lg;"]));
check("confirming deletes the listed pages and keeps the ones in use", (await unusedPages()).length === 0 && inUse, JSON.stringify({ left: await unusedPages(), inUse }));
await clickCleanup("Close");
await wait(400);

// 6. Roam Studio coexistence (when installed)
const rs = await page.evaluate(async (id) => (await window.roamAlphaAPI.depot.getInstalledExtensions())[id], ROAM_STUDIO);
if (rs) {
  const wasEnabled = rs.enabled;
  await page.evaluate((id) => window.roamAlphaAPI.depot.extension.enable({ id }), ROAM_STUDIO);
  await wait(4000);
  const yielded = await page.evaluate(() => ({ active: window.roamPowerThemes.current().active, on: document.documentElement.classList.contains("rpt-on") }));
  check("pauses while Roam Studio runs", !yielded.active && !yielded.on, JSON.stringify(yielded));
  await page.evaluate((id) => window.roamAlphaAPI.depot.extension.disable({ id }), ROAM_STUDIO);
  await wait(7000);
  const resumed = await page.evaluate(() => window.roamPowerThemes.current().active);
  check("resumes after Roam Studio is switched off in Depot", resumed);
  if (wasEnabled) await page.evaluate((id) => window.roamAlphaAPI.depot.extension.enable({ id }), ROAM_STUDIO);
} else {
  check("Roam Studio coexistence (skipped: not installed)", true);
}

// 6b. the original Roam Power Themes (when installed): pause, then switch only on click
const legacy = await page.evaluate(async (id) => (await window.roamAlphaAPI.depot.getInstalledExtensions())[id], LEGACY);
if (legacy) {
  const wasEnabled = legacy.enabled;
  await page.evaluate((id) => window.roamAlphaAPI.depot.extension.enable({ id }), LEGACY);
  await wait(4000);
  const paused = await page.evaluate(() => window.roamPowerThemes.current().active);
  check("pauses while the original Roam Power Themes runs", paused === false);
  await page.evaluate(() => document.querySelector(".rpt-topbar .bp3-popover-wrapper button, .rpt-topbar .bp3-popover-target button").click());
  await wait(400);
  await page.evaluate(() => [...document.querySelectorAll(".bp3-menu-item")].find((e) => /Browse themes/.test(e.textContent))?.click());
  await page.waitForSelector(".rpt-banner", { timeout: 8000 });
  const title = await page.evaluate(() => document.querySelector(".rpt-banner")?.textContent ?? "");
  await page.evaluate(() => [...document.querySelectorAll(".rpt-banner button")].find((b) => b.textContent?.startsWith("Use Power Themes 2.0"))?.click());
  await wait(3000);
  const after = await page.evaluate(async (id) => ({ active: window.roamPowerThemes.current().active, legacyRunning: (await window.roamAlphaAPI.depot.getInstalledExtensions())[id]?.running }), LEGACY);
  check("banner names it and one click switches it off", title.includes("Roam Power Themes is active") && after.active && !after.legacyRunning, JSON.stringify({ title: title.slice(0, 60), ...after }));
  await page.evaluate(() => document.querySelector(".bp3-dialog-close-button")?.click());
  if (wasEnabled) await page.evaluate((id) => window.roamAlphaAPI.depot.extension.enable({ id }), LEGACY);
} else {
  check("original Roam Power Themes coexistence (skipped: not installed)", true);
}

// 7. disable leaves nothing behind; enabling again mounts once
await page.evaluate((url) => window.roamAlphaAPI.depot.developer.disable({ id: `${url}/` }), DEV_URL);
await wait(2000);
c = await counts();
check("disable removes every style, class, element and the API", c.topbar === 0 && c.roots === 0 && c.slots === 0 && c.rptClasses.length === 0 && c.api === "undefined", JSON.stringify(c));
await page.evaluate((url) => window.roamAlphaAPI.depot.developer.enable({ id: `${url}/` }), DEV_URL);
await wait(2500);
c = await counts();
check("re-enable mounts exactly once", c.topbar === 1 && c.roots === 2, JSON.stringify(c));

// cleanup
await page.evaluate((url) => window.roamAlphaAPI.depot.developer.uninstall({ id: `${url}/` }), DEV_URL);
await page.evaluate(async (uid) => window.roamAlphaAPI.deletePage({ page: { uid } }), pageUid);
await task.finish({ keep: [] });

const failed = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.ok ? "" : `  ${r.detail}`}`);
console.log(`\n${results.length - failed.length} passed, ${failed.length} failed`);
if (failed.length) throw new Error(`${failed.length} e2e checks failed`);
