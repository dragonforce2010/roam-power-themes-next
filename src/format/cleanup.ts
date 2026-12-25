/**
 * Each style combination is a tag (`#[[rpt:c=red;]]`), and Roam creates a page for
 * every tag it saves, including the in-between combinations clicked through while
 * styling. This finds `rpt:` pages that no block references any more and removes
 * them, after the user has seen the list and confirmed (ui/Cleanup.tsx).
 */
export interface RoamPagesApi {
  q: (query: string) => unknown;
  deletePage: (args: { page: { uid: string } }) => Promise<unknown>;
}

export const STYLE_PAGE_PREFIX = "rpt:";

const UNUSED_STYLE_PAGES = `[:find ?uid ?title
  :where [?p :node/title ?title]
         [(clojure.string/starts-with? ?title "${STYLE_PAGE_PREFIX}")]
         [?p :block/uid ?uid]
         (not [_ :block/refs ?p])
         (not [?p :block/children _])]`;

export function unusedStylePages(api: RoamPagesApi): { uid: string; title: string }[] {
  const rows = api.q(UNUSED_STYLE_PAGES);
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((row): row is [string, string] => Array.isArray(row) && typeof row[0] === "string" && typeof row[1] === "string" && row[1].startsWith(STYLE_PAGE_PREFIX))
    .map(([uid, title]) => ({ uid, title }));
}

export interface CleanupResult {
  deleted: number;
  failed: number;
}

/** Deletes the pages the user confirmed, skipping any that came into use since they were listed. */
export async function removeStylePages(api: RoamPagesApi, confirmed: readonly string[]): Promise<CleanupResult> {
  const result: CleanupResult = { deleted: 0, failed: 0 };
  for (const { uid } of unusedStylePages(api).filter((page) => confirmed.includes(page.uid))) {
    try {
      await api.deletePage({ page: { uid } });
      result.deleted++;
    } catch {
      result.failed++;
    }
  }
  return result;
}
