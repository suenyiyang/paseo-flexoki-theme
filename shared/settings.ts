import { defineSettings, defineSubscription } from "@getpaseo/plugin";
import { z } from "zod";
import { defaults } from "./palette";
const hex = z.string().regex(/^#[0-9a-f]{6}$/i, "Use #RRGGBB");
export const accents = defineSettings({ id: "accents", scope: "host", version: 1,
  schema: z.object({ light: hex.default(defaults.light), dark: hex.default(defaults.dark) }) });
export const changes = defineSubscription({ name: "accents.watch", input: z.object({}), event: accents.schema });
