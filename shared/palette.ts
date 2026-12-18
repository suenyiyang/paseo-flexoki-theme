// Tokens from suenyiyang.com/DESIGN.md; only intermediate fills use upstream Flexoki neutrals.
export type Mode = "light" | "dark";
export const defaults = { light: "#205EA6", dark: "#4385BE" } as const;
const tokens = {
  light: { paper: "#FFFCF0", raised: "#F2F0E5", ink: "#100F0F", body: "#343331", secondary: "#575653", muted: "#6F6E69", rule: "#E6E4D9", fill: "#DAD8CE" },
  dark: { paper: "#100F0F", raised: "#1C1B1A", ink: "#E6E4D9", body: "#CECDC3", secondary: "#9F9D96", muted: "#878580", rule: "#343331", fill: "#282726" },
};
function rgb(hex: string) { return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); }
function mix(a: string, b: string, amount: number) {
  const end = rgb(b);
  return "#" + rgb(a).map((v, i) => Math.round(v + amount * (end[i] - v)).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function luminance(hex: string) {
  const [r,g,b] = rgb(hex).map(n => n / 255).map(n => n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4);
  return .2126*r + .7152*g + .0722*b;
}
export function contrast(a: string, b: string) {
  const x = luminance(a) + .05, y = luminance(b) + .05;
  return Math.max(x, y) / Math.min(x, y);
}
export function palette(mode: Mode, accent: string = defaults[mode]) {
  if (!/^#[0-9a-f]{6}$/i.test(accent)) throw new Error("Expected #RRGGBB");
  const t = tokens[mode];
  const selected = mix(t.paper, accent, mode === "light" ? .20 : .32);
  // Paseo reuses tertiary ink on selected rows. Pick the site's faintest ink
  // that stays AA on both a settings card and the selected navigation row.
  const readable = (color: string) => [t.paper, t.raised, selected].every(bg => contrast(color,bg) >= 4.5);
  const inks = [t.muted, t.secondary, t.body, t.ink];
  return { background: t.paper, sidebar: t.paper, sidebarHover: t.raised, sidebarSelected: selected,
    raised: t.raised, control: t.raised, border: t.rule, surface3: mode === 'light' ? t.rule : t.fill,
    surface4: mode === 'light' ? t.fill : t.rule, foreground: t.ink,
    mutedForeground: inks.slice(1).find(readable) ?? t.ink,
    foregroundExtraMuted: inks.find(readable) ?? t.ink, accent, ring: accent };
}
