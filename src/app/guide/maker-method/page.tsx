import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { guideMetadata } from "@/lib/guide-meta";
import { getMakerQuestions, getMembers } from "@/lib/data-loader";
import { SHRINK_K, MIN_COMMON } from "@/lib/maker-score";

export const metadata = guideMetadata("maker-method");

export default function Page() {
  const qs = getMakerQuestions();
  const names = new Set(getMembers().map((m) => m.member_name));
  const rows = qs.map((q) => ({
    year: q.date.slice(0, 4),
    name: q.bill_name,
    now: [...q.yeas, ...q.nays].filter((v) => names.has(v.member_name)).length,
  }));
  return (
    <ArticleShell slug="maker-method">
      <p>
        <Link href="/oshi-giin/">推し議員診断</Link>は、あなたの答えと、今の衆議院議員が実際に入れた票を比べるだけの、単純な仕組みです。どの議員が上に来るかを運営者が調整することはありません。ここでは計算の式と、結果を読むときの注意を説明します。
      </p>

      <h2>取り上げている採決</h2>
      <p>
        賛否が大きく分かれ、テーマがなるべく重ならないように、2000年から2025年までの記名投票を8つ選んでいます。古い採決ほど、今の議員で投票した人が少なくなります。
      </p>
      <table>
        <thead><tr><th>年</th><th>採決</th><th>今の議員で投票した人</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.name}><td className="num">{r.year}</td><td>{r.name}</td><td className="num">{r.now}人</td></tr>)}</tbody>
      </table>

      <h2>1問ごとの近さ</h2>
      <p>
        あなたの答えを、賛成＝＋2、どちらかといえば賛成＝＋1、決められない＝0、どちらかといえば反対＝－1、反対＝－2 という数にします。議員の票は、賛成＝＋2、反対＝－2 とします。そのうえで、1問ごとの近さを次の式で出します。
      </p>
      <blockquote>近さ ＝ 1 －（あなたの数 － 議員の数 の差の大きさ）÷ 4</blockquote>
      <p>
        たとえば議員が賛成していた場合、あなたの答えが「賛成」なら近さは1（100%）、「どちらかといえば賛成」なら0.75、「どちらかといえば反対」なら0.25、「反対」なら0です。「決められない」と飛ばした問いは、計算に入れません。
      </p>

      <h2>一致率と並び順</h2>
      <p>
        一致率は、あなたとその議員の両方に答え（票）がある問いの近さを平均したものです。比べられる問いが{MIN_COMMON}問より少ない議員は、結果に出しません。
      </p>
      <p>
        ただ、比べた問いが3問で一致率100%の議員と、8問で一致率95%の議員では、後者のほうがたしかに近いと言えます。そこで並び順だけは、近さの合計に「0.5を{SHRINK_K}問ぶん」足してから、問いの数に{SHRINK_K}を足した数で割った値で決めています。問いが少ない議員ほど50%の側に引き寄せられ、偶然の一致で上位に来にくくなります。画面に出す一致率は、この調整をしていない元の値です。
      </p>
      <p className="note">
        2026年12月の見直しで、計算を直しました。それまでは議員の票を＋1・－1として計算していたため、「賛成」と答えるより「どちらかといえば賛成」と答えたほうが、賛成した議員との一致率が高く出るという誤りがありました。
      </p>

      <h2>結果を読むときの注意</h2>
      <ul>
        <li>8つの採決は、議員の仕事のごく一部です。一致率が高いことは、考え方の全体が近いことを意味しません。</li>
        <li>多くの議員は会派の方針どおりに投票するので、結果は会派ごとに固まりやすくなります。</li>
        <li>採決のときに議員でなかった人、欠席した人は、その問いでは比べられません。</li>
      </ul>
    </ArticleShell>
  );
}
