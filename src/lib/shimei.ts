import data from "@/data/shimei.json";
import members from "@/data/members.json";

export type ShimeiGroup = { candidate: string | null; label: string; count: number; voters: string[] };
export type ShimeiRound = { kind: string; total: number; majority: number; groups: ShimeiGroup[]; unlisted: number };
export type Shimei = { id: string; date: string; session: number; url: string; winner: string; rounds: ShimeiRound[] };

export const SHIMEI = data as Shimei[];
export const getShimei = (id: string) => SHIMEI.find((s) => s.id === id);

const idByName = new Map((members as { member_name: string; id: string }[]).map((m) => [m.member_name, m.id]));
export const memberIdByName = (name: string) => idByName.get(name);

// 議員ごとに、どの回で誰に投票したか
export function shimeiByMember(name: string) {
  const rows: { id: string; date: string; kind: string; wrote: string; winner: string }[] = [];
  for (const s of SHIMEI) {
    for (const r of s.rounds) {
      const g = r.groups.find((g) => g.voters.includes(name));
      if (g) rows.push({ id: s.id, date: s.date, kind: r.kind, wrote: g.label, winner: s.winner });
    }
  }
  return rows;
}
