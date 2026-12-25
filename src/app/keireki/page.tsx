import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { PROFILES, PROFILE_TAGS } from "@/lib/profiles";
import { KAIHA, kaihaOf } from "@/lib/kaiha";
import { memberIdByName } from "@/lib/shimei";

export const metadata: Metadata = {
  title: "衆議院議員の出身大学と経歴　東大出身・官僚出身・地方議員出身は何人？",
  description: "衆議院が公表している議員464人の略歴から、出身大学と、官僚・地方議員・議員秘書・弁護士などの経歴を数えました。会派ごとの違いも比べられます。",
  alternates: { canonical: "/keireki/" },
};

const TAG_NOTE: Record<string, string> = {
  kanryo: "中央省庁に入った、または勤めたと書かれている人",
  chiho: "都道府県・市区町村の議会議員だったと書かれている人",
  shucho: "知事・市長・町長・村長だったと書かれている人",
  hisho: "国会議員などの秘書だったと書かれている人",
  seikei: "松下政経塾の出身と書かれている人",
  bengoshi: "弁護士と書かれている人",
  ishi: "医師・歯科医師と書かれている人",
  media: "記者・アナウンサー・キャスターだったと書かれている人",
  kinyu: "銀行・証券会社に勤めたと書かれている人",
  keiei: "会社の社長・代表取締役だったと書かれている人",
};

function Names({ names }: { names: string[] }) {
  return (
    <p className="text-[13px] leading-[1.9] text-ink-soft">
      {names.map((n, i) => (
        <span key={n}>{i > 0 && "、"}<Link href={`/member/${memberIdByName(n)}/`} className="hover:underline">{n}</Link></span>
      ))}
    </p>
  );
}

export default function Keireki() {
  const total = PROFILES.length;
  const uni = new Map<string, string[]>();
  for (const p of PROFILES) if (p.univ) uni.set(p.univ, [...(uni.get(p.univ) || []), p.name]);
  const uniRows = Array.from(uni.entries()).sort((a, b) => b[1].length - a[1].length);
  const topUni = uniRows.filter(([, v]) => v.length >= 3);
  const otherUni = uniRows.filter(([, v]) => v.length < 3);
  const noUni = PROFILES.filter((p) => !p.univ);
  const max = topUni[0][1].length;
  const tagRows = PROFILE_TAGS.map(([k, label]) => ({ k, label, names: PROFILES.filter((p) => p.tags.includes(k)).map((p) => p.name) }))
    .sort((a, b) => b.names.length - a.names.length);
  const asofs = Array.from(new Set(PROFILES.map((p) => p.asof)));
  const cmpTags = ["kanryo", "chiho", "hisho", "kinyu"];
  const factions = KAIHA.filter((k) => k.count >= 4);

  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "出身大学と経歴", path: "/keireki/" }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地"><Link href="/" className="hover:underline">トップ</Link></nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">衆議院議員{total}人の略歴から</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">出身大学と、議員になる前の経歴</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">
          衆議院のサイトには、議員一人ひとりの略歴が載っています。その略歴に書かれた学校名と経歴を、このサイトで数えました。東大出身は何人か、官僚や地方議員の出身はどれくらいいるか、会派によってどう違うかがわかります。
        </p>
      </header>

      <section className="mt-10">
        <div className="section-head"><h2>出身大学</h2></div>
        <p className="mt-3 text-[13px] text-ink-mute max-w-text leading-relaxed">略歴で最初に書かれている大学（大学院だけの人はその大学）で数えています。3人以上の大学を並べました。</p>
        <ol className="mt-4">
          {topUni.map(([u, names], i) => (
            <li key={u} className="border-b border-rule">
              <details className="group">
                <summary className="cursor-pointer list-none grid grid-cols-[2rem_11rem_1fr_3.5rem] md:grid-cols-[2rem_14rem_1fr_4rem] items-center gap-3 py-2.5">
                  <span className="num text-ink-mute text-[13px]">{i + 1}</span>
                  <span className="font-serif text-[15px] group-open:underline">{u}</span>
                  <span className="h-3 border border-ink bg-paper"><span className="block h-full bg-ink" style={{ width: `${(names.length / max) * 100}%` }} /></span>
                  <span className="num text-right text-[14px]">{names.length}人</span>
                </summary>
                <div className="pb-3 pl-[2rem] md:pl-[2.75rem]"><Names names={names} /></div>
              </details>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[13px] text-ink-soft leading-relaxed">
          ほかの{otherUni.length}校は1〜2人ずつです。略歴に大学が書かれていない人は{noUni.length}人で、高校・高専・専門学校を卒業した人や、学歴を書いていない人です。名前を押すと一覧が開きます。
        </p>
      </section>

      <section className="mt-14">
        <div className="section-head"><h2>議員になる前の経歴</h2></div>
        <p className="mt-3 text-[13px] text-ink-mute max-w-text leading-relaxed">略歴に書かれた言葉で分けています。一人が複数に入ることがあります。大臣や政務官など、議員になってからの役職は数えていません。</p>
        <ul className="mt-4 grid md:grid-cols-2 gap-x-10">
          {tagRows.map((t) => (
            <li key={t.k} className="border-b border-rule">
              <details className="group">
                <summary className="cursor-pointer list-none py-3 flex items-baseline justify-between gap-4">
                  <span>
                    <span className="font-serif text-[17px] group-open:underline">{t.label}出身</span>
                    <span className="block text-[12px] text-ink-mute">{TAG_NOTE[t.k]}</span>
                  </span>
                  <span className="num font-serif text-[24px] shrink-0">{t.names.length}<span className="text-[12px] ml-0.5">人</span></span>
                </summary>
                <div className="pb-3"><Names names={t.names} /></div>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <div className="section-head"><h2>会派ごとに比べる</h2></div>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-[13px] num min-w-[36rem]">
            <thead>
              <tr className="text-ink-mute text-[12px] border-b border-ink">
                <th className="text-left font-normal py-2">会派</th>
                <th className="text-right font-normal py-2">人数</th>
                <th className="text-right font-normal py-2">東京大学</th>
                {cmpTags.map((k) => <th key={k} className="text-right font-normal py-2">{PROFILE_TAGS.find((t) => t[0] === k)![1]}</th>)}
              </tr>
            </thead>
            <tbody>
              {factions.map((f) => {
                const ps = PROFILES.filter((p) => kaihaOf(p.name)?.id === f.id);
                const pct = (n: number) => `${Math.round((n / ps.length) * 100)}%`;
                return (
                  <tr key={f.id} className="border-b border-rule">
                    <td className="py-2.5"><Link href={`/kaiha/${f.id}/`} className="hover:underline">{f.name}</Link></td>
                    <td className="text-right">{ps.length}</td>
                    <td className="text-right">{pct(ps.filter((p) => p.univ === "東京大学").length)}</td>
                    {cmpTags.map((k) => <td key={k} className="text-right">{pct(ps.filter((p) => p.tags.includes(k)).length)}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[12px] text-ink-mute">4人以上の会派。割合は会派の人数に対するものです。</p>
      </section>

      <div className="mt-12 article max-w-text text-[13px]">
        <p>
          出典：衆議院「議員情報」の各議員の略歴（{asofs.length > 1 ? "令和8年4月から10月にかけての各議員の掲載時点" : asofs[0]}）。略歴は議員ごとに書き方が違い、書かれていない経歴は数えられません。たとえば官僚出身でも、略歴に省庁名がなければ数に入りません。正確な経歴は各議員のページから衆議院の略歴をご確認ください。
        </p>
      </div>
    </article>
  );
}
