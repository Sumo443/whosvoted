import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import BillRow from "@/components/BillRow";
import DecadeChart from "@/components/DecadeChart";
import { getBills, getMembers, billKind, formatDate } from "@/lib/data-loader";
import { BILL_NOTES } from "@/content/bill-notes";
import { GUIDES } from "@/content/guides";
import { SHIMEI } from "@/lib/shimei";
import status from "@/content/data-status.json";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const bills = getBills();
  const members = getMembers();
  const latest = bills.slice(0, 6);
  const years = bills.map((b) => b.date.slice(0, 4)).sort();
  const decades = new Map<string, number>();
  for (const y of years) {
    const d = `${y.slice(0, 3)}0年代`;
    decades.set(d, (decades.get(d) || 0) + 1);
  }
  const decadeRows = Array.from(decades.entries()).map(([label, count]) => ({ label, count }));
  const featuredIds = ["164e9d1dcb81", "567ef63bc247", "9684c257839e", "945b3477bff1", "06946e28540b", "bce29e72d3fc"];
  const featured = featuredIds.map((id) => bills.find((b) => b.id === id)).filter((b): b is NonNullable<typeof b> => !!b);

  return (
    <div>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebSite", name: "WHO VOTED", url: "https://whosvoted.com/", inLanguage: "ja",
        publisher: { "@type": "Organization", name: "WHO VOTED 編集部", url: "https://whosvoted.com/about/" },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Dataset",
        name: "衆議院本会議の記名投票の記録",
        description: "1947年以降の衆議院本会議の記名投票について、白票（賛成）・青票（反対）を投じた議員の氏名を会議録から読み取ってまとめたデータ。",
        url: "https://whosvoted.com/bills/", inLanguage: "ja", isAccessibleForFree: true,
        creator: { "@type": "Organization", name: "WHO VOTED 編集部", url: "https://whosvoted.com/about/" },
        isBasedOn: "https://kokkai.ndl.go.jp/",
        temporalCoverage: "1947/..",
      }} />
      {/* 冒頭 */}
      <section className="border-b border-ink">
        <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-12 md:pt-16 md:pb-16 grid gap-10 md:grid-cols-[1.25fr_1fr] md:items-end">
          <div>
            <p className="kicker">衆議院本会議　記名投票の記録　1947–{years[years.length - 1]}</p>
            <h1 className="mt-4 text-[25px] leading-[1.55] sm:text-[32px] lg:text-[40px] lg:leading-[1.45]">
              <span className="whitespace-nowrap">衆議院の記名投票を、</span><br />
              <span className="whitespace-nowrap">議員一人ひとりの賛否まで。</span>
            </h1>
            <p className="mt-6 max-w-text text-[15px] md:text-[16px] leading-[1.9] text-ink-soft">
              本会議の採決のほとんどは起立や「異議なし」で決まり、誰が賛成したかは残りません。名前つきで残るのは、議員が白票（賛成）か青票（反対）を投じる記名投票だけです。このサイトは、その記録を会議録から読み取り、採決ごと・議員ごとに見られるようにしています。
            </p>
          </div>
          <div>
            <SearchBar />
            <dl className="mt-6 grid grid-cols-3 border-t border-ink num">
              <div className="pt-3 pr-2"><dt className="text-[11px] text-ink-mute">記名投票</dt><dd className="font-serif text-[26px] leading-tight">{bills.length}<span className="text-[13px] ml-0.5">件</span></dd></div>
              <div className="pt-3 px-2 border-l border-rule"><dt className="text-[11px] text-ink-mute">今の衆議院議員</dt><dd className="font-serif text-[26px] leading-tight">{members.length}<span className="text-[13px] ml-0.5">人</span></dd></div>
              <div className="pt-3 pl-2 border-l border-rule"><dt className="text-[11px] text-ink-mute">最新の記名投票</dt><dd className="text-[13px] leading-tight mt-2">{formatDate(bills[0].date)}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-page px-4 md:px-6">
        {/* 最近の採決 */}
        <section className="mt-12">
          <div className="section-head">
            <h2>最近の記名投票</h2>
            <Link href="/bills/" className="text-[13px] hover:underline">{bills.length}件すべて →</Link>
          </div>
          <ul>{latest.map((b) => <BillRow key={b.id} bill={b} kind={billKind(b.bill_name)} />)}</ul>
          <p className="mt-3 text-[12px] text-ink-mute leading-relaxed">
            {formatDate(bills[0].date)}より後も本会議は開かれていますが、記名投票は行われていません（{formatDate(status.checked_through)}に会議録を確認）。
          </p>
        </section>

        <div className="mt-16 grid gap-12 md:grid-cols-[1.3fr_1fr]">
          {/* 解説つきの採決 */}
          <section>
            <div className="section-head"><h2>背景から読む採決</h2></div>
            <ul>
              {featured.map((b) => (
                <li key={b.id} className="row">
                  <Link href={`/bill/${b.id}/`} className="group block py-4">
                    <span className="num text-[12px] text-ink-mute">{formatDate(b.date)}</span>
                    <span className="block font-serif text-[16px] leading-snug mt-1 group-hover:underline">{b.bill_name}</span>
                    <span className="block text-[14px] text-ink-soft mt-1.5 leading-relaxed">{BILL_NOTES[b.id]?.lead}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* 年代別 */}
          <section>
            <div className="section-head"><h2>年代ごとの件数</h2></div>
            <div className="pt-3"><DecadeChart rows={decadeRows} /></div>
            <p className="mt-3 text-[13px] text-ink-soft leading-relaxed">
              1960年代に多く、2000年代以降は年に数件です。<Link href="/guide/why-few/" className="link">なぜ少ないのか</Link>
            </p>
          </section>
        </div>

        {/* 首相指名 */}
        <section className="mt-16">
          <div className="section-head">
            <h2>首相指名選挙</h2>
            <Link href="/shimei/" className="text-[13px] hover:underline">2000年以降の{SHIMEI.length}回 →</Link>
          </div>
          <p className="mt-3 max-w-text text-[14px] text-ink-soft leading-relaxed">
            首相を選ぶ投票では、議員は自分の名前と指名したい人の名前を書きます。どの議員が誰の名前を書いたかを、全員分まとめています。
          </p>
          <ul className="mt-4 grid sm:grid-cols-2 md:grid-cols-4 gap-x-8">
            {SHIMEI.slice(0, 4).map((x) => (
              <li key={x.id} className="border-b border-rule">
                <Link href={`/shimei/${x.id}/`} className="block py-3 hover:underline">
                  <span className="block num text-[12px] text-ink-mute">{x.date.replace(/-/g, "/")}{x.rounds.length > 1 ? "　決選投票" : ""}</span>
                  <span className="font-serif text-[16px]">{x.winner}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 読み物 */}
        <section className="mt-16">
          <div className="section-head">
            <h2>記録の読み方</h2>
            <Link href="/guide/" className="text-[13px] hover:underline">すべて →</Link>
          </div>
          <ol className="grid md:grid-cols-3 gap-x-8">
            {GUIDES.slice(0, 6).map((g, i) => (
              <li key={g.slug} className="row">
                <Link href={`/guide/${g.slug}/`} className="group grid grid-cols-[1.75rem_1fr] py-4">
                  <span className="num font-serif text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-[15px] leading-snug group-hover:underline">{g.title}</span>
                    <span className="block text-[13px] text-ink-soft mt-1 leading-relaxed">{g.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* メーカー */}
        <section className="mt-16 border border-ink bg-sheet p-6 md:p-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="kicker">推し議員メーカー</p>
            <h2 className="text-[20px] md:text-[24px] mt-2">8つの採決に、あなたならどう投票したか。</h2>
            <p className="mt-2 text-[14px] text-ink-soft leading-relaxed max-w-text">
              実際に記名投票が行われた採決について答えると、同じ票を入れた議員を、一致した割合の順に並べます。
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <Link href="/maker/" className="btn">答えてみる</Link>
            <Link href="/guide/maker-method/" className="text-[12px] text-ink-mute hover:underline">計算のしかた</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
