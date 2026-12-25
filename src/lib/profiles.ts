// 衆議院「議員情報」の略歴から取り出した学歴と経歴の分類（scripts/profiles-parse.py で作成）
import data from "@/data/profiles.json";

export type Edu = { school: string; detail: string; status: string };
export type Profile = { pid: string; name: string; univ: string | null; edu: Edu[]; tags: string[]; asof: string };
export const PROFILES = data.members as Profile[];
export const PROFILE_TAGS = data.tags as [string, string][];
const byName = new Map(PROFILES.map((p) => [p.name, p]));
export const profileOf = (name: string) => byName.get(name) || null;
export const profileUrl = (pid: string) => `https://www.shugiin.go.jp/internet/itdb_giinprof.nsf/html/profile/${pid}.html`;
export const eduText = (p: Profile) => p.edu.map((e) => `${e.school}${e.detail}${e.status}`).join("、");
