import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "WHO VOTEDでの広告配信（Google AdSense）、アクセス解析（Google アナリティクス）、Cookie、アクセス情報、お問い合わせで受け取る情報の扱いについて。",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <PageShell kicker="このサイトについて" title="プライバシーポリシー" updated="2026年12月27日">
      <p>
        WHO VOTED（以下「当サイト」）は、利用する方の情報を次のとおり取り扱います。当サイトには会員登録の仕組みはなく、閲覧のために名前やメールアドレスを入力していただくことはありません。
      </p>

      <h2>広告の配信について</h2>
      <p>
        当サイトは、第三者配信の広告サービス「Google AdSense」を利用しています（または利用する予定です）。
        Google などの第三者配信事業者は、Cookie を使って、利用する方が当サイトや他のサイトに過去にアクセスした情報に基づいて広告を配信します。
      </p>
      <p>
        Google は、広告 Cookie を使うことで、利用する方が当サイトや他のサイトにアクセスした際の情報に基づいて、適切な広告を表示できます。パーソナライズ広告は、<a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google の広告設定</a>で無効にできます。また、<a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a> で、第三者配信事業者の Cookie を無効にすることもできます。
      </p>
      <p>
        Google による情報の扱いについては、<a href="https://policies.google.com/technologies/ads?hl=ja" target="_blank" rel="noopener noreferrer">広告に関する Google のポリシー</a>をご覧ください。
      </p>

      <h2>アクセス情報について</h2>
      <p>
        当サイトはサーバーとして Cloudflare Pages を利用しています。サイトを安全に運営するため、Cloudflare がアクセスした日時、IPアドレス、ブラウザの種類などの記録を一時的に保存することがあります。当サイトがこれらの情報から個人を特定することはありません。
      </p>

      <h2>アクセス解析ツールについて</h2>
      <p>
        当サイトは、どのページがどれくらい読まれているかを知り、サイトを良くするために、Google が提供するアクセス解析ツール「Google アナリティクス」と、Cloudflare が提供する「Cloudflare Web Analytics」を利用しています。
      </p>
      <p>
        Google アナリティクスは Cookie を使って、閲覧したページ、滞在時間、おおまかな地域、使っている端末やブラウザの種類などの情報を集めます。この情報は個人を特定できる形では集められていません。集め方や扱いについては、<a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener noreferrer">Google のサービスを使用するサイトやアプリから収集した情報の Google による使用</a>をご覧ください。ブラウザの設定で Cookie を無効にするか、<a href="https://tools.google.com/dlpage/gaoptout?hl=ja" target="_blank" rel="noopener noreferrer">Google アナリティクス オプトアウト アドオン</a>を使うと、情報の送信を止められます。
      </p>
      <p>
        Cloudflare Web Analytics は Cookie を使わずに、ページの表示回数などを数えます。
      </p>

      <h2>お問い合わせで受け取る情報</h2>
      <p>
        お問い合わせフォーム（Google フォーム）や X のメッセージでお送りいただいた名前・連絡先・内容は、お返事と記録の確認のためだけに使い、法令に基づく場合を除いて第三者に渡すことはありません。
      </p>

      <h2>推し議員診断の答え</h2>
      <p>
        推し議員診断の計算は、すべて閲覧している方のブラウザの中で行われます。答えた内容が当サイトのサーバーに送られたり、保存されたりすることはありません。
      </p>

      <h2>免責事項</h2>
      <p>
        記録の正確さについての考え方は<Link href="/disclaimer/">免責事項</Link>にまとめています。
      </p>

      <h2>このポリシーの変更</h2>
      <p>
        内容を変えるときは、このページを更新し、上の「最終更新」の日付を改めます。
      </p>

      <h2>運営者</h2>
      <p>{SITE.operatorName}（<Link href="/about/">運営者とサイトの目的</Link>）</p>
    </PageShell>
  );
}
