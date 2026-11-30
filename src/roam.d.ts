/** The parts of `window.roamAlphaAPI` the extension calls. */
interface RoamExtensionInfo {
  id: string;
  name: string;
  type: string;
  enabled: boolean;
  running: boolean;
}

interface Window {
  roamAlphaAPI?: {
    q?: (query: string) => unknown;
    deletePage?: (args: { page: { uid: string } }) => Promise<unknown>;
    depot?: {
      getInstalledExtensions?: () => Promise<Record<string, RoamExtensionInfo>>;
      extension?: {
        enable?: (args: { id: string }) => Promise<unknown>;
        disable?: (args: { id: string }) => Promise<unknown>;
      };
    };
  };
}
