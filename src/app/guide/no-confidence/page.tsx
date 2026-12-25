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
        4件とも、内閣は総辞職ではなく解散を選びました。衆議院の資料では、憲法69条による解散はこの4回です。
      </p>
      <ul>
        <li><b>1948年（吉田内閣）</b>　可決された日に解散。衆議院の資料では「なれあい解散」と記されています。</li>
        <li><b>1953年（吉田内閣）</b>　趣旨の説明では、首相の予算委員会での発言が懲罰委員会に付されたことが挙げられています。可決された日に解散。</li>
        <li><b>1980年（大平内閣）</b>　投票した議員は430人で、同じ年の予算の採決（504人）より70人以上少ない採決でした。5月19日に解散。</li>
        <li><b>1993年（宮澤内閣）</b>　趣旨の説明では、政治改革の実現を放棄したことが第一の理由とされています。可決された日に解散。</li>
      </ul>

      <h2>否決された{list.length - passed.length}件</h2>
      <p>
        ほかの{list.length - passed.length}件はすべて反対多数で否決されています。賛成と反対の差は平均で{avg}票です。否決された決議案でも、趣旨の説明や討論は会議録に残ります。各採決のページから、どんな理由で出されたかを原文で読めます。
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
          <h2>出典</h2>
      <ul>
          <li><a href="https://www.shugiin.go.jp/internet/itdb_kenpou.nsf/html/kenpou/shukenshi104.pdf/$File/shukenshi104.pdf" target="_blank" rel="noopener noreferrer">衆議院憲法審査会事務局「衆議院の解散」</a></li>
      </ul>
    </ArticleShell>
  );
}
