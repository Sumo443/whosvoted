import Link from "next/link";
import Wordmark from "./Wordmark";
import billsData from "@/data/bills.json";
import status from "@/content/data-status.json";
import { SITE } from "@/lib/site";

function jp(iso: string) {
  const [y, m, d] = iso.split("-").map((s) => parseInt(s, 10));
  return `${y}年${m}月${d}日`;
}

export default function Footer() {
  const latest = (billsData as { date: string }[]).reduce((a, b) => (b.date > a ? b.date : a), "0000-00-00");
  return (
    <footer className="mt-24 border-t border-ink bg-paper">
      <div className="mx-auto max-w-page px-4 md:px-6 py-10 grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Wordmark small />
          <p className="mt-3 text-[13px] leading-relaxed text-ink-soft max-w-sm">
            衆議院の本会議で行われた記名投票を、議員一人ひとりの賛否まで記録しています。出典は国立国会図書館「国会会議録検索システム」です。
          </p>
          <dl className="mt-5 text-[12px] text-ink-soft grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 num">
            <dt className="text-ink-mute">最新の記名投票</dt>
            <dd>{jp(latest)}</dd>
            <dt className="text-ink-mute">会議録を確認した日</dt>
            <dd>{jp(status.checked_through)}</dd>
          </dl>
        </div>
        <div>
          <p className="kicker mb-3">調べる</p>
          <ul className="space-y-2 text-[14px]">
            <li><Link href="/bills/" className="hover:underline">採決の一覧</Link></li>
            <li><Link href="/members/" className="hover:underline">議員の一覧</Link></li>
            <li><Link href="/guide/" className="hover:underline">記録の読み方</Link></li>
            <li><Link href="/oshi-giin/" className="hover:underline">推し議員診断</Link></li>
            <li><Link href="/oshi-seito/" className="hover:underline">推し政党診断</Link></li>
            <li><Link href="/news/" className="hover:underline">お知らせ</Link></li>
          </ul>
        </div>
        <div>
          <p className="kicker mb-3">このサイトについて</p>
          <ul className="space-y-2 text-[14px]">
            <li><Link href="/about/" className="hover:underline">運営者とサイトの目的</Link></li>
            <li><Link href="/guide/data-sources/" className="hover:underline">データの集め方と限界</Link></li>
            <li><Link href="/privacy/" className="hover:underline">プライバシーポリシー</Link></li>
            <li><Link href="/disclaimer/" className="hover:underline">免責事項</Link></li>
            <li><Link href="/contact/" className="hover:underline">お問い合わせ</Link></li>
            <li><a href={SITE.operatorX} target="_blank" rel="noopener noreferrer" className="hover:underline">X {SITE.operatorXLabel}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rule">
        <p className="mx-auto max-w-page px-4 md:px-6 py-4 text-[11px] text-ink-mute">
          © {new Date().getFullYear()} WHO VOTED　国や政党とは関係のない、個人が運営するサイトです。
        </p>
      </div>
    </footer>
  );
}
