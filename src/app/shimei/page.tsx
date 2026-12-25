import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { SHIMEI } from "@/lib/shimei";
import { formatDate, eraYear } from "@/lib/format";

export const metadata: Metadata = {
  title: "首相指名選挙で、どの議員が誰に投票したか（衆議院）",
  description: "衆議院の内閣総理大臣の指名（首班指名）で、議員一人ひとりが誰の名前を書いたか。2000年以降の21回分を、会議録の「投票した者の氏名」からまとめています。",
  alternates: { canonical: "/shimei/" },
};

export default function ShimeiIndex() {
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "首相指名選挙", path: "/shimei/" }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">内閣総理大臣の指名　衆議院本会議</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">首相指名選挙で、どの議員が誰に投票したか</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">
          首相は、国会議員の中から国会の議決で指名されます（憲法67条）。衆議院では記名投票で行われ、議員は投票用紙に指名したい人の名前と自分の名前を書きます。会議録には「〇〇君に投票した者の氏名」として、全員の投票先が載ります。
        </p>
      </header>

      <div className="max-w-text mt-8 article">
        <p>
          このページでは、2000年以降に衆議院で行われた{SHIMEI.length}回の首相指名をまとめています。どの回も、名前のわかる票の数が、会議録に書かれた各人の得票数と一致することを確かめています。投票総数との差は、投票者の名前が書かれていなかった票など、会議録に投票者の名前が載っていない票です。
        </p>
        <p>
          過半数を得た人がいないときは、上位2人で決選投票を行います。衆議院と参議院で違う人を指名したときは、両院協議会を開き、それでも一致しなければ衆議院の指名が国会の指名になります（憲法67条2項）。ここに載せているのは衆議院の投票だけです。
        </p>
      </div>

      <table className="mt-8 w-full text-[14px] border-t border-ink">
        <thead>
          <tr className="text-left text-[12px] text-ink-mute border-b border-rule">
            <th className="py-2 pr-3 font-normal">日付</th>
            <th className="py-2 pr-3 font-normal">衆議院で指名された人</th>
            <th className="py-2 pr-3 font-normal text-right">得票</th>
            <th className="py-2 pr-3 font-normal hidden md:table-cell">2位</th>
          </tr>
        </thead>
        <tbody>
          {SHIMEI.map((s) => {
            const last = s.rounds[s.rounds.length - 1];
            const [a, b] = last.groups;
            return (
              <tr key={s.id} className="border-b border-rule">
                <td className="py-3 pr-3 num whitespace-nowrap align-top">
                  <Link href={`/shimei/${s.id}/`} className="link">{formatDate(s.date)}</Link>
                  <span className="block text-[12px] text-ink-mute">{eraYear(s.date)}・第{s.session}回国会</span>
                </td>
                <td className="py-3 pr-3 align-top">
                  <Link href={`/shimei/${s.id}/`} className="font-serif text-[16px] hover:underline">{s.winner}</Link>
                  {s.rounds.length > 1 && <span className="ml-2 text-[12px] text-seal">決選投票</span>}
                </td>
                <td className="py-3 pr-3 num text-right align-top">{a.count}<span className="text-ink-mute">／{last.total}</span></td>
                <td className="py-3 pr-3 align-top hidden md:table-cell text-ink-soft">{b?.label}（<span className="num">{b?.count}</span>）</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-4 text-[12px] text-ink-mute">出典：国会会議録検索システム（各回のページに会議録へのリンクがあります）、<a href="https://laws.e-gov.go.jp/law/321CONSTITUTION" target="_blank" rel="noopener noreferrer" className="link">e-Gov法令検索「日本国憲法」</a>。</p>
    </article>
  );
}
