// 衆議院が公表している「会派名及び会派別所属議員数」をもとにした、今の会派
import data from "@/content/kaiha.json";

export type Kaiha = { id: string; name: string; short: string; count: number; women: number; members: string[] };
export const KAIHA = data.factions as Kaiha[];
export const KAIHA_AS_OF = data.asOf;
export const KAIHA_SOURCE = data.source;
export const KAIHA_VACANCY = data.vacancy;
const DEPARTED = data.departed as Record<string, { note: string; source: string }>;

const byName = new Map<string, Kaiha>();
for (const k of KAIHA) for (const n of k.members) byName.set(n, k);

export const kaihaOf = (name: string) => byName.get(name) || null;
export const currentFaction = (name: string, fallback: string | null) => byName.get(name)?.name ?? (DEPARTED[name] ? null : fallback);
export const departedNote = (name: string) => DEPARTED[name] || null;
export const isCurrentMember = (name: string) => byName.has(name);
export const getKaiha = (id: string) => KAIHA.find((k) => k.id === id);
