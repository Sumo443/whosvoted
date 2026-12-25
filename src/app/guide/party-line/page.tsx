import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { guideMetadata } from "@/lib/guide-meta";
import { getBills, getBillDetail, factionBreakdown, dissentMap, formatDate } from "@/lib/data-loader";
import { CURRENT_TERM_FIRST_SESSION } from "@/lib/site";

export const metadata = guideMetadata("party-line");

export default function Page() {
  const current = getBills().filter((b) => b.session_number >= CURRENT_TERM_FIRST_SESSION);
  const dm = dissentMap();
  const rows = current.map((b) => ({ b, n: dm.get(b.id)?.size || 0, names: Array.from(dm.get(b.id) || []) }));
  const sample = current[0] ? getBillDetail(current[0].id) : null;
  const fb = sample ? factionBreakdown(sample) : null;
  return (
    <ArticleShell slug="party-line">
      <p>
        ニュースで「造反」と言うとき、多くは党の決めた方針（党議拘束）と違う投票をしたことを指します。ただ、党が何をどう決めたかは公式の記録には残らないため、記名投票の記録だけから「造反」をそのまま数えることはできません。
      </p>
      <p>
        そこでこのサイトでは、もっと単純で、誰でも同じ結果を出せる数え方をしています。それが<b>「所属する会派の多数と違う票」</b>です。
      </p>

      <h2>数え方</h2>
      <ol>
        <li>1つの採決について、会派ごとに賛成と反対の人数を数えます。</li>
        <li>多いほうをその会派の「多数」とします。賛成と反対が同じ数の会派は数えません。</li>
        <li>多数と違う票を入れた議員に、採決のページと議員のページで「＊」の印を付けます。</li>
        <li>「無所属」は会派ではないので数えません。</li>
      </ol>
      {fb && sample && (
        <p>
          たとえば{formatDate(sample.date)}の「{sample.bill_name}」では、会派ごとの賛否は次のとおりでした。
        </p>
      )}
      {fb && (
        <table>
          <thead><tr><th>会派</th><th>賛成</th><th>反対</th></tr></thead>
          <tbody>{fb.map((r) => <tr key={r.faction}><td>{r.faction}</td><td className="num">{r.yea}</td><td className="num">{r.nay}</td></tr>)}</tbody>
        </table>
      )}

      <h2>今の任期の採決だけで数える理由</h2>
      <p>
        会議録には、議員の名前と賛否は載っていますが、その時点でどの会派にいたかは書かれていません。このサイトの議員の会派は今の所属なので、昔の採決に当てはめると、たとえば当時は別の党にいた議員を今の会派に入れて数えてしまいます。
      </p>
      <p>
        そのため、会派ごとの集計と「＊」の印は、今の衆議院議員の任期（第{CURRENT_TERM_FIRST_SESSION}回国会以降）の採決に限っています。それより前の採決のページでは、会派ごとの表を出していません。当時の所属を一人ずつ確かめる作業が済んだら、順に広げていく予定です。
      </p>

      <h2>今の任期の結果</h2>
      <table>
        <thead><tr><th>採決</th><th>会派の多数と違う票</th></tr></thead>
        <tbody>
          {rows.map(({ b, n, names }) => (
            <tr key={b.id}>
              <td><Link href={`/bill/${b.id}/`}>{formatDate(b.date)}　{b.bill_name}</Link></td>
              <td className="num">{n}人{names.length > 0 && `（${names.join("、")}）`}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>この数え方でわからないこと</h2>
      <ul>
        <li>党が自主投票にした採決（臓器移植法など）では、会派の中で票が割れても「造反」ではありません。それでも数の上では「多数と違う票」になります。</li>
        <li>会派の方針に反対して、本会議を欠席したり投票しなかったりした議員は、記録に名前が出ないので数えられません。実際には、こちらのほうがよくある抗議の形です。</li>
        <li>会派が2つ以上の党でできている場合、党ごとの方針の違いは区別できません。</li>
      </ul>
      <p>
        印は「この議員は党に逆らった」という評価ではなく、「会派の中で少数の側に入った」という事実だけを示しています。理由は会議録の討論や、議員本人の説明で確かめてください。
      </p>
    </ArticleShell>
  );
}
