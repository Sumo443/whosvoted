import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/content/guides";

export const metadata: Metadata = {
  title: "記録の読み方",
  description: "記名投票のしくみ、件数が少ないわけ、内閣不信任決議案の歴史、「造反」の数え方、データの限界など、記録を正しく読むための解説です。",
  alternates: { canonical: "/guide/" },
};

export default function GuideIndex() {
  return (
    <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-6">
      <header className="border-b border-ink pb-6">
        <p className="kicker">解説</p>
        <h1 className="mt-2 text-[28px] md:text-[36px]">記録の読み方</h1>
        <p className="mt-3 max-w-text text-[15px] text-ink-soft leading-relaxed">
          数字だけを見ると、思い違いをしやすい記録です。記名投票がどんな場面で行われるのか、何がわかって何がわからないのかを、このサイトのデータを使って説明します。
        </p>
      </header>
      <ol>
        {GUIDES.map((g, i) => (
          <li key={g.slug} className="row">
            <Link href={`/guide/${g.slug}/`} className="group grid grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1fr] py-6">
              <span className="num font-serif text-[20px] text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-serif text-[19px] md:text-[21px] leading-snug group-hover:underline">{g.title}</span>
                <span className="block mt-2 text-[14px] text-ink-soft leading-relaxed max-w-text">{g.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
