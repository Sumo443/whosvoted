"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

export type CardData = {
  pref: string; no: number; key: string; id: string; name: string; reading: string | null;
  kaiha: string; terms: number | null; votes: number; runner: string | null; runnerParty: string | null; diff: number;
  yea: number; nay: number; total: number; wrote: string | null; wroteDate: string;
};

const n = (x: number) => x.toLocaleString("ja-JP");
const jd = (s: string) => { const [y, m, d] = s.split("-").map(Number); return `${y}年${m}月${d}日`; };

export default function MineCard({ cards }: { cards: CardData[] }) {
  const prefs = useMemo(() => Array.from(new Set(cards.map((c) => c.pref))), [cards]);
  const [pref, setPref] = useState("東京都");
  const list = cards.filter((c) => c.pref === pref);
  const [no, setNo] = useState(1);
  const card = list.find((c) => c.no === no) ?? list[0];
  const share = card ? `${card.key.replace(/(\d+)$/, " $1区")}の衆議院議員は${card.name}。記名投票では賛成${card.yea}・反対${card.nay}` : "";

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-[16rem_1fr]">
      <div className="space-y-3">
        <label className="block text-[12px] text-ink-mute">都道府県
          <select className="field mt-1 w-full" value={pref} onChange={(e) => { setPref(e.target.value); setNo(1); }}>
            {prefs.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label className="block text-[12px] text-ink-mute">選挙区
          <select className="field mt-1 w-full" value={card?.no} onChange={(e) => setNo(Number(e.target.value))}>
            {list.map((c) => <option key={c.no} value={c.no}>{c.no}区　{c.name}</option>)}
          </select>
        </label>
      </div>

      {card && (
        <div>
          {/* 木札をかたどったカード */}
          <figure className="relative bg-sheet border border-ink max-w-[34rem] shadow-[6px_6px_0_#1A1A1A]">
            <div className="absolute left-1/2 -translate-x-1/2 -top-3 w-6 h-6 rounded-full border border-ink bg-paper" aria-hidden />
            <div className="px-6 md:px-8 pt-8 pb-6">
              <p className="kicker">{card.key.replace(/(\d+)$/, " 第$1区")}　衆議院議員</p>
              <p className="mt-3 font-serif text-[40px] md:text-[48px] leading-none">{card.name}</p>
              <p className="mt-2 text-[13px] text-ink-mute">{card.reading}　{card.kaiha}{card.terms ? `　当選${card.terms}回` : ""}</p>

              <dl className="mt-6 grid grid-cols-2 gap-px bg-rule border border-rule text-[13px]">
                <div className="bg-sheet p-3">
                  <dt className="text-ink-mute text-[11px]">2026年の総選挙</dt>
                  <dd className="mt-1"><span className="num font-serif text-[22px]">{n(card.votes)}</span>票</dd>
                  <dd className="text-[11px] text-ink-soft">次点{card.runner ? `の${card.runner}` : ""}に <span className="num">{n(card.diff)}</span>票差</dd>
                </div>
                <div className="bg-sheet p-3">
                  <dt className="text-ink-mute text-[11px]">首相指名で書いた名前（{jd(card.wroteDate)}）</dt>
                  <dd className="mt-1 font-serif text-[20px]">{card.wrote ?? "—"}</dd>
                </div>
                <div className="bg-sheet p-3 col-span-2">
                  <dt className="text-ink-mute text-[11px]">本会議の記名投票（このサイトの記録 {card.total}件）</dt>
                  <dd className="mt-2 flex items-center gap-3">
                    <span className="num">賛成 {card.yea}</span>
                    <span className="flex-1 h-3 border border-ink flex">
                      <span className="h-full bg-yea" style={{ width: `${(card.yea / Math.max(1, card.total)) * 100}%` }} />
                      <span className="h-full bg-nay flex-1" />
                    </span>
                    <span className="num text-nay">反対 {card.nay}</span>
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-[11px] text-ink-mute">whosvoted.com　出典：総務省・衆議院・国会会議録</p>
            </div>
          </figure>
          <div className="mt-5 flex flex-wrap gap-3 text-[14px]">
            <Link href={`/member/${card.id}/`} className="btn">この議員の記録をくわしく見る</Link>
            <a className="btn-ghost" target="_blank" rel="noopener noreferrer"
              href={`https://x.com/intent/post?text=${encodeURIComponent(share)}&url=${encodeURIComponent("https://whosvoted.com/mine/")}`}>Xで共有する</a>
          </div>
        </div>
      )}
    </div>
  );
}
