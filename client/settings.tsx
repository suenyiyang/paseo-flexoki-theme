import { useState } from "react";
import { Text } from "react-native";
import { useSettings, type PluginSurfaceProps, type SettingsState } from "@getpaseo/plugin/client";
import { SettingsSection, SettingsCard, SettingsInput, SettingsAction } from "@getpaseo/plugin/client/ui";
import { accents } from "../shared/settings";
import { palette, contrast } from "../shared/palette";
type Ready = Extract<SettingsState<typeof accents.schema>, { status: "ready" }>;
function Editor({ state, color }: { state: Ready; color: string }) {
  const [draft, setDraft] = useState(state.values);
  const valid = accents.schema.safeParse(draft).success;
  return <SettingsCard>
    {(["light", "dark"] as const).map(mode => {
      const hex = draft[mode];
      const ok = /^#[0-9a-f]{6}$/i.test(hex);
      const ratio = ok ? contrast(hex, palette(mode).background) : 0;
      return <SettingsInput key={mode} label={mode === "light" ? "Paper accent" : "Black accent"} initialValue={state.values[mode]}
        onChangeText={v => setDraft(d => ({ ...d, [mode]: v.trim() }))}
        error={!ok ? "Use #RRGGBB" : ratio < 4.5 ? "Low contrast on the page background (" + ratio.toFixed(2) + ":1)" : undefined} />;
    })}
    <SettingsAction label="Save both colors" actionLabel="Save" disabled={!valid || state.saving} onPress={() => state.save(draft, state.revision).then(() => {})} />
    <SettingsAction label="Restore website blues" actionLabel="Reset" disabled={state.saving} onPress={state.reset} />
    {state.saveError && <Text accessibilityRole="alert" style={{color}}>{state.saveError}</Text>}
  </SettingsCard>;
}
export function AccentSettings({ theme }: PluginSurfaceProps) {
  const state = useSettings(accents), color = theme.colors.foreground;
  return <SettingsSection title="Flexoki accents">{state.status === "ready" ? <Editor key={state.revision} state={state} color={color} /> :
    <><Text style={{color}}>{state.status === "loading" ? "Loading…" : state.error}</Text>
      {state.status === "error" && <SettingsAction label="Try again" actionLabel="Reload" onPress={state.reload} />}
      {state.status === "invalid" && <SettingsAction label="Restore website blues" actionLabel="Reset" onPress={state.reset} />}</>}
  </SettingsSection>;
}
