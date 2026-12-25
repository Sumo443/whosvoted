import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { SHIMEI, getShimei, memberIdByName } from "@/lib/shimei";
import { formatDate, eraYear } from "@/lib/format";

interface Props { params: { id: string } }

export function generateStaticParams() {
  return SHIMEI.map((s) => ({ id: s.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = getShimei(params.id);
  if (!s) return { title: "見つかりません" };
  const last = s.rounds[s.rounds.length - 1];
  const top = s.rounds[0].groups.filter((g) => g.candidate).slice(0, 3).map((g) => `${g.label}${g.count}票`).join("、");
  return {
    title: `${formatDate(s.date)}の首相指名選挙　${s.winner}に投票した議員の一覧`,
    description: `${formatDate(s.date)}、衆議院の内閣総理大臣の指名で${s.winner}が${last.groups[0].count}票を得て指名されました（${top}）。どの議員が誰の名前を書いたかを、会議録をもとに全員分載せています。`,
    alternates: { canonical: `/shimei/${s.id}/` },
  };
}

function Names({ list }: { list: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-1 gap-y-1 text-[14px] leading-relaxed">
      {list.map((n, i) => {
        const id = memberIdByName(n);
        return (
          <li key={n + i} className="after:content-['・'] after:text-ink-mute last:after:content-['']">
            {id ? <Link href={`/member/${id}/`} className="hover:underline">{n}</Link> : <span className="text-ink-soft">{n}</span>}
          </li>
        );
      })}
    </ul>
  );
}

export default function ShimeiPage({ params }: Props) {
  const s = getShimei(params.id);
  if (!s) notFound();
  const idx = SHIMEI.findIndex((x) => x.id === s.id);
  const newer = SHIMEI[idx - 1];
  const older = SHIMEI[idx + 1];
  const runoff = s.rounds.length > 1;
  const first = s.rounds[0];
  const last = s.rounds[s.rounds.length - 1];

  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "首相指名選挙", path: "/shimei/" }, { name: formatDate(s.date), path: `/shimei/${s.id}/` }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-2">/</span>
        <Link href="/shimei/" className="hover:underline">首相指名選挙</Link>
      </nav>

      <header className="border-b border-ink pb-6">
        <p className="kicker">内閣総理大臣の指名　{formatDate(s.date)}（{eraYear(s.date)}）　第{s.session}回国会　衆議院本会議</p>
        <h1 className="mt-3 text-[24px] md:text-[32px] leading-[1.45] max-w-4xl">{formatDate(s.date)}の首相指名選挙で、誰が誰に投票したか</h1>
        <p className="mt-4 max-w-text text-[16px] text-ink-soft leading-relaxed">
          {runoff
            ? `1回目の投票では過半数（${first.majority}票）を得た人がなく、上位2人の決選投票で${s.winner}が${last.groups[0].count}票を得て、衆議院で指名されました。`
            : `投票総数${first.total}のうち、${s.winner}が過半数の${first.groups[0].count}票を得て、衆議院で指名されました。`}
        </p>
      </header>

      {s.rounds.map((r, ri) => (
        <section key={ri} className="mt-10">
          <h2 className="text-[20px] font-serif">{runoff ? r.kind : "投票の結果"}</h2>
          <p className="mt-1 text-[13px] text-ink-mute">投票総数 <span className="num">{r.total}</span>　過半数 <span className="num">{r.majority}</span></p>
          <table className="mt-4 w-full max-w-xl text-[14px] border-t border-ink">
            <tbody>
              {r.groups.map((g) => (
                <tr key={g.label} className="border-b border-rule">
                  <td className="py-2 pr-3"><a href={`#r${ri}-${g.label}`} className="hover:underline">{g.label}</a></td>
                  <td className="py-2 num text-right w-16">{g.count}</td>
                  <td className="py-2 pl-3 w-40 hidden sm:table-cell">
                    <span className="block h-2 bg-ink" style={{ width: `${Math.max(1, (g.count / r.total) * 100)}%` }} />
                  </td>
                </tr>
              ))}
              {r.unlisted > 0 && (
                <tr className="border-b border-rule text-ink-mute">
                  <td className="py-2 pr-3">投票者の名前が会議録に載っていない票</td>
                  <td className="py-2 num text-right">{r.unlisted}</td>
                  <td className="hidden sm:table-cell" />
                </tr>
              )}
            </tbody>
          </table>

          <div className="mt-8 space-y-8">
            {r.groups.map((g) => (
              <div key={g.label} id={`r${ri}-${g.label}`}>
                <h3 className="text-[16px] border-b border-rule pb-1 mb-3">
                  {g.candidate ? `${g.label}に投票した議員` : g.label}
                  <span className="num text-ink-mute text-[13px] ml-2">{g.voters.length}人</span>
                </h3>
                <Names list={g.voters} />
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-12 max-w-text text-[14px] text-ink-soft leading-relaxed border-t border-rule pt-6">
        <p>
          名前は、会議録の末尾にある「〇〇君に投票した者の氏名」から読み取っています。リンクのある名前は今の衆議院議員で、その議員のページから記名投票の記録も見られます。
        </p>
        <p className="mt-3">
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">この日の本会議の会議録（国会会議録検索システム）</a>
        </p>
        <p className="mt-6 flex justify-between gap-4">
          {older ? <Link href={`/shimei/${older.id}/`} className="link">← {formatDate(older.date)}（{older.winner}）</Link> : <span />}
          {newer ? <Link href={`/shimei/${newer.id}/`} className="link">{formatDate(newer.date)}（{newer.winner}） →</Link> : <span />}
        </p>
        <p className="mt-4"><Link href="/shimei/" className="link">首相指名選挙の一覧へ</Link></p>
      </section>
    </article>
  );
}
