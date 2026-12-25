import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "運営者とサイトの目的",
  description: "WHO VOTEDを誰が、なぜ運営しているか。記録の作り方と、中立のために決めていること。",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <PageShell kicker="このサイトについて" title="運営者とサイトの目的" updated="2026年12月25日">
      <h2>運営者</h2>
      <table>
        <tbody>
          <tr><th className="w-28">サイト名</th><td>WHO VOTED（フー・ボーテッド）</td></tr>
          <tr><th>運営者</th><td>{SITE.operatorName}（個人が運営しています）</td></tr>
          <tr><th>開設</th><td>{SITE.startedAt}</td></tr>
          <tr><th>連絡先</th><td><Link href="/contact/">お問い合わせ</Link>、または X の <a href={SITE.operatorX} target="_blank" rel="noopener noreferrer">{SITE.operatorXLabel}</a></td></tr>
        </tbody>
      </table>
      <p>
        国や政党、議員の事務所、報道機関とは関係のない、個人が運営しているサイトです。特定の政党や議員から依頼や資金を受けて作っているものではありません。
      </p>

      <h2>なぜ作ったか</h2>
      <p>
        選挙の前に「この人は実際に何に賛成してきたのか」を調べようとすると、意外なほど手がかりがありません。衆議院の採決のほとんどは起立で行われるため、議員一人ひとりの賛否は残らないからです。
      </p>
      <p>
        数少ない手がかりが記名投票の記録です。ただ、会議録の中では議員の名前が数百人分つながった文章として載っているだけで、ある議員がこれまでにどう投票してきたかを並べて見るのは大変です。それを誰でも調べられる形にしたいと思い、このサイトを作りました。
      </p>

      <h2>決めていること</h2>
      <ul>
        <li>数字はすべて公式の記録から数え、採決ごとに会議録の原文へのリンクを付けます。</li>
        <li>議員や政党をほめたり、けなしたりする書き方はしません。解説は、何が決まり、なぜ賛否が分かれたかの説明にとどめます。</li>
        <li>賛成と反対の色は、実際の投票札の色（白と青）に合わせ、よい・わるいを感じさせる色を使いません。</li>
        <li>わかっている誤りや限界は隠さず、<Link href="/guide/data-sources/">データの集め方と限界</Link>に書きます。</li>
        <li>誤りの指摘を受けたら、確認して直し、直したことがわかるようにします。</li>
      </ul>

      <h2>広告について</h2>
      <p>
        サイトを続ける費用をまかなうため、今後 Google AdSense による広告を出す予定です。広告の内容が記録や解説に影響することはありません。広告とアクセス解析で使う情報については<Link href="/privacy/">プライバシーポリシー</Link>をご覧ください。
      </p>

      <h2>引用・リンクについて</h2>
      <p>
        リンクはご自由にどうぞ。記事を引用するときは、サイト名と元のページへのリンクを添えてください。引用の範囲を超える転載や、文章・画像を使った二次制作はご遠慮ください。
      </p>
    </PageShell>
  );
}
