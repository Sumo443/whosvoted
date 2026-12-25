import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { KAIHA, KAIHA_AS_OF, KAIHA_SOURCE, KAIHA_VACANCY } from "@/lib/kaiha";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "衆議院の会派と所属議員の一覧（無所属を含む）",
  description: "衆議院の会派ごとの所属議員数と、議員の名前の一覧。無所属の議員も載せています。衆議院が公表している「会派名及び会派別所属議員数」をもとにしています。",
  alternates: { canonical: "/kaiha/" },
};

export default function KaihaIndex() {
  const total = KAIHA.reduce((a, k) => a + k.count, 0);
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "会派の一覧", path: "/kaiha/" }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">衆議院　{formatDate(KAIHA_AS_OF)}現在</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">衆議院の会派と所属議員</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">
          会派は、国会の中で一緒に活動する議員のまとまりです。政党と同じ名前のことが多いですが、同じではありません。委員会の委員は、各会派の所属議員数の比率に応じて割り当てられます（国会法46条）。どの会派にも属さない議員は「無所属」として数えられます。
        </p>
      </header>

      <table className="mt-8 w-full max-w-2xl text-[15px] border-t border-ink">
        <thead>
          <tr className="text-left text-[12px] text-ink-mute border-b border-rule">
            <th className="py-2 pr-3 font-normal">会派</th>
            <th className="py-2 pr-3 font-normal text-right">議員数</th>
            <th className="py-2 pr-3 font-normal text-right">うち女性</th>
          </tr>
        </thead>
        <tbody>
          {KAIHA.map((k) => (
            <tr key={k.id} className="border-b border-rule">
              <td className="py-3 pr-3"><Link href={`/kaiha/${k.id}/`} className="link">{k.name}</Link></td>
              <td className="py-3 pr-3 num text-right">{k.count}</td>
              <td className="py-3 pr-3 num text-right text-ink-soft">{k.women}</td>
            </tr>
          ))}
          <tr className="border-b border-rule text-ink-mute">
            <td className="py-3 pr-3">欠員</td>
            <td className="py-3 pr-3 num text-right">{KAIHA_VACANCY}</td>
            <td />
          </tr>
          <tr className="border-b border-ink">
            <td className="py-3 pr-3">計</td>
            <td className="py-3 pr-3 num text-right">{total + KAIHA_VACANCY}</td>
            <td className="py-3 pr-3 num text-right text-ink-soft">{KAIHA.reduce((a, k) => a + k.women, 0)}</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-6 text-[14px]"><Link href="/map/" className="link">小選挙区の地図で見る</Link></p>
      <p className="mt-4 text-[12px] text-ink-mute">
        出典：<a href={KAIHA_SOURCE} target="_blank" rel="noopener noreferrer" className="link">衆議院「会派名及び会派別所属議員数」</a>（{formatDate(KAIHA_AS_OF)}現在）、<a href="https://laws.e-gov.go.jp/law/322AC1000000079" target="_blank" rel="noopener noreferrer" className="link">e-Gov法令検索「国会法」</a>。会派の名前と所属は変わることがあります。
      </p>
    </article>
  );
}
