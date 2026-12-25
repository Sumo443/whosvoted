import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { guideMetadata } from "@/lib/guide-meta";
import { getBills, getMembers, formatDate } from "@/lib/data-loader";
import status from "@/content/data-status.json";

export const metadata = guideMetadata("data-sources");

export default function Page() {
  const bills = getBills();
  const latest = bills[0];
  return (
    <ArticleShell slug="data-sources">
      <p>
        このサイトの数字は、すべて公開されている公式の記録から作っています。ここでは、どこから何を取り出し、どう数えているかと、まだ直しきれていない点をまとめます。記録に誤りを見つけたときは、<Link href="/contact/">お問い合わせ</Link>から教えてください。
      </p>

      <h2>使っている記録</h2>
      <table>
        <thead><tr><th>記録</th><th>提供元</th><th>使い方</th></tr></thead>
        <tbody>
          <tr><td><a href="https://kokkai.ndl.go.jp/" target="_blank" rel="noopener noreferrer">国会会議録検索システム</a></td><td>国立国会図書館</td><td>本会議の会議録から、記名投票の結果と投票した議員の名前を読み取る</td></tr>
          <tr><td><a href="https://www.shugiin.go.jp/internet/itdb_annai.nsf/html/statics/shiryo/kaiha_m.htm" target="_blank" rel="noopener noreferrer">会派別所属議員数・議員一覧</a></td><td>衆議院</td><td>今の議員の名前・読み・会派・選挙区・当選回数</td></tr>
        </tbody>
      </table>

      <h2>集め方</h2>
      <ol>
        <li>国会会議録検索システムの検索API（機械で読み取るための窓口）で、衆議院本会議の会議録のうち「記名投票」という言葉を含むものを探します。</li>
        <li>見つかった会議録の本文から、「白票を投じた議員の氏名」「青票を投じた議員の氏名」の部分を読み取り、名前を1人ずつに分けます。</li>
        <li>採決の名前（議案名）と日付ごとにまとめ、賛成と反対の人数を数えます。</li>
        <li>今の議員の一覧と名前で突き合わせて、議員ごとのページを作ります。</li>
      </ol>
      <p>
        いま収録しているのは{bills.length}件、議員は{getMembers().length}人です。最新の記名投票は{formatDate(latest.date)}の「{latest.bill_name}」です。会議録を最後に確認したのは{formatDate(status.checked_through)}で、{formatDate(latest.date)}より後の本会議では記名投票は行われていません。
      </p>

      <h2>わかっている限界と不具合</h2>
      <h3>昔の採決の会派</h3>
      <p>
        会議録には投票した時点の所属が書かれていません。今の会派を昔の採決に当てはめると誤解を招くため、会派ごとの集計は今の任期の採決だけにしています。詳しくは<Link href="/guide/party-line/">「造反」の数え方</Link>に書きました。
      </p>
      <h3>1日に何度も記名投票があった日</h3>
      <p>
        同じ会議録の中で、似た名前の議案が続けて記名投票にかけられた日には、2回分の投票が1件にまとまってしまうことがあります。いま確認できているのは<Link href="/bill/d14027d602ee/">1997年4月24日の臓器移植法案</Link>で、賛成と反対の両方に同じ議員が入っています。このページには注意書きを出しています。
      </p>
      <h3>今は議員でない人</h3>
      <p>
        過去の採決には、今は衆議院議員でない人の名前も並びます。こうした人の個別のページはまだ作っていません。また、会議録の字体（旧字体など）と今の表記が違うと、同じ人だと突き合わせられないことがあります。
      </p>
      <h3>欠席・棄権</h3>
      <p>
        会議録に名前が出るのは、白票か青票を投じた議員だけです。欠席や棄権は記録からはわかりません。
      </p>

      <h2>更新のしかた</h2>
      <p>
        新しい会議録が公開されると、上の手順を運営者の手元で実行し、記名投票があれば追加します。記名投票がなかった場合も、確認した日をこのサイトの下の欄に出しています。国会会議録検索システムに会議録が載るまでには、本会議の日から少し時間がかかります。
      </p>
    </ArticleShell>
  );
}
