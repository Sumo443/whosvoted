import { readFileSync } from "fs";
import { currentFaction } from "./kaiha";
import path from "path";
import { CURRENT_TERM_FIRST_SESSION } from "./site";
import { billKind, outcome, formatDate, eraYear } from "./format";
import type { BillKind } from "./format";
export { billKind, outcome, formatDate, eraYear };
export type { BillKind };

const DATA_DIR = path.join(process.cwd(), "src", "data");

// 大きな JSON を何度も読み直さないように、ビルド中は一度だけ読む
const cache = new Map<string, unknown>();
function readJson<T>(file: string): T {
  if (!cache.has(file)) {
    cache.set(file, JSON.parse(readFileSync(path.join(DATA_DIR, file), "utf-8")));
  }
  return cache.get(file) as T;
}

// ======== Types ========
export type BillSummary = {
  bill_name: string; date: string; session_number: number; issue_id: string;
  yea_count: number; nay_count: number; total: number; id: string;
};
export type Member = {
  member_name: string; reading: string | null; party: string | null;
  faction: string | null; constituency: string | null; election_count: number | null; id?: string;
};
export type SearchItem = { type: "member" | "bill"; label: string; sub: string; url: string };
export type Faction = { name: string; count: number };
export type MakerQuestionMember = { member_name: string; id: string };
export type MakerQuestion = { bill_name: string; date: string; description?: string; question?: string; yeas: MakerQuestionMember[]; nays: MakerQuestionMember[] };

export interface BillMemberEntry {
  member_name: string;
  party: string | null;
  id?: string;
}

export type BillDetail = {
  bill_name: string; date: string; session_number: number; issue_id: string;
  yea_count: number; nay_count: number;
  yea_groups: Record<string, BillMemberEntry[]>;
  nay_groups: Record<string, BillMemberEntry[]>;
};

export type SimilarMember = {
  member_name: string;
  id?: string;
  match_rate: number;
  party: string | null;
  faction: string | null;
};

export interface VoteRecord {
  bill_name: string;
  date: string;
  vote: "賛成" | "反対";
  issue_id: string;
  session_number: number;
  bill_id?: string;
}

export type MemberDetail = {
  member_name: string; id?: string; reading: string | null; party: string | null;
  faction: string | null; constituency: string | null; election_count: number | null;
  total_votes: number; yea_votes: number; nay_votes: number;
  votes: VoteRecord[];
  similar_members: SimilarMember[];
};

// ======== Loaders ========
export function getBills(): BillSummary[] { return readJson("bills.json"); }
export function getMembers(): Member[] {
  return readJson<Member[]>("members.json").map((m) => ({ ...m, faction: currentFaction(m.member_name, m.faction) }));
}
export function getSearchIndex(): SearchItem[] { return readJson("search-index.json"); }
export function getFactions(): Faction[] { return readJson("factions.json"); }
export function getMakerQuestions(): MakerQuestion[] { return readJson("maker-questions.json"); }

export function getBillDetail(id: string): BillDetail | null {
  const all = readJson<Record<string, BillDetail>>("bills-detail.json");
  return all[id] || null;
}

export function getMemberDetailById(id: string): MemberDetail | null {
  const all = readJson<Record<string, MemberDetail>>("members-detail.json");
  const m = all[id];
  if (!m) return null;
  return {
    ...m,
    faction: currentFaction(m.member_name, m.faction),
    similar_members: m.similar_members.map((s) => ({ ...s, faction: currentFaction(s.member_name, s.faction) ?? s.faction })),
  };
}

export function getMemberIdByName(name: string): string | null {
  const m = getMembers().find((m) => m.member_name === name);
  return m?.id || null;
}

// ======== 読み解き用の計算 ========

export function isCurrentTerm(session: number): boolean {
  return session >= CURRENT_TERM_FIRST_SESSION;
}

export const KIND_GUIDE: Partial<Record<BillKind, { text: string; href: string }>> = {
  内閣不信任決議案: { text: "内閣不信任決議案とは", href: "/guide/no-confidence/" },
  委員長解任決議案: { text: "委員長の解任決議案とは", href: "/guide/dismissal-motions/" },
  大臣不信任決議案: { text: "大臣の不信任決議案とは", href: "/guide/dismissal-motions/" },
  予算: { text: "記名投票はどんなときに行われるか", href: "/guide/roll-call/" },
};

export type FactionRow = { faction: string; yea: number; nay: number };

/** 今の任期の採決だけ、会派ごとの賛否を集計する */
export function factionBreakdown(bill: BillDetail): FactionRow[] | null {
  if (!isCurrentTerm(bill.session_number)) return null;
  const map = new Map<string, FactionRow>();
  const add = (groups: Record<string, BillMemberEntry[]>, key: "yea" | "nay") => {
    for (const [f, list] of Object.entries(groups)) {
      const r = map.get(f) || { faction: f, yea: 0, nay: 0 };
      r[key] += list.length;
      map.set(f, r);
    }
  };
  add(bill.yea_groups, "yea");
  add(bill.nay_groups, "nay");
  return Array.from(map.values()).sort((a, b) => b.yea + b.nay - (a.yea + a.nay));
}

/** 今の任期の採決で、その議員が会派の多数と違う票を入れたか */
export function dissentMap(): Map<string, Set<string>> {
  const key = "__dissent";
  if (cache.has(key)) return cache.get(key) as Map<string, Set<string>>;
  const out = new Map<string, Set<string>>(); // bill_id -> 会派の多数と違う票を入れた議員名
  const all = readJson<Record<string, BillDetail>>("bills-detail.json");
  for (const [id, b] of Object.entries(all)) {
    if (!isCurrentTerm(b.session_number)) continue;
    const rows = factionBreakdown(b) || [];
    const set = new Set<string>();
    for (const r of rows) {
      if (r.faction === "無所属" || r.faction === "不明") continue;
      if (r.yea === r.nay) continue;
      const minority = r.yea > r.nay ? b.nay_groups[r.faction] : b.yea_groups[r.faction];
      for (const m of minority || []) set.add(m.member_name);
    }
    out.set(id, set);
  }
  cache.set(key, out);
  return out;
}

