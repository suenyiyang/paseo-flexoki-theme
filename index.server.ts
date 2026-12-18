import type { PluginServerContext } from "@getpaseo/plugin/server";
import { accents, changes } from "./shared/settings";
export default function contribute(server: PluginServerContext) {
  const settings = server.registerSettings(accents);
  server.handle(changes, async (_, { push }) => {
    let notified = false;
    const stop = settings.subscribe(state => {
      notified = true;
      if (state.status === "ready") return push(state.values);
    });
    try {
      const initial = await settings.read();
      if (!notified && initial.status === "ready") await push(initial.values);
      return stop;
    } catch (e) { stop(); throw e; }
  });
  return () => {};
}
