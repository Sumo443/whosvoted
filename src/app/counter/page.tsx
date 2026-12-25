import type { Metadata } from "next";
import Link from "next/link";
import { getBills } from "@/lib/data-loader";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "最後の記名投票から何日たったか",
  description: "衆議院本会議で、議員一人ひとりの賛否が記録に残る「記名投票」が最後に行われた日と、そこから何日たったかを、会議録で確かめて載せています。",
  alternates: { canonical: "/counter/" },
};

// 会議録で確かめた最新の本会議（data-status と同じ確認作業による）
const CHECKED_MEETING = "2026-12-11";
const CHECKED_MEETINGS_SINCE = 41;

export default function Counter() {
  const last = getBills().map((b) => b.date).sort().pop()!;
  const days = Math.round((Date.parse(CHECKED_MEETING) - Date.parse(last)) / 86400000);
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-16">
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
      </nav>
      <section className="border-y border-ink py-12 md:py-16 text-center">
        <p className="kicker">衆議院本会議　記名投票</p>
        <h1 className="mt-6 font-serif leading-none">
          <span className="block text-[15px] md:text-[17px] text-ink-soft">最後の記名投票から</span>
          <span className="num block text-[120px] md:text-[200px] tracking-tight">{days}</span>
          <span className="block text-[15px] md:text-[17px] text-ink-soft">日、誰がどう投票したかが残る採決がない</span>
        </h1>
        <p className="mt-8 text-[13px] text-ink-mute num">
          最後の記名投票 {formatDate(last)}　→　確認した最新の本会議 {formatDate(CHECKED_MEETING)}（その間の本会議 {CHECKED_MEETINGS_SINCE}回）
        </p>
      </section>
      <div className="article max-w-text mx-auto mt-10">
        <p>
          本会議の採決のほとんどは、起立や「異議なし」で決まります。その場合、会議録には「賛成多数」などとしか残らず、どの議員が賛成したかはわかりません。議員一人ひとりの賛否が会議録に残るのは、記名投票が行われたときだけです。
        </p>
        <p>
          衆議院では{formatDate(last)}の本会議のあと、{formatDate(CHECKED_MEETING)}までに開かれた{CHECKED_MEETINGS_SINCE}回の本会議で、記名投票は一度も行われていません。このサイトでは、国会会議録検索システムで各回の会議録を確かめています。
        </p>
        <p>
          <Link href="/guide/why-few/">記名投票が年に数回しかないわけ</Link>　／　<Link href="/bills/">これまでの記名投票の一覧</Link>
        </p>
      </div>
    </article>
  );
}
