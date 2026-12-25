import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import VoteTally from "@/components/VoteTally";
import Hemicycle from "@/components/Hemicycle";
import ShareButton from "@/components/ShareButton";
import {
  getBillDetail, getBills, billKind, factionBreakdown, outcome, formatDate, eraYear,
  dissentMap, isCurrentTerm, KIND_GUIDE,
} from "@/lib/data-loader";
import type { BillMemberEntry } from "@/lib/data-loader";
import { BILL_NOTES } from "@/content/bill-notes";
import { CURRENT_TERM_FIRST_SESSION } from "@/lib/site";
import JsonLd, { breadcrumb } from "@/components/JsonLd";

interface Props { params: { id: string } }

export async function generateStaticParams() {
  return getBills().map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const bill = getBillDetail(params.id);
  if (!bill) return { title: "採決が見つかりません" };
  const res = outcome(bill.yea_count, bill.nay_count);
  return {
    title: `${bill.bill_name}（${formatDate(bill.date)}）の記名投票`,
    description: BILL_NOTES[params.id]
      ? `${formatDate(bill.date)}の衆議院本会議。賛成${bill.yea_count}・反対${bill.nay_count}で${res}。${BILL_NOTES[params.id].lead}`
      : `${formatDate(bill.date)}の衆議院本会議の記名投票。賛成${bill.yea_count}・反対${bill.nay_count}で${res}。白票・青票を投じた議員の名前を、会議録をもとに一人ずつ載せています。`,
    alternates: { canonical: `/bill/${params.id}/` },
  };
}

function Names({ list, dissent }: { list: BillMemberEntry[]; dissent?: Set<string> }) {
  return (
    <ul className="flex flex-wrap gap-x-1 gap-y-1 text-[14px] leading-relaxed">
      {list.map((m, i) => (
        <li key={m.member_name + i} className="after:content-['・'] after:text-ink-mute last:after:content-['']">
          {m.id ? (
            <Link href={`/member/${m.id}/`} className="hover:underline">{m.member_name}</Link>
          ) : (
            <span className="text-ink-soft">{m.member_name}</span>
          )}
          {dissent?.has(m.member_name) && <sup className="text-seal ml-0.5" title="会派の多数と違う票">＊</sup>}
        </li>
      ))}
    </ul>
  );
}

