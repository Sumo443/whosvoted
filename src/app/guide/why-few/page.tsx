import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import DecadeChart from "@/components/DecadeChart";
import { guideMetadata } from "@/lib/guide-meta";
import { getBills, billKind } from "@/lib/data-loader";

export const metadata = guideMetadata("why-few");

export default function Page() {
  const bills = getBills();
  const byYear = new Map<string, number>();
  for (const b of bills) byYear.set(b.date.slice(0, 4), (byYear.get(b.date.slice(0, 4)) || 0) + 1);
  const top = Array.from(byYear.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const decades = new Map<string, number>();
  for (const b of bills) decades.set(`${b.date.slice(0, 3)}0年代`, (decades.get(`${b.date.slice(0, 3)}0年代`) || 0) + 1);
  const recent = bills.filter((b) => b.date >= "2000");
  const recentYears = new Set(recent.map((b) => b.date.slice(0, 4))).size;
  const proc60 = bills.filter((b) => b.date.startsWith("196") && billKind(b.bill_name) === "動議・議事手続").length;
  const all60 = bills.filter((b) => b.date.startsWith("196")).length;
  const kinds2000 = new Map<string, number>();
  for (const b of recent) kinds2000.set(billKind(b.bill_name), (kinds2000.get(billKind(b.bill_name)) || 0) + 1);
  const k = Array.from(kinds2000.entries()).sort((a, b) => b[1] - a[1]);

  return (
    <ArticleShell slug="why-few">
      <p>
        このサイトには、1947年の最初の国会から今までの記名投票が{bills.length}件あります。80年近くで{bills.length}件ですから、平均すると1年に7件ほどです。ほとんどの採決は、異議の有無を確かめる方法や起立で行われ、だれが賛成したかは会議録に残りません。
      </p>

      <h2>年代ごとの数</h2>
      <DecadeChart rows={Array.from(decades.entries()).map(([label, count]) => ({ label, count }))} />
      <p>
        いちばん多い年は{top.map(([y, c]) => `${y}年（${c}件）`).join("、")}です。
        1960年代の{all60}件のうち{proc60}件は、法案そのものではなく、質疑や討論を打ち切る動議、発言の時間を区切る動議、会期の延長といった「議事の進め方」についての採決でした。
      </p>
      <p>
        質疑や討論を打ち切る動議が記名投票にかけられているということは、審議をいつ終えるかそのものが、与野党で争われていたということです。どの法案をめぐる動議だったかは、それぞれの採決のページから会議録の原文で確かめられます。
      </p>

      <h2>2000年以降は年に5件ほど</h2>
      <p>
        2000年以降の{recentYears}年間では{recent.length}件で、1年あたり5件ほどです。内訳は次のとおりです。
      </p>
      <table>
        <thead><tr><th>種類</th><th>件数</th></tr></thead>
        <tbody>{k.map(([name, c]) => <tr key={name}><td>{name}</td><td className="num">{c}</td></tr>)}</tbody>
      </table>
      <p>
        今は、予算と、野党が出す不信任・解任の決議案が中心です。これらは毎年のように出され、与党と野党のどちらに付くかがはっきり分かれるので、記名投票になりやすい案件です。一方で、ふつうの法律案が記名投票になるのは、郵政民営化や臓器移植法のように、国会の外でも大きく議論された法案にほぼ限られます。
      </p>

      <h2>「記録がない」ことの意味</h2>
      <p>
        記名投票が少ないということは、ほとんどの法案について、誰が賛成したかを議員個人の単位では確かめられないということです。会派としての賛否は、衆議院のウェブサイトの「議案の賛否」などで公表されていますが、会派の中で誰が違う行動をとったかまではわかりません。
      </p>
      <p>
        このサイトの記録は、その数少ない「名前の残る採決」を集めたものです。ある議員のページに並ぶ投票は、その議員の仕事の全部ではなく、対立がはっきりした場面での選択の記録だと考えてください。
      </p>
      <p>
        2026年は3月13日に2件の記名投票がありましたが、その後12月11日までの本会議では行われていません。データが止まっているのではなく、記名投票そのものがない状態です。確かめ方は<Link href="/guide/data-sources/">データの集め方と限界</Link>に書いています。
      </p>
    </ArticleShell>
  );
}
