import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { SENKYO, margin, fmt } from "@/lib/senkyo";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "2026年衆院選　小選挙区の得票と票差（289選挙区）",
  description: "2026年2月8日の衆議院総選挙の小選挙区289すべてについて、当選者と次点の得票数、票差を一覧にしました。接戦だった選挙区、大差だった選挙区もわかります。出典は総務省の速報結果。",
  alternates: { canonical: "/senkyo/" },
};

function Row({ d }: { d: (typeof SENKYO.districts)[number] }) {
  const [a, b] = d.cands;
  const m = margin(d);
  return (
    <tr className="border-b border-rule align-top">
      <td className="py-2 pr-3 whitespace-nowrap">{d.key.replace(/(\d+)$/, " $1区")}</td>
      <td className="py-2 pr-3">
        {a.id ? <Link href={`/member/${a.id}/`} className="hover:underline">{a.name}</Link> : a.name}
        <span className="block text-[11px] text-ink-mute">{a.party}</span>
      </td>
      <td className="py-2 pr-3 num text-right">{fmt(a.votes)}</td>
      <td className="py-2 pr-3 hidden sm:table-cell">
        {b ? (b.id ? <Link href={`/member/${b.id}/`} className="hover:underline">{b.name}</Link> : b.name) : "—"}
        {b && <span className="block text-[11px] text-ink-mute">{b.party}</span>}
      </td>
      <td className="py-2 pr-3 num text-right hidden sm:table-cell">{b ? fmt(b.votes) : ""}</td>
      <td className="py-2 num text-right">{fmt(m.diff)}<span className="block text-[11px] text-ink-mute">{m.pct.toFixed(1)}ポイント</span></td>
    </tr>
  );
}

function Head() {
  return (
    <thead>
      <tr className="text-left text-[12px] text-ink-mute border-b border-rule">
        <th className="py-2 pr-3 font-normal">選挙区</th>
        <th className="py-2 pr-3 font-normal">当選</th>
        <th className="py-2 pr-3 font-normal text-right">得票</th>
        <th className="py-2 pr-3 font-normal hidden sm:table-cell">次点</th>
        <th className="py-2 pr-3 font-normal text-right hidden sm:table-cell">得票</th>
        <th className="py-2 font-normal text-right">票差</th>
      </tr>
    </thead>
  );
}

export default function SenkyoPage() {
  const ds = SENKYO.districts;
  const close = [...ds].sort((a, b) => margin(a).pct - margin(b).pct).slice(0, 15);
  const prefs: string[] = [];
  for (const d of ds) if (!prefs.includes(d.pref)) prefs.push(d.pref);
  const revived = ds.reduce((s, d) => s + d.cands.filter((c) => !c.win && c.id).length, 0);
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "2026年衆院選 小選挙区の結果", path: "/senkyo/" }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-2">/</span>
        <Link href="/map/" className="hover:underline">小選挙区の地図</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">衆議院議員総選挙　{formatDate(SENKYO.election)}　小選挙区</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">289の小選挙区の得票と票差</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">
          各選挙区の当選者と次点の得票数、その差を並べました。票差の下の数字は、有効投票のうち何ポイントの差だったかです。次点の候補者のうち{revived}人は、比例代表で当選して今も衆議院議員です（名前にリンクがある人）。
        </p>
      </header>

      <section className="mt-10">
        <h2 className="text-[20px] font-serif">接戦だった15の選挙区</h2>
        <table className="mt-3 w-full text-[14px] border-t border-ink"><Head /><tbody>{close.map((d) => <Row key={d.key} d={d} />)}</tbody></table>
      </section>

      <section className="mt-12">
        <h2 className="text-[20px] font-serif">都道府県ごとの全選挙区</h2>
        <p className="mt-2 text-[13px] text-ink-soft">
          {prefs.map((p, i) => <span key={p}>{i > 0 && "・"}<a href={`#p-${p}`} className="hover:underline">{p}</a></span>)}
        </p>
        {prefs.map((p) => (
          <div key={p} id={`p-${p}`} className="mt-8">
            <h3 className="text-[16px] border-b border-ink pb-1">{p}</h3>
            <table className="w-full text-[14px]"><Head /><tbody>{ds.filter((d) => d.pref === p).map((d) => <Row key={d.key} d={d} />)}</tbody></table>
          </div>
        ))}
      </section>

      <p className="mt-8 text-[12px] text-ink-mute leading-relaxed">
        出典：総務省「<a href={SENKYO.source} target="_blank" rel="noopener noreferrer" className="link">令和8年2月8日執行 衆議院議員総選挙 速報結果</a>」の
        <a href={SENKYO.pdf} target="_blank" rel="noopener noreferrer" className="link">候補者別得票数（小選挙区）</a>。都道府県ごとの得票の合計が、同じ速報結果の有効投票数と一致することを確かめています。党派は選挙のときの届出です。得票数の小数は、同じ名前の候補者がいるときなどに票を分けた「按分票」によるものです。
      </p>
    </article>
  );
}
