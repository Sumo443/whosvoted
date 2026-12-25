import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "記録の誤りの報告、ご意見、取材などのお問い合わせ先です。",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <PageShell kicker="このサイトについて" title="お問い合わせ" lead="記録の誤り、読みにくいところ、取り上げてほしい採決などがあれば、お知らせください。">
      <h2>連絡のしかた</h2>
      {SITE.contactFormUrl ? (
        <p>
          <a href={SITE.contactFormUrl} target="_blank" rel="noopener noreferrer" className="btn no-underline">お問い合わせフォームを開く</a>
        </p>
      ) : (
        <p className="note">［確認用表示］ここに Google フォームへのボタンが入ります。フォームの URL が決まったら設定します。</p>
      )}
      <p>
        X（旧Twitter）の <a href={SITE.operatorX} target="_blank" rel="noopener noreferrer">{SITE.operatorXLabel}</a> へのメッセージでも受け付けています。
      </p>

      <h2>誤りを知らせていただくとき</h2>
      <p>次のことを書いていただけると、確認が早くなります。</p>
      <ul>
        <li>ページの URL（採決や議員のページ）</li>
        <li>どこが、どう違っているか</li>
        <li>根拠になる記録（会議録の該当部分など）があれば、その場所</li>
      </ul>
      <p>
        確認して誤りだとわかったものは直し、必要に応じて<Link href="/guide/data-sources/">データの集め方と限界</Link>に記録します。お返事には数日いただくことがあります。
      </p>

      <h2>お受けしていないもの</h2>
      <p>
        特定の議員や政党の評価を変えてほしいというご依頼、営業や広告掲載のご案内にはお応えしていません。
      </p>
    </PageShell>
  );
}
