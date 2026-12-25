import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { SHIMEI, memberIdByName } from "@/lib/shimei";
import { kaihaOf } from "@/lib/kaiha";

export const metadata: Metadata = {
  title: "首相指名の年表　議員は誰の名前を書いてきたか",
  description: "今の衆議院議員が、2000年以降の首相指名選挙で投票用紙に書いてきた名前を年表にしました。党や会派を移った議員は、書く名前の移り変わりがひと目でわかります。",
  alternates: { canonical: "/shimei/nenpyo/" },
};

type Cell = { date: string; wrote: string };

export default function Nenpyo() {
  const dates = [...SHIMEI].reverse(); // 古い順
  const hist = new Map<string, Cell[]>();
  for (const s of dates) {
    const r = s.rounds[0]; // 1回目の投票
    for (const g of r.groups) for (const v of g.voters) {
      if (!memberIdByName(v) || !kaihaOf(v)) continue;
      if (!hist.has(v)) hist.set(v, []);
      hist.get(v)!.push({ date: s.date, wrote: g.label });
    }
  }
  const rows = Array.from(hist.entries())
    .map(([name, cells]) => ({ name, cells, kinds: new Set(cells.map((c) => c.wrote)).size }))
    .filter((r) => r.cells.length >= 3)
    .sort((a, b) => b.kinds - a.kinds || b.cells.length - a.cells.length);

  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "首相指名選挙", path: "/shimei/" }, { name: "首相指名の年表", path: "/shimei/nenpyo/" }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-2">/</span>
        <Link href="/shimei/" className="hover:underline">首相指名選挙</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">首相指名選挙　2000年〜2026年</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">議員は、首相指名で誰の名前を書いてきたか</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">
          首相指名は記名投票なので、議員一人ひとりが書いた名前が会議録に残ります。今の衆議院議員のうち、2000年以降に3回以上投票した{rows.length}人について、書いた名前を古い順に並べました。名前が前の回から変わったところに印をつけています。
        </p>
        <p className="mt-3 text-[13px] text-ink-mute leading-relaxed">
          各党の党首は、ふつう自分の名前を書きます。また、首相指名では多くの議員が所属する党の党首に投票します。書く名前が変わる理由の多くは、党首の交代か、所属する党の変更です。決選投票のある回は、1回目の投票を使っています。
        </p>
      </header>

      <ol className="mt-8">
        {rows.map((r) => (
          <li key={r.name} className="border-b border-rule py-3 grid md:grid-cols-[11rem_1fr] gap-x-6 gap-y-1">
            <div>
              <Link href={`/member/${memberIdByName(r.name)}/`} className="font-serif text-[16px] hover:underline">{r.name}</Link>
              <span className="block text-[11px] text-ink-mute">{kaihaOf(r.name)?.name}　<span className="num">{r.kinds}</span>人の名前</span>
            </div>
            <ol className="flex flex-wrap gap-x-1 gap-y-1 text-[12px] leading-snug">
              {r.cells.map((c, i) => {
                const changed = i > 0 && r.cells[i - 1].wrote !== c.wrote;
                return (
                  <li key={c.date} className={`px-1.5 py-0.5 border ${changed ? "border-ink bg-sheet" : "border-rule text-ink-soft"}`}>
                    <span className="num text-ink-mute mr-1">{c.date.slice(2, 4)}</span>{c.wrote}
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-[12px] text-ink-mute">左の数字は年（下2けた）。出典：国会会議録検索システム（各回の会議録は<Link href="/shimei/" className="link">首相指名選挙の一覧</Link>から）。</p>
    </article>
  );
}
