// 2026年2月8日の総選挙（小選挙区）の候補者別得票数。総務省「速報結果」のPDFから読み取ったもの
import data from "@/data/senkyo2026.json";

export type Cand = { name: string; party: string; status: string; votes: number; win: boolean; sekihai: string | null; id: string | null };
export type District = { key: string; pref: string; no: number; cands: Cand[] };
export const SENKYO = data as { election: string; source: string; pdf: string; districts: District[] };

export function margin(d: District) {
  const [a, b] = d.cands;
  const valid = d.cands.reduce((s, c) => s + c.votes, 0);
  return { diff: a.votes - (b?.votes ?? 0), pct: ((a.votes - (b?.votes ?? 0)) / valid) * 100, valid };
}

// 議員ごとの、この選挙での小選挙区の結果
export function districtOfMember(id: string) {
  for (const d of SENKYO.districts) {
    const c = d.cands.find((c) => c.id === id);
    if (c) return { d, c };
  }
  return null;
}
export const fmt = (n: number) => Math.round(n).toLocaleString("ja-JP");
