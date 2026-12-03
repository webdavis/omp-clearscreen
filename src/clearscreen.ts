import type { ExtensionAPI, ExtensionContext } from "@oh-my-pi/pi-coding-agent";
import { ClearKeyListener } from "./controllers/clear-key-listener.ts";
import { IdleScreenClearer } from "./controllers/idle-screen-clearer.ts";
import { OmpPluginSettingsStore } from "./infrastructure/omp-plugin-settings-store.ts";
import { OmpScreen } from "./infrastructure/omp-screen.ts";
import { OmpSettings } from "./controllers/omp-settings.ts";
import type { PluginSettingsStore } from "./controllers/plugin-settings-store.ts";
import type { ScreenClearer } from "./controllers/screen-clearer.ts";

function clearerFor(ctx: ExtensionContext): ScreenClearer {
  return new IdleScreenClearer(new OmpScreen(ctx));
}

export function clearscreenExtensionWith(store: PluginSettingsStore) {
  const settings = new OmpSettings(store);
  return (pi: Pick<ExtensionAPI, "on" | "registerCommand">) => {
    pi.registerCommand("clearscreen", {
      description: "Clear the screen, keeping the scrollback, the session and its context",
      handler: (_args, ctx) => clearerFor(ctx).clear(),
    });

    const nothingToStop = () => {};
    let stopListening = nothingToStop;
    const listenForTheClearKeyInTheCurrentSession = async (_event: unknown, ctx: ExtensionContext) => {
      const listener = new ClearKeyListener(await settings.clearKey(ctx.cwd), clearerFor(ctx));
      stopListening();
      stopListening = ctx.ui.composer?.addKeyHandler((key) => listener.handleKey(key.id)) ?? nothingToStop;
    };

    pi.on("session_start", listenForTheClearKeyInTheCurrentSession);
    pi.on("session_switch", listenForTheClearKeyInTheCurrentSession);
    pi.on("session_branch", listenForTheClearKeyInTheCurrentSession);
  };
}

export default clearscreenExtensionWith(new OmpPluginSettingsStore());
