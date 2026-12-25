import type { Metadata } from "next";
import Link from "next/link";
import { getMemberDetailById } from "@/lib/data-loader";
import { SENKYO, margin } from "@/lib/senkyo";
import { kaihaOf } from "@/lib/kaiha";
import { SHIMEI } from "@/lib/shimei";
import MineCard, { type CardData } from "./MineCard";

export const metadata: Metadata = {
  title: "地元の議員カード　あなたの選挙区の衆議院議員",
  description: "都道府県と小選挙区を選ぶと、その選挙区の衆議院議員について、選挙での票差、首相指名で書いた名前、記名投票での賛成・反対の数を1枚のカードにまとめて表示します。",
  alternates: { canonical: "/mine/" },
};

export default function MinePage() {
  const latest = SHIMEI[0];
  const wrote = new Map<string, string>();
  for (const g of latest.rounds[latest.rounds.length - 1].groups) for (const v of g.voters) wrote.set(v, g.label);
  const cards: CardData[] = [];
  for (const d of SENKYO.districts) {
    const w = d.cands[0];
    if (!w.id) continue;
    const m = getMemberDetailById(w.id);
    if (!m || !kaihaOf(m.member_name)) continue;
    cards.push({
      pref: d.pref, no: d.no, key: d.key, id: w.id, name: m.member_name, reading: m.reading,
      kaiha: kaihaOf(m.member_name)!.name, terms: m.election_count,
      votes: Math.round(w.votes), runner: d.cands[1]?.name ?? null, runnerParty: d.cands[1]?.party ?? null, diff: Math.round(margin(d).diff),
      yea: m.yea_votes, nay: m.nay_votes, total: m.total_votes,
      wrote: wrote.get(m.member_name) ?? null, wroteDate: latest.date,
    });
  }
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">地元の議員カード</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">あなたの選挙区の議員を、1枚で</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">
          都道府県と選挙区を選んでください。2026年2月の総選挙での票差、直近の首相指名で書いた名前、本会議の記名投票での賛成と反対の数を、1枚のカードにまとめます。
        </p>
      </header>
      <MineCard cards={cards} />
      <p className="mt-8 text-[12px] text-ink-mute leading-relaxed">
        出典：総務省「令和8年2月8日執行 衆議院議員総選挙 速報結果」、衆議院「会派名及び会派別所属議員数」、国会会議録検索システム。比例代表で選ばれた議員は、<Link href="/members/" className="link">議員の一覧</Link>から探せます。
      </p>
    </article>
  );
}
