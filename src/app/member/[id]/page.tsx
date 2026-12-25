import { profileOf, eduText, profileUrl, PROFILE_TAGS } from "@/lib/profiles";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareButton from "@/components/ShareButton";
import VoteTally from "@/components/VoteTally";
import { getMemberDetailById, getMembers, billKind, formatDate, dissentMap, isCurrentTerm } from "@/lib/data-loader";
import type { BillKind, VoteRecord } from "@/lib/data-loader";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { shimeiByMember } from "@/lib/shimei";
import { departedNote, kaihaOf } from "@/lib/kaiha";
import { districtOfMember, margin, fmt } from "@/lib/senkyo";

// 記録が少ない議員のページは、検索結果には出さない（ページ自体は見られる）
const MIN_INDEX_VOTES = 3;

interface Props { params: { id: string } }

export async function generateStaticParams() {
  return getMembers().map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMemberDetailById(params.id);
  if (!m) return { title: "議員が見つかりません" };
  return {
    title: `${m.member_name}の記名投票の記録`,
    description: `${m.member_name}衆議院議員（${m.faction || m.party || ""}${m.constituency ? "・" + m.constituency : ""}）が本会議の記名投票で何に賛成し、何に反対したか。${m.total_votes}件の記録を年ごとにまとめています。`,
    alternates: { canonical: `/member/${params.id}/` },
    robots: m.votes.length < MIN_INDEX_VOTES ? { index: false, follow: true } : undefined,
  };
}

const KIND_ORDER: BillKind[] = ["内閣不信任決議案", "予算", "法律案", "大臣不信任決議案", "委員長解任決議案", "条約・承認", "議長・副議長の不信任", "その他の決議案", "動議・議事手続"];

