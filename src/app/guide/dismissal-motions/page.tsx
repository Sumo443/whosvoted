import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { guideMetadata } from "@/lib/guide-meta";
import { getBills, billKind, formatDate } from "@/lib/data-loader";

export const metadata = guideMetadata("dismissal-motions");

export default function Page() {
  const bills = getBills();
  const chair = bills.filter((b) => billKind(b.bill_name) === "委員長解任決議案");
  const minister = bills.filter((b) => billKind(b.bill_name) === "大臣不信任決議案");
  const passed = [...chair, ...minister].filter((b) => b.yea_count > b.nay_count);
  const budgetDays = new Set(bills.filter((b) => billKind(b.bill_name) === "予算").map((b) => b.date));
  const nearBudget = [...chair, ...minister].filter((b) => {
    const d = new Date(b.date).getTime();
    return Array.from(budgetDays).some((x) => { const t = new Date(x).getTime(); return t - d >= 0 && t - d <= 3 * 86400000; });
  });
  const recentChair = chair.filter((b) => b.date >= "2010");
  return (
    <ArticleShell slug="dismissal-motions">
      <p>
        記名投票の記録を新しい順に眺めると、予算の採決の前後に「〇〇委員長解任決議案」「〇〇大臣不信任決議案」が並んでいることに気づきます。このサイトの記録には、委員長の解任決議案が{chair.length}件、大臣などの不信任決議案が{minister.length}件あります。
      </p>

      <h2>何を求める決議案なのか</h2>
      <p>
        委員長の解任決議案は、衆議院の委員会（予算委員会や財務金融委員会など）の委員長を辞めさせるよう求めるものです。委員長は審議の日程や採決のタイミングを決める立場にあるので、野党は「審議が十分でないのに採決しようとしている」と考えたとき、この決議案を出します。
      </p>
      <p>
        大臣の不信任決議案は、特定の大臣に対して衆議院として信任しないことを示すものです。内閣不信任決議案と違って、可決されても大臣が辞めなければならないという憲法上の決まりはありません。ただ、政治的には重い意味を持ちます。
      </p>

      <h2>予算の採決とセットで出される</h2>
      <p>
        記録の中で、予算の記名投票の3日前から当日までに採決された解任・不信任決議案は{nearBudget.length}件あります。野党は予算の採決を止められないとわかっていても、その前に委員長や大臣への反対をはっきり示すことで、予算のどこに問題があると考えているかを伝えます。
      </p>
      <p>
        2010年以降の委員長解任決議案は{recentChair.length}件です。
      </p>
      <ul>
        {recentChair.map((b) => (
          <li key={b.id}><Link href={`/bill/${b.id}/`}>{formatDate(b.date)}　{b.bill_name}</Link>（賛成{b.yea_count}・反対{b.nay_count}）</li>
        ))}
      </ul>

      <h2>賛成多数となった例</h2>
      <p>このサイトの記録で、解任・不信任決議案が賛成多数となったのは{passed.length}件です。</p>
      <ul>
        {passed.map((b) => (
          <li key={b.id}><Link href={`/bill/${b.id}/`}>{formatDate(b.date)}　{b.bill_name}</Link>（賛成{b.yea_count}・反対{b.nay_count}）</li>
        ))}
      </ul>
      <p>
        1952年11月の池田国務大臣（当時の通商産業大臣、池田勇人）の不信任決議案は、賛成208・反対201で可決されました。会議録の決議案の理由には、池田大臣が前日の本会議で、中小企業者の自殺もやむを得ないとする趣旨の発言を繰り返したことが挙げられています。
      </p>
      <p>
        2025年6月の財務金融委員長の解任決議案は、賛成237・反対221で可決されました。委員長の解任決議案で賛成が上回ったのは、このサイトの記録ではこの1件だけです。
      </p>
      <p className="note">
        1948年の「不信任決議案」は内閣に対するものなので、このサイトでは<Link href="/guide/no-confidence/">内閣不信任決議案</Link>として数えています。上の件数には入っていません。
      </p>
    </ArticleShell>
  );
}
