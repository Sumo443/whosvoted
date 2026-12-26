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
import NewsList from "@/components/NewsList";
import { NEWS } from "@/content/news";
import KeyVisual from "@/components/illust/KeyVisual";
import HowItWorks from "@/components/illust/HowItWorks";
import { MakerArt } from "@/components/illust/Icons";
import { IconBill, IconMember, IconMap, IconShimei } from "@/components/illust/Icons";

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
      {/* 冒頭：キービジュアル */}
      <section className="border-b border-ink overflow-hidden">
        <div className="mx-auto max-w-page px-4 md:px-6 pt-8 pb-10 md:pt-14 md:pb-14 grid gap-6 md:gap-10 md:grid-cols-[1fr_1.05fr] md:items-center">
          <div className="order-2 md:order-1">
            <p className="kicker">衆議院　記名投票の記録　1947–{years[years.length - 1]}</p>
            <h1 className="mt-4 text-[30px] leading-[1.4] sm:text-[38px] lg:text-[48px] lg:leading-[1.3]">
              <span className="whitespace-nowrap">その一票、</span><br />
              <span className="whitespace-nowrap">誰が入れたか。</span>
            </h1>
            <p className="mt-5 max-w-[30rem] text-[15px] md:text-[16px] leading-[1.9] text-ink-soft">
              国会の採決で、議員一人ひとりの賛否が名前つきで残るのは「記名投票」だけです。その記録を会議録から読み取り、法案ごと・議員ごとに調べられるようにしました。
            </p>
            <div className="mt-6 max-w-[30rem]"><SearchBar /></div>
            <p className="mt-3 text-[12px] text-ink-mute">議員の名前や、法案の名前で探せます。</p>
          </div>
          <div className="order-1 md:order-2 -mx-4 md:mx-0">
            <KeyVisual className="w-full h-auto" />
          </div>
        </div>
        <div className="border-t border-rule">
          <dl className="mx-auto max-w-page px-4 md:px-6 grid grid-cols-3 num">
            <div className="py-3 pr-2"><dt className="text-[11px] text-ink-mute">記名投票の記録</dt><dd className="font-serif text-[22px] md:text-[26px] leading-tight">{bills.length}<span className="text-[13px] ml-0.5">件</span></dd></div>
            <div className="py-3 px-3 border-l border-rule"><dt className="text-[11px] text-ink-mute">今の衆議院議員</dt><dd className="font-serif text-[22px] md:text-[26px] leading-tight">{members.length}<span className="text-[13px] ml-0.5">人</span></dd></div>
            <div className="py-3 pl-3 border-l border-rule"><dt className="text-[11px] text-ink-mute">首相指名選挙</dt><dd className="font-serif text-[22px] md:text-[26px] leading-tight">{SHIMEI.length}<span className="text-[13px] ml-0.5">回分</span></dd></div>
          </dl>
        </div>
      </section>

      {/* 推し議員診断：いちばん目立つ入口 */}
      <section className="mx-auto max-w-page px-4 md:px-6 mt-10">
        <Link href="/oshi-giin/" className="group block border-2 border-ink bg-sheet shadow-[6px_6px_0_#1A1A1A] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_#1A1A1A] transition-transform">
          <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center p-6 md:p-8">
            <div>
              <p className="kicker">推し議員診断　約3分</p>
              <p className="mt-2 font-serif text-[24px] md:text-[32px] leading-snug">あなたが議員だったら、どう投票した？</p>
              <p className="mt-2 text-[14px] text-ink-soft leading-relaxed max-w-text">
                実際に記名投票が行われた8つの採決に答えると、今の衆議院議員の中から、あなたと同じ票を入れた人を一致率の順に並べます。結果は画像にして共有できます。
              </p>
              <span className="btn mt-5 inline-block">やってみる</span>
            </div>
            <MakerArt />
          </div>
        </Link>
        <Link href="/oshi-seito/" className="group mt-4 flex flex-wrap items-center justify-between gap-3 border border-ink bg-paper px-6 py-4 hover:bg-sheet">
          <span>
            <span className="kicker block">推し政党診断　約3分</span>
            <span className="font-serif text-[18px] md:text-[20px] group-hover:underline">あの法案、あなたなら賛成？反対？　2026年の12の法案で、近い会派を探す</span>
          </span>
          <span className="text-[14px]">やってみる →</span>
        </Link>
      </section>

      {/* できること */}
      <section className="mx-auto max-w-page px-4 md:px-6 mt-12">
        <div className="section-head"><h2>このサイトでできること</h2></div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-rule border border-rule mt-4">
          {[
            { icon: <IconBill />, href: "/bills/", t: "採決ごとに見る", d: "法案に誰が賛成し、誰が反対したか。1947年からの記名投票を全部。" },
            { icon: <IconMember />, href: "/members/", t: "議員ごとに見る", d: "気になる議員が、これまでどの採決でどちらに投じてきたか。" },
            { icon: <IconMap />, href: "/mine/", t: "地元の議員を知る", d: "選挙区を選ぶと、票差・首相指名・賛否の数が1枚のカードに。" },
            { icon: <IconShimei />, href: "/shimei/", t: "首相指名を見る", d: "首相を選ぶ投票で、どの議員が誰の名前を書いたか。2000年から。" },
          ].map((c) => (
            <li key={c.href} className="bg-paper">
              <Link href={c.href} className="group block p-5 h-full hover:bg-sheet">
                {c.icon}
                <span className="block font-serif text-[17px] mt-3 group-hover:underline">{c.t}</span>
                <span className="block text-[13px] text-ink-soft mt-1.5 leading-relaxed">{c.d}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-ink-soft leading-loose">
          ほかにも：
          {[["/keireki/", "出身大学と経歴"], ["/shimei/nenpyo/", "首相指名の年表"], ["/kaiha/", "会派と所属議員"], ["/map/", "小選挙区の地図"], ["/senkyo/", "選挙区の得票と票差"]].map(([h, t], i) => (
            <span key={h}>{i > 0 && "　／　"}<Link href={h} className="link">{t}</Link></span>
          ))}
        </p>
      </section>

      {/* しくみの図解 */}
      <section className="mx-auto max-w-page px-4 md:px-6 mt-14">
        <div className="section-head">
          <h2>記名投票は、こう行われる</h2>
          <Link href="/guide/roll-call/" className="text-[13px] hover:underline">くわしく →</Link>
        </div>
        <div className="mt-4"><HowItWorks /></div>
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

        {/* お知らせ */}
        <section className="mt-16">
          <div className="section-head">
            <h2>お知らせ</h2>
            <Link href="/news/" className="text-[13px] hover:underline">すべて →</Link>
          </div>
          <p className="mt-3 text-[12px] text-ink-mute leading-relaxed">
            記名投票の記録は{formatDate(bills[0].date)}の採決まで（{formatDate(status.checked_through)}に会議録を確認）。
          </p>
          <div className="mt-2"><NewsList items={NEWS.slice(0, 3)} /></div>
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

      </div>
    </div>
  );
}
