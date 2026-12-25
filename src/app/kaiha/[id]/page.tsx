import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { KAIHA, KAIHA_AS_OF, KAIHA_SOURCE, getKaiha } from "@/lib/kaiha";
import { getMembers } from "@/lib/data-loader";
import { SHIMEI } from "@/lib/shimei";
import { formatDate } from "@/lib/format";

interface Props { params: { id: string } }

export function generateStaticParams() {
  return KAIHA.map((k) => ({ id: k.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const k = getKaiha(params.id);
  if (!k) return { title: "見つかりません" };
  const title = k.name === "無所属" ? "衆議院の無所属議員の一覧" : `${k.name}（衆議院の会派）の議員一覧`;
  return {
    title,
    description: `${formatDate(KAIHA_AS_OF)}現在、衆議院の${k.name === "無所属" ? "無所属の議員" : `会派「${k.name}」に所属する議員`}は${k.count}人です。名前・選挙区と、直近の首相指名選挙で誰に投票したかを載せています。`,
    alternates: { canonical: `/kaiha/${k.id}/` },
  };
}

export default function KaihaPage({ params }: Props) {
  const k = getKaiha(params.id);
  if (!k) notFound();
  const all = new Map(getMembers().map((m) => [m.member_name, m]));
  const rows = k.members
    .map((n) => all.get(n)!)
    .filter(Boolean)
    .sort((a, b) => (a.reading || a.member_name).localeCompare(b.reading || b.member_name, "ja"));

  // 直近の首相指名で、この会派の議員が誰に投票したか
  const latest = SHIMEI[0];
  const lastRound = latest.rounds[latest.rounds.length - 1];
  const wroteBy = new Map<string, string>();
  for (const g of lastRound.groups) for (const v of g.voters) wroteBy.set(v, g.label);
  const tally = new Map<string, number>();
  for (const m of rows) {
    const w = wroteBy.get(m.member_name) ?? "記録なし";
    tally.set(w, (tally.get(w) || 0) + 1);
  }
  const tallyRows = Array.from(tally.entries()).sort((a, b) => b[1] - a[1]);
  const title = k.name === "無所属" ? "衆議院の無所属議員" : `${k.name}の議員`;

  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "会派の一覧", path: "/kaiha/" }, { name: k.name, path: `/kaiha/${k.id}/` }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-2">/</span>
        <Link href="/kaiha/" className="hover:underline">会派の一覧</Link>
      </nav>
      <header className="border-b border-ink pb-6">
        <p className="kicker">衆議院の会派　{formatDate(KAIHA_AS_OF)}現在</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">{title}<span className="num ml-3 text-ink-mute text-[20px]">{k.count}人</span></h1>
        <p className="mt-4 max-w-text text-[15px] text-ink-soft leading-relaxed">
          {k.name === "無所属"
            ? `どの会派にも属していない衆議院議員は${k.count}人です。`
            : `会派「${k.name}」に所属する衆議院議員は${k.count}人（うち女性${k.women}人）です。`}
          名前を選ぶと、その議員の記名投票の記録が見られます。
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-[1fr_20rem] mt-8">
        <section>
          <h2 className="sr-only">議員の一覧</h2>
          <table className="w-full text-[14px] border-t border-ink">
            <thead>
              <tr className="text-left text-[12px] text-ink-mute border-b border-rule">
                <th className="py-2 pr-3 font-normal">名前</th>
                <th className="py-2 pr-3 font-normal">選挙区</th>
                <th className="py-2 pr-3 font-normal">首相指名で書いた名前（{formatDate(latest.date)}）</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.member_name} className="border-b border-rule">
                  <td className="py-2 pr-3"><Link href={`/member/${m.id}/`} className="hover:underline">{m.member_name}</Link></td>
                  <td className="py-2 pr-3 text-ink-soft">{m.constituency}</td>
                  <td className="py-2 pr-3 text-ink-soft">{wroteBy.get(m.member_name) ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <aside className="md:border-l md:border-rule md:pl-8 space-y-10">
          <section>
            <p className="kicker mb-1">首相指名で書いた名前</p>
            <p className="text-[12px] text-ink-mute mb-3 leading-relaxed">
              {formatDate(latest.date)}の首相指名選挙で、今この会派にいる議員が書いた名前です。その後に会派を移った人も、今の会派で数えています。
            </p>
            <ul className="text-[14px]">
              {tallyRows.map(([w, c]) => (
                <li key={w} className="flex justify-between border-t border-rule py-2"><span>{w}</span><span className="num">{c}</span></li>
              ))}
            </ul>
            <Link href={`/shimei/${latest.id}/`} className="link text-[12px]">この日の投票をくわしく見る</Link>
          </section>
          <section>
            <p className="kicker mb-2">ほかの会派</p>
            <ul className="text-[14px]">
              {KAIHA.filter((x) => x.id !== k.id).map((x) => (
                <li key={x.id} className="border-t border-rule">
                  <Link href={`/kaiha/${x.id}/`} className="flex justify-between py-2 hover:underline"><span>{x.name}</span><span className="num text-ink-mute">{x.count}</span></Link>
                </li>
              ))}
            </ul>
          </section>
          <p className="text-[12px] text-ink-mute leading-relaxed">
            出典：<a href={KAIHA_SOURCE} target="_blank" rel="noopener noreferrer" className="link">衆議院「会派名及び会派別所属議員数」</a>、首相指名は国会会議録検索システム。
          </p>
        </aside>
      </div>
    </article>
  );
}
