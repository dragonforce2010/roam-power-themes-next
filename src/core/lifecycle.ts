/**
 * Every side effect of the extension (style slots, DOM mounts, listeners, commands,
 * classes on <html>) is tracked here and undone in reverse order on dispose.
 * A failing disposer never stops the others.
 */
export type Disposer = () => void;

export class Lifecycle {
  private entries: { name: string; dispose: Disposer }[] = [];
  private disposed = false;

  track(name: string, dispose: Disposer): void {
    if (this.disposed) {
      runSafely(name, dispose);
      return;
    }
    this.entries.push({ name, dispose });
  }

  get isDisposed(): boolean {
    return this.disposed;
  }

  get size(): number {
    return this.entries.length;
  }

  /** Runs every disposer in reverse order and returns the errors it caught. */
  dispose(): Error[] {
    const errors: Error[] = [];
    this.disposed = true;
    for (const entry of this.entries.reverse()) {
      const error = runSafely(entry.name, entry.dispose);
      if (error) errors.push(error);
    }
    this.entries = [];
    return errors;
  }
}

function runSafely(name: string, dispose: Disposer): Error | null {
  try {
    dispose();
    return null;
  } catch (cause) {
    const error = new Error(`Power Themes: cleanup "${name}" failed: ${String(cause)}`);
    console.warn(error.message);
    return error;
  }
}

/**
 * Roam can load the extension module more than once (for example once from cache
 * and again after an update). The previous instance is found through a window key
 * and disposed before a new one starts, so the UI is never mounted twice.
 */
const INSTANCE_KEY = "__roamPowerThemesInstance";

type InstanceHolder = { [INSTANCE_KEY]?: Lifecycle };

export function startInstance(): Lifecycle {
  const holder = window as unknown as InstanceHolder;
  holder[INSTANCE_KEY]?.dispose();
  const lifecycle = new Lifecycle();
  holder[INSTANCE_KEY] = lifecycle;
  return lifecycle;
}

export function stopInstance(): Error[] {
  const holder = window as unknown as InstanceHolder;
  const lifecycle = holder[INSTANCE_KEY];
  delete holder[INSTANCE_KEY];
  return lifecycle?.dispose() ?? [];
}
