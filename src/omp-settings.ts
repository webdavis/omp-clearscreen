import type { PluginSettingsStore } from "./plugin-settings-store.ts";
import type { Settings } from "./settings.ts";

const DEFAULT_KEY = "ctrl+\\";

export class OmpSettings implements Settings {
  constructor(private readonly store: PluginSettingsStore) {}

  async clearKey(cwd: string): Promise<string> {
    try {
      const { key } = await this.store.read("@webdavis/omp-clearscreen", cwd);
      return typeof key === "string" ? key : DEFAULT_KEY;
    } catch {
      return DEFAULT_KEY;
    }
  }
}
