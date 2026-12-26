import type { Metadata } from "next";
import Link from "next/link";
import NewsList from "@/components/NewsList";
import { NEWS } from "@/content/news";
import status from "@/content/data-status.json";
import { getBills, formatDate } from "@/lib/data-loader";

export const metadata: Metadata = {
  title: "お知らせ　新しい機能とデータの更新",
  description: "WHO VOTED の新しい機能、データの更新、記述の訂正のお知らせです。",
  alternates: { canonical: "/news/" },
};

export default function NewsPage() {
  const last = getBills()[0].date;
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地"><Link href="/" className="hover:underline">トップ</Link></nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">お知らせ</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">新しい機能と、データの更新</h1>
        <p className="mt-4 text-[14px] text-ink-soft leading-relaxed">
          記名投票の記録は、{formatDate(last)}の採決までです。{formatDate(status.checked_through)}に会議録を確かめ、その後の本会議で記名投票がないことを確認しています。
        </p>
      </header>
      <div className="mt-6 max-w-3xl"><NewsList items={NEWS} /></div>
    </article>
  );
}