export default function BillDetailPage({ params }: Props) {
  const bill = getBillDetail(params.id);
  if (!bill) notFound();

  const all = getBills();
  const kind = billKind(bill.bill_name);
  const res = outcome(bill.yea_count, bill.nay_count);
  const total = bill.yea_count + bill.nay_count;
  const diff = Math.abs(bill.yea_count - bill.nay_count);
  const factions = factionBreakdown(bill);
  const current = isCurrentTerm(bill.session_number);
  const dissent = current ? dissentMap().get(params.id) : undefined;
  const note = BILL_NOTES[params.id];
  const sameDay = all.filter((b) => b.date === bill.date && b.id !== params.id);
  const guide = KIND_GUIDE[kind];

  // 座席図：賛成→反対の順。今の任期は会派ごとにまとめる
  const order = factions ? factions.map((f) => f.faction) : [];
  const flat = (g: Record<string, BillMemberEntry[]>, vote: "yea" | "nay") =>
    (factions ? order : Object.keys(g)).flatMap((f) => (g[f] || []).map(() => ({ vote, faction: factions ? f : undefined })));
  const seats = [...flat(bill.yea_groups, "yea"), ...flat(bill.nay_groups, "nay")];

  const yeaAll = Object.values(bill.yea_groups).flat();
  const nayAll = Object.values(bill.nay_groups).flat();

  // 自動でつくる要約（数字はすべてデータから）
  let factionSentence = "";
  if (factions) {
    const allYea = factions.filter((f) => f.nay === 0 && f.faction !== "無所属").map((f) => f.faction);
    const allNay = factions.filter((f) => f.yea === 0 && f.faction !== "無所属").map((f) => f.faction);
    const split = factions.filter((f) => f.yea > 0 && f.nay > 0 && f.faction !== "無所属").map((f) => f.faction);
    const parts = [];
    if (allYea.length) parts.push(`全員が賛成したのは${allYea.join("、")}`);
    if (allNay.length) parts.push(`全員が反対したのは${allNay.join("、")}`);
    factionSentence = parts.join("、") + "です。" + (split.length ? `${split.join("、")}では賛否が分かれました。` : "会派の中で賛否が分かれたところはありません。");
  }

  const shareText = `${bill.bill_name}（${formatDate(bill.date)}）賛成${bill.yea_count}・反対${bill.nay_count}`;

  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "採決の一覧", path: "/bills/" }, { name: bill.bill_name, path: `/bill/${params.id}/` }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-2">/</span>
        <Link href="/bills/" className="hover:underline">採決の一覧</Link>
      </nav>

      <header className="border-b border-ink pb-6">
        <p className="kicker">
          {kind}　{formatDate(bill.date)}（{eraYear(bill.date)}）　第{bill.session_number}回国会　衆議院本会議
        </p>
        <h1 className="mt-3 text-[24px] md:text-[32px] leading-[1.45] max-w-4xl">{bill.bill_name}</h1>
        {note?.lead && <p className="mt-4 max-w-text text-[16px] text-ink-soft leading-relaxed">{note.lead}</p>}
      </header>

      <div className="grid gap-10 md:grid-cols-[1fr_22rem] mt-8">
        <div className="min-w-0">
          {/* 結果 */}
          <section aria-labelledby="result">
            <h2 id="result" className="sr-only">採決の結果</h2>
            <div className="flex items-end gap-6 md:gap-10 flex-wrap">
              <div>
                <p className="text-[12px] text-ink-mute">賛成（白票）</p>
                <p className="num font-serif text-[44px] md:text-[56px] leading-none">{bill.yea_count}</p>
              </div>
              <div>
                <p className="text-[12px] text-ink-mute">反対（青票）</p>
                <p className="num font-serif text-[44px] md:text-[56px] leading-none text-nay">{bill.nay_count}</p>
              </div>
              <div className="pb-1">
                <span className="seal">{res}</span>
                <p className="num text-[12px] text-ink-mute mt-2">差 {diff}票</p>
              </div>
            </div>
            <div className="mt-5"><VoteTally yea={bill.yea_count} nay={bill.nay_count} /></div>
          </section>

          {note?.caution && (
            <p className="mt-8 border border-seal bg-sheet p-4 text-[14px] leading-relaxed">
              <b className="font-medium text-seal">データの注意　</b>{note.caution}
            </p>
          )}

          {/* 要約と解説 */}
          <section className="mt-10 max-w-text" aria-labelledby="summary">
            <h2 id="summary" className="text-[18px] mb-3">この採決について</h2>
            <div className="article">
              <p>
                {formatDate(bill.date)}、第{bill.session_number}回国会の衆議院本会議で行われた記名投票です。投票した{total}人のうち賛成{bill.yea_count}、反対{bill.nay_count}で{res}となりました。{factions ? factionSentence : "この採決は今の任期より前のものです。議員の会派は当時と今で違うことがあるため、会派ごとの集計は出していません。"}
              </p>
              {note?.body.map((p, i) => <p key={i}>{p}</p>)}
              {note?.watch && <p className="note"><b className="font-medium">見どころ　</b>{note.watch}</p>}
              {sameDay.length > 0 && (
                <p>
                  同じ日の本会議では、ほかに{sameDay.length}件の記名投票が行われています（下の「同じ日の採決」）。
                </p>
              )}
            </div>
            {note?.sources && note.sources.length > 0 && (
              <div className="mt-4 text-[12px] text-ink-mute leading-relaxed">
                <p>出典：この日の会議録（「原文で確かめる」にリンク）のほか</p>
                <ul className="list-disc pl-5">
                  {note.sources.map((s) => (
                    <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a></li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* 会派別 */}
          <section className="mt-12" aria-labelledby="by-faction">
            <div className="section-head"><h2 id="by-faction">会派ごとの賛否</h2></div>
            {factions ? (
              <table className="w-full text-[14px] num">
                <thead>
                  <tr className="text-ink-mute text-[12px]">
                    <th className="text-left font-normal py-2">会派</th>
                    <th className="text-right font-normal py-2 w-16">賛成</th>
                    <th className="text-right font-normal py-2 w-16">反対</th>
                    <th className="py-2 w-[30%] hidden sm:table-cell"></th>
                  </tr>
                </thead>
                <tbody>
                  {factions.map((f) => (
                    <tr key={f.faction} className="border-t border-rule">
                      <td className="py-2.5 pr-2">{f.faction}</td>
                      <td className="py-2.5 text-right">{f.yea || "—"}</td>
                      <td className="py-2.5 text-right text-nay">{f.nay || "—"}</td>
                      <td className="py-2.5 pl-4 hidden sm:table-cell"><VoteTally yea={f.yea} nay={f.nay} size="sm" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-[14px] text-ink-soft py-4 leading-relaxed">
                今の任期（第{CURRENT_TERM_FIRST_SESSION}回国会以降）より前の採決は、会派ごとに集計していません。会議録には議員の名前と賛否しか載っておらず、当時の所属を正しく対応させる作業がまだ済んでいないためです。<Link href="/guide/data-sources/" className="link ml-1">データの限界について</Link>
              </p>
            )}
          </section>

          {/* 名前 */}
          <section className="mt-12" aria-labelledby="names">
            <div className="section-head"><h2 id="names">投票した議員</h2></div>
            {current && (
              <p className="text-[12px] text-ink-mute mt-2"><span className="text-seal">＊</span>は、所属する会派の多数と違う票を入れた議員です。</p>
            )}
            <div className="grid md:grid-cols-2 gap-8 mt-4">
              <div>
                <h3 className="text-[15px] mb-2 flex items-center gap-2"><span className="inline-block w-3 h-3 border border-ink bg-sheet" aria-hidden />賛成 <span className="num">{yeaAll.length}</span>人</h3>
                {factions ? (
                  order.filter((f) => bill.yea_groups[f]).map((f) => (
                    <div key={f} className="mb-4">
                      <p className="text-[12px] text-ink-mute mb-1">{f}（{bill.yea_groups[f].length}）</p>
                      <Names list={bill.yea_groups[f]} dissent={dissent} />
                    </div>
                  ))
                ) : (
                  <Names list={yeaAll} />
                )}
              </div>
              <div>
                <h3 className="text-[15px] mb-2 flex items-center gap-2"><span className="inline-block w-3 h-3 border border-ink bg-nay" aria-hidden />反対 <span className="num">{nayAll.length}</span>人</h3>
                {factions ? (
                  order.filter((f) => bill.nay_groups[f]).map((f) => (
                    <div key={f} className="mb-4">
                      <p className="text-[12px] text-ink-mute mb-1">{f}（{bill.nay_groups[f].length}）</p>
                      <Names list={bill.nay_groups[f]} dissent={dissent} />
                    </div>
                  ))
                ) : (
                  <Names list={nayAll} />
                )}
              </div>
            </div>
            {!current && (
              <p className="text-[12px] text-ink-mute mt-4">リンクのない名前は、今は衆議院議員ではないため個別のページがない人です。</p>
            )}
          </section>
        </div>

        {/* 右列 */}
        <aside className="md:border-l md:border-rule md:pl-8 space-y-10">
          <section>
            <p className="kicker mb-3">議場に置きかえると</p>
            <Hemicycle seats={seats} caption={`1つの点が1人。白が賛成、青が反対${factions ? "。会派ごとに並べています" : ""}。`} />
          </section>
          <section>
            <p className="kicker mb-2">原文で確かめる</p>
            <a href={`https://kokkai.ndl.go.jp/txt/${bill.issue_id}`} target="_blank" rel="noopener noreferrer" className="link text-[14px]">
              この日の本会議の会議録（国会会議録検索システム）</a>
            <p className="text-[12px] text-ink-mute mt-2 leading-relaxed">投票した議員の名前は、会議録の末尾にある「投票者氏名」から読み取っています。</p>
          </section>
          {guide && (
            <section>
              <p className="kicker mb-2">あわせて読む</p>
              <Link href={guide.href} className="link text-[14px]">{guide.text}</Link>
            </section>
          )}
          {sameDay.length > 0 && (
            <section>
              <p className="kicker mb-2">同じ日の採決</p>
              <ul className="text-[14px] space-y-2">
                {sameDay.map((b) => (
                  <li key={b.id}>
                    <Link href={`/bill/${b.id}/`} className="hover:underline leading-snug block">{b.bill_name}</Link>
                    <span className="num text-[12px] text-ink-mute">賛成{b.yea_count}・反対{b.nay_count}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <ShareButton text={shareText} url={`https://whosvoted.com/bill/${params.id}/`} />
          </section>
        </aside>
      </div>
    </article>
  );
}
