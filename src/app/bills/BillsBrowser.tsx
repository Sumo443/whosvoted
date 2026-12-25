"use client";

import { useMemo, useState } from "react";
import BillRow from "@/components/BillRow";
import billsData from "@/data/bills.json";
import { billKind } from "@/lib/format";
import type { BillKind } from "@/lib/format";

type B = { bill_name: string; date: string; session_number: number; issue_id: string; yea_count: number; nay_count: number; total: number; id: string };
const bills = (billsData as B[]).map((b) => ({ ...b, kind: billKind(b.bill_name) }));

const KINDS: (BillKind | "すべて")[] = ["すべて", "法律案", "予算", "内閣不信任決議案", "大臣不信任決議案", "委員長解任決議案", "条約・承認", "動議・議事手続"];
const PAGE = 1000; // 検索エンジンが全件をたどれるよう、最初から全部出す

export default function BillsBrowser() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("すべて");
  const [decade, setDecade] = useState("すべて");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);

  const decades = useMemo(() => Array.from(new Set(bills.map((b) => b.date.slice(0, 3) + "0"))).sort().reverse(), []);
  const list = useMemo(
    () => bills.filter((b) =>
      (kind === "すべて" || b.kind === kind) &&
      (decade === "すべて" || b.date.startsWith(decade.slice(0, 3))) &&
      (!q || b.bill_name.includes(q))),
    [kind, decade, q]
  );

  return (
    <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-6">
      <header className="border-b border-ink pb-6">
        <p className="kicker">一覧</p>
        <h1 className="mt-2 text-[28px] md:text-[36px]">採決の一覧</h1>
        <p className="mt-3 max-w-text text-[15px] text-ink-soft leading-relaxed">
          衆議院本会議で行われた記名投票{bills.length}件です。新しい順に並べています。賛成と反対の数は、会議録に載っている投票者の名前を数えたものです。
        </p>
      </header>

      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_12rem]">
        <input className="field" type="search" placeholder="法案名の一部（例：年金、選挙、予算）" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} aria-label="法案名で絞り込む" />
        <select className="field" value={decade} onChange={(e) => { setDecade(e.target.value); setShown(PAGE); }} aria-label="年代">
          <option value="すべて">すべての年代</option>
          {decades.map((d) => <option key={d} value={d}>{d}年代</option>)}
        </select>
      </div>
      <div className="mt-4 flex gap-1 overflow-x-auto border-b border-rule -mx-4 px-4 md:mx-0 md:px-0" role="tablist" aria-label="種類">
        {KINDS.map((k) => (
          <button key={k} role="tab" aria-selected={kind === k} onClick={() => { setKind(k); setShown(PAGE); }} className={`tab -mb-px ${kind === k ? "tab-on" : ""}`}>
            {k}
          </button>
        ))}
      </div>

      <p className="mt-4 text-[12px] text-ink-mute num">{list.length}件</p>
      <ul className="border-t border-ink mt-2">
        {list.slice(0, shown).map((b) => <BillRow key={b.id} bill={b} kind={b.kind} />)}
      </ul>
      {list.length === 0 && <p className="py-12 text-center text-ink-mute text-[14px]">当てはまる採決はありません。言葉を短くすると見つかることがあります。</p>}
      {shown < list.length && (
        <div className="mt-6 text-center">
          <button onClick={() => setShown(shown + PAGE)} className="btn-ghost">さらに{Math.min(PAGE, list.length - shown)}件を表示</button>
        </div>
      )}
    </div>
  );
}
