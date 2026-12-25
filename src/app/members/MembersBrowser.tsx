"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import membersData from "@/data/members.json";
import { KAIHA, KAIHA_AS_OF, currentFaction, isCurrentMember } from "@/lib/kaiha";

type M = { member_name: string; reading: string | null; party: string | null; faction: string | null; constituency: string | null; election_count: number | null; id?: string };
const members = (membersData as M[]).filter((m) => isCurrentMember(m.member_name)).map((m) => ({ ...m, faction: currentFaction(m.member_name, m.faction) })).sort((a, b) => (a.reading || a.member_name).localeCompare(b.reading || b.member_name, "ja"));
const factions = KAIHA;

const ROWS = ["あ", "か", "さ", "た", "な", "は", "ま", "や", "ら", "わ"];
const BOUNDS = ["あ", "か", "さ", "た", "な", "は", "ま", "や", "ら", "わ", "ん"];
function rowOf(reading: string | null) {
  if (!reading) return "他";
  const c = reading[0];
  for (let i = 0; i < ROWS.length; i++) if (c >= BOUNDS[i] && c < BOUNDS[i + 1]) return ROWS[i];
  return "他";
}

export default function MembersBrowser() {
  const [faction, setFaction] = useState("すべて");
  const [q, setQ] = useState("");
  const list = useMemo(
    () => members.filter((m) =>
      (faction === "すべて" || m.faction === faction) &&
      (!q || m.member_name.includes(q) || (m.reading || "").includes(q) || (m.constituency || "").includes(q))),
    [faction, q]
  );
  const groups = useMemo(() => {
    const g = new Map<string, M[]>();
    for (const m of list) {
      const r = rowOf(m.reading);
      if (!g.has(r)) g.set(r, []);
      g.get(r)!.push(m);
    }
    return Array.from(g.entries());
  }, [list]);

  return (
    <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-6">
      <header className="border-b border-ink pb-6">
        <p className="kicker">一覧</p>
        <h1 className="mt-2 text-[28px] md:text-[36px]">議員の一覧</h1>
        <p className="mt-3 max-w-text text-[15px] text-ink-soft leading-relaxed">
          今の衆議院議員{members.length}人を、読みの五十音順に並べています。会派は衆議院が公表している{KAIHA_AS_OF.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, "$1年$2月$3日")}現在の所属会派です（<Link href="/kaiha/" className="link">会派ごとの一覧</Link>）。過去に議員だった人は、採決のページから名前を確認できます。
        </p>
      </header>

      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_18rem]">
        <input className="field" type="search" placeholder="名前・読み・選挙区（例：たかいち、東京）" value={q} onChange={(e) => setQ(e.target.value)} aria-label="議員を探す" />
        <select className="field" value={faction} onChange={(e) => setFaction(e.target.value)} aria-label="会派">
          <option value="すべて">すべての会派</option>
          {factions.map((f) => <option key={f.name} value={f.name}>{f.name}（{f.count}）</option>)}
        </select>
      </div>

      <p className="mt-4 text-[12px] text-ink-mute num">{list.length}人</p>
      {groups.map(([row, ms]) => (
        <section key={row} className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1fr] border-t border-ink mt-2">
          <h2 className="font-serif text-[18px] pt-3">{row}</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
            {ms.map((m) => (
              <li key={m.id || m.member_name} className="border-b border-rule">
                <Link href={`/member/${m.id}/`} className="group block py-2.5">
                  <span className="text-[15px] group-hover:underline">{m.member_name}</span>
                  <span className="block text-[12px] text-ink-mute truncate">{[m.faction, m.constituency].filter(Boolean).join("　")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {list.length === 0 && <p className="py-12 text-center text-ink-mute text-[14px]">当てはまる議員はいません。</p>}
    </div>
  );
}