export default function MemberPage({ params }: Props) {
  const member = getMemberDetailById(params.id);
  if (!member) notFound();

  const name = member.member_name;
  const votes = [...member.votes].sort((a, b) => (a.date < b.date ? 1 : -1));
  const first = votes[votes.length - 1];
  const last = votes[0];

  // 種類ごとの賛否
  const byKind = new Map<BillKind, { yea: number; nay: number }>();
  for (const v of votes) {
    const k = billKind(v.bill_name);
    const r = byKind.get(k) || { yea: 0, nay: 0 };
    if (v.vote === "賛成") r.yea++; else r.nay++;
    byKind.set(k, r);
  }
  const kinds = KIND_ORDER.filter((k) => byKind.has(k));

  // 今の任期で会派の多数と違う票
  const dm = dissentMap();
  const currentVotes = votes.filter((v) => isCurrentTerm(v.session_number));
  const dissents = currentVotes.filter((v) => v.bill_id && dm.get(v.bill_id)?.has(name));

  // 年ごとにまとめる
  const byYear = new Map<string, VoteRecord[]>();
  for (const v of votes) {
    const y = v.date.slice(0, 4);
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y)!.push(v);
  }

  const nc = byKind.get("内閣不信任決議案");
  const affiliation = [member.faction || member.party, member.constituency && `${member.constituency}選出`, member.election_count != null && `当選${member.election_count}回`].filter(Boolean).join("　");

  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "議員の一覧", path: "/members/" }, { name: name, path: `/member/${params.id}/` }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-2">/</span>
        <Link href="/members/" className="hover:underline">議員の一覧</Link>
      </nav>

      <header className="border-b border-ink pb-6">
        <p className="kicker">{departedNote(name) ? "元衆議院議員" : "衆議院議員"}</p>
        <h1 className="mt-2 text-[30px] md:text-[40px] leading-tight">
          {name}
          {member.reading && <span className="ml-3 align-middle font-sans text-[13px] text-ink-mute tracking-wider">{member.reading}</span>}
        </h1>
        <p className="mt-3 text-[14px] text-ink-soft">
          {kaihaOf(name) ? <Link href={`/kaiha/${kaihaOf(name)!.id}/`} className="hover:underline">{kaihaOf(name)!.name}</Link> : null}
          {kaihaOf(name) ? "　" : ""}{affiliation.replace(kaihaOf(name)?.name ?? "\u0000", "").replace(/^　/, "")}
        </p>
        {departedNote(name) && (
          <p className="mt-3 text-[13px] text-ink-soft">{departedNote(name)!.note}（出典：{departedNote(name)!.source}）</p>
        )}
      </header>

      <div className="grid gap-10 md:grid-cols-[1fr_20rem] mt-8">
        <div className="min-w-0">
          <section className="max-w-text">
            <h2 className="text-[18px] mb-3">記録のあらまし</h2>
            <div className="article">
              <p>
                {name}議員が投票した衆議院本会議の記名投票は、このサイトの記録で{member.total_votes}件です。{first && last && first !== last && <>最も古い記録は{formatDate(first.date)}、最も新しい記録は{formatDate(last.date)}です。</>}
                そのうち賛成が{member.yea_votes}件、反対が{member.nay_votes}件でした。
              </p>
              {nc && (
                <p>
                  内閣不信任決議案には{nc.yea + nc.nay}回投票し、賛成{nc.yea}回・反対{nc.nay}回です。不信任案は野党が出すものなので、賛成が多いか反対が多いかで、その時々に与党側・野党側のどちらにいたかがおおよそわかります。
                </p>
              )}
              {currentVotes.length > 0 && (
                <p>
                  今の任期の{currentVotes.length}件の採決で、所属する会派の多数と違う票を入れたのは{dissents.length === 0 ? "0回です。" : `${dissents.length}回です（下の一覧に＊印）。`}
                </p>
              )}
            </div>
          </section>

          <section className="mt-12">
            <div className="section-head"><h2>採決の種類ごとの賛否</h2></div>
            <table className="w-full text-[14px] num">
              <thead>
                <tr className="text-ink-mute text-[12px]">
                  <th className="text-left font-normal py-2">種類</th>
                  <th className="text-right font-normal py-2 w-14">賛成</th>
                  <th className="text-right font-normal py-2 w-14">反対</th>
                  <th className="py-2 w-[28%] hidden sm:table-cell"></th>
                </tr>
              </thead>
              <tbody>
                {kinds.map((k) => {
                  const r = byKind.get(k)!;
                  return (
                    <tr key={k} className="border-t border-rule">
                      <td className="py-2.5">{k}</td>
                      <td className="py-2.5 text-right">{r.yea}</td>
                      <td className="py-2.5 text-right text-nay">{r.nay}</td>
                      <td className="py-2.5 pl-4 hidden sm:table-cell"><VoteTally yea={r.yea} nay={r.nay} size="sm" /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <section className="mt-12">
            <div className="section-head"><h2>すべての投票</h2><span className="num text-[12px] text-ink-mute">{votes.length}件・新しい順</span></div>
            {Array.from(byYear.entries()).map(([year, list]) => (
              <div key={year} className="grid grid-cols-[3.5rem_1fr] md:grid-cols-[5rem_1fr] border-b border-rule">
                <p className="num font-serif text-[15px] pt-3">{year}</p>
                <ul>
                  {list.map((v) => {
                    const d = v.bill_id && dm.get(v.bill_id)?.has(name);
                    return (
                      <li key={v.issue_id + v.bill_name} className="border-b border-rule last:border-0">
                        <Link href={`/bill/${v.bill_id}/`} className="group grid grid-cols-[1fr_3.5rem] gap-3 py-3 items-baseline">
                          <span className="min-w-0">
                            <span className="block text-[11px] text-ink-mute">{v.date.slice(5).replace("-", "/")}　{billKind(v.bill_name)}</span>
                            <span className="block text-[14px] leading-snug group-hover:underline">{v.bill_name}</span>
                          </span>
                          <span className={`justify-self-end text-[12px] px-2 py-0.5 border ${v.vote === "賛成" ? "border-ink bg-sheet" : "border-nay bg-nay text-white"}`}>
                            {v.vote}{d && <sup className="text-seal ml-0.5">＊</sup>}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        </div>

        <aside className="md:border-l md:border-rule md:pl-8 space-y-10">
          <section>
            <p className="kicker mb-3">賛成と反対</p>
            <div className="flex justify-between num text-[13px] mb-1">
              <span>賛成 {member.yea_votes}</span><span className="text-nay">反対 {member.nay_votes}</span>
            </div>
            <VoteTally yea={member.yea_votes} nay={member.nay_votes} />
          </section>
          {profileOf(name) && (() => {
            const pr = profileOf(name)!;
            return (
              <section>
                <p className="kicker mb-1">学歴と経歴</p>
                <p className="text-[14px] leading-relaxed">{pr.edu.length ? eduText(pr) : "略歴に学歴の記載はありません。"}</p>
                {pr.tags.length > 0 && (
                  <p className="mt-2 text-[12px] text-ink-soft">{PROFILE_TAGS.filter(([k]) => pr.tags.includes(k)).map(([, l]) => `${l}出身`).join("・")}</p>
                )}
                <p className="mt-2 text-[12px] text-ink-mute">出典：<a href={profileUrl(pr.pid)} className="link" target="_blank" rel="noopener noreferrer">衆議院の略歴</a>（{pr.asof}）　<Link href="/keireki/" className="link">全議員の出身大学と経歴</Link></p>
              </section>
            );
          })()}
          {member.id && districtOfMember(member.id) && (() => {
            const { d, c } = districtOfMember(member.id!)!;
            const rival = c.win ? d.cands[1] : d.cands[0];
            return (
              <section>
                <p className="kicker mb-1">2026年の総選挙（小選挙区）</p>
                <p className="text-[14px] leading-relaxed">
                  {d.key.replace(/(\d+)$/, " $1区")}で{fmt(c.votes)}票。
                  {c.win ? `次点の${rival?.name}（${rival?.party}）に${fmt(margin(d).diff)}票差で当選。` : `当選した${rival.name}（${rival.party}）に${fmt(rival.votes - c.votes)}票及ばず${c.sekihai ? `、惜敗率${c.sekihai}%` : ""}。`}
                </p>
                <Link href="/senkyo/" className="link text-[12px]">全選挙区の得票と票差</Link>
              </section>
            );
          })()}
          {shimeiByMember(name).length > 0 && (
            <section>
              <p className="kicker mb-1">首相指名選挙で書いた名前</p>
              <p className="text-[12px] text-ink-mute mb-3 leading-relaxed">内閣総理大臣の指名で、この議員が投票用紙に書いた名前です。</p>
              <ul className="text-[14px]">
                {shimeiByMember(name).map((r) => (
                  <li key={r.id + r.kind} className="border-t border-rule">
                    <Link href={`/shimei/${r.id}/`} className="flex justify-between gap-3 py-2 hover:underline">
                      <span className="num text-[12px] text-ink-mute whitespace-nowrap">{r.date.replace(/-/g, "/")}{r.kind === "決選投票" ? " 決選" : ""}</span>
                      <span className="text-right">{r.wrote}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/shimei/" className="link text-[12px]">首相指名選挙の一覧</Link>
            </section>
          )}
          {member.similar_members.length > 0 && (
            <section>
              <p className="kicker mb-1">投票がよく重なる議員</p>
              <p className="text-[12px] text-ink-mute mb-3 leading-relaxed">同じ採決に5回以上そろって投票した議員のうち、賛否が同じだった割合が高い人です。</p>
              <ul className="text-[14px]">
                {member.similar_members.map((s) => (
                  <li key={s.member_name} className="border-t border-rule">
                    <Link href={`/member/${s.id}/`} className="flex justify-between py-2 hover:underline">
                      <span>{s.member_name}<span className="block text-[11px] text-ink-mute">{s.faction}</span></span>
                      <span className="num text-ink-soft">{s.match_rate}%</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <p className="kicker mb-2">この記録について</p>
            <p className="text-[12px] text-ink-mute leading-relaxed">
              記名投票は本会議の採決のごく一部です。ほとんどの法案は起立や異議なしで決まり、誰が賛成したかは記録に残りません。<Link href="/guide/why-few/" className="link ml-1">記名投票が少ないわけ</Link>
            </p>
          </section>
          <ShareButton text={`${name}議員の記名投票の記録`} url={`https://whosvoted.com/member/${params.id}/`} />
        </aside>
      </div>
    </article>
  );
}
