import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { guideMetadata } from "@/lib/guide-meta";
import { getBills, billKind, formatDate } from "@/lib/data-loader";

export const metadata = guideMetadata("no-confidence");

function cabinet(name: string) {
  const m = name.match(/提出?(.+?)内閣不信任/);
  return m ? `${m[1]}内閣` : name.endsWith("提出不信任決議案") ? "吉田内閣" : "";
}

export default function Page() {
  const list = getBills().filter((b) => billKind(b.bill_name) === "内閣不信任決議案");
  const passed = list.filter((b) => b.yea_count > b.nay_count);
  const margins = list.map((b) => b.nay_count - b.yea_count).filter((x) => x > 0);
  const avg = Math.round(margins.reduce((a, b) => a + b, 0) / margins.length);
  return (
    <ArticleShell slug="no-confidence">
      <p>
        内閣不信任決議案は、衆議院だけが出せる、内閣に対するいちばん重い意思表示です。憲法69条により、可決されると内閣は10日以内に衆議院を解散するか、総辞職しなければなりません。
      </p>
      <p>
        このサイトの記録には、記名投票で採決された内閣不信任決議案が{list.length}件あります。そのうち賛成多数となったのは{passed.length}件だけです。
      </p>

      <h2>賛成多数となった{passed.length}件</h2>
      <table>
        <thead><tr><th>日付</th><th>内閣</th><th>賛成</th><th>反対</th><th>その後</th></tr></thead>
        <tbody>
          {passed.slice().reverse().map((b) => (
            <tr key={b.id}>
              <td className="num whitespace-nowrap"><Link href={`/bill/${b.id}/`}>{formatDate(b.date)}</Link></td>
              <td>{cabinet(b.bill_name)}</td>
              <td className="num">{b.yea_count}</td>
              <td className="num">{b.nay_count}</td>
              <td>衆議院を解散</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        4件とも、内閣は総辞職ではなく解散を選びました。そして4件のうち3件は、与党の一部が賛成に回ったり、本会議を欠席したりしたことで数が逆転しています。
      </p>
      <ul>
        <li><b>1948年（吉田内閣）</b>　少数与党の内閣が解散するため、与野党が話し合って不信任案を可決させました。「なれあい解散」と呼ばれます。</li>
        <li><b>1953年（吉田内閣）</b>　首相の国会での発言をきっかけに与党の一部が同調しました。「バカヤロー解散」です。</li>
        <li><b>1980年（大平内閣）</b>　与党の反主流派が大勢欠席し、賛成が上回りました。解散後、初めての衆参同日選挙になりました。</li>
        <li><b>1993年（宮澤内閣）</b>　政治改革をめぐって与党が割れ、一部が賛成しました。総選挙のあと、自民党は初めて政権を離れました。</li>
      </ul>

      <h2>否決された{list.length - passed.length}件</h2>
      <p>
        ほかの{list.length - passed.length}件はすべて反対多数で否決されています。賛成と反対の差は平均で{avg}票です。与党が衆議院で過半数を持っている限り、不信任案はふつう否決されます。それでも野党が出すのは、内閣への反対をはっきり示し、国会の会期末や重要な法案の採決の前に論点を示すためです。
      </p>
      <p>
        記名投票の記録を見ると、否決された不信任案でも、どの議員が賛成し、どの議員が反対したかがわかります。与党の議員が欠席していたり、野党の中で投票が割れていたりする回は、その時期の政治の動きを知る手がかりになります。
      </p>
      <table>
        <thead><tr><th>日付</th><th>内閣</th><th>賛成</th><th>反対</th></tr></thead>
        <tbody>
          {list.map((b) => (
            <tr key={b.id}>
              <td className="num whitespace-nowrap"><Link href={`/bill/${b.id}/`}>{formatDate(b.date)}</Link></td>
              <td>{cabinet(b.bill_name)}</td>
              <td className="num">{b.yea_count}</td>
              <td className="num">{b.nay_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">
        内閣不信任決議案の中には、記名投票ではなく起立などで採決されたものもあり、それらはこの一覧に入っていません。また、1948年の決議案は会議録上「不信任決議案」とだけ書かれているため、このサイトで内閣不信任決議案として扱うよう手で分類しています。
      </p>
      <p>
        議員ごとに、内閣不信任決議案に何回賛成・反対したかは、各議員のページの「採決の種類ごとの賛否」で見られます。
      </p>
    </ArticleShell>
  );
}
