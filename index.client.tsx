import type { PluginClientContext } from "@getpaseo/plugin/client";
import { AccentSettings } from "./client/settings";
import { defaults, palette, type Mode } from "./shared/palette";
import { changes } from "./shared/settings";
export default function contribute(client: PluginClientContext) {
  const current = new Map<Mode, { accent: string; remove: () => void }>();
  let active = true;
  function apply(values: Record<Mode, string>) {
    if (!active) return;
    for (const mode of ["light", "dark"] as const) {
      const accent = values[mode].toUpperCase();
      const previous = current.get(mode);
      if (previous?.accent === accent) continue;
      previous?.remove();
      const remove = client.addTheme({ id: mode, name: mode === "light" ? "Flexoki · Yiyang Paper" : "Flexoki · Yiyang Black",
        appearance: mode, colors: palette(mode, accent) });
      current.set(mode, { accent, remove });
    }
  }
  apply(defaults);
  client.addSettingsScreen({ id: "accent", title: "Flexoki accents", icon: "Palette", Component: AccentSettings });
  const watch = client.subscribe(changes, {}, apply);
  void watch.ready.catch(e => console.warn("Flexoki accent subscription:", e));
  return () => { active = false; watch(); for (const item of current.values()) item.remove(); };
}
