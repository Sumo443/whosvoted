import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumb } from "@/components/JsonLd";
import { getMembers } from "@/lib/data-loader";
import { KAIHA, KAIHA_AS_OF, KAIHA_SOURCE, kaihaOf } from "@/lib/kaiha";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "小選挙区の地図　289の選挙区の議員はどの会派か",
  description: "衆議院の小選挙区289を都道府県ごとに並べ、今の議員がどの会派に属しているかを色で示した地図。選挙区ごとの議員の名前と会派の一覧つき。",
  alternates: { canonical: "/map/" },
};

// 都道府県のおおよその位置（列, 行）
const POS: [string, number, number][] = [
  ["北海道", 12, 0], ["青森", 11, 1], ["秋田", 10, 2], ["岩手", 11, 2], ["山形", 10, 3], ["宮城", 11, 3],
  ["石川", 8, 4], ["富山", 9, 4], ["新潟", 10, 4], ["福島", 11, 4],
  ["島根", 3, 5], ["鳥取", 4, 5], ["兵庫", 5, 5], ["京都", 6, 5], ["福井", 7, 5], ["岐阜", 8, 5], ["長野", 9, 5], ["群馬", 10, 5], ["栃木", 11, 5], ["茨城", 12, 5],
  ["山口", 2, 6], ["広島", 3, 6], ["岡山", 4, 6], ["大阪", 5, 6], ["奈良", 6, 6], ["滋賀", 7, 6], ["愛知", 8, 6], ["山梨", 9, 6], ["埼玉", 10, 6], ["東京", 11, 6], ["千葉", 12, 6],
  ["佐賀", 0, 7], ["福岡", 1, 7], ["愛媛", 3, 7], ["香川", 4, 7], ["和歌山", 5, 7], ["三重", 7, 7], ["静岡", 9, 7], ["神奈川", 11, 7],
  ["長崎", 0, 8], ["熊本", 1, 8], ["大分", 2, 8], ["高知", 3, 8], ["徳島", 4, 8],
  ["鹿児島", 1, 9], ["宮崎", 2, 9], ["沖縄", 0, 10],
];
const ORDER = ["北海道", "青森", "岩手", "宮城", "秋田", "山形", "福島", "茨城", "栃木", "群馬", "埼玉", "千葉", "東京", "神奈川", "新潟", "富山", "石川", "福井", "山梨", "長野", "岐阜", "静岡", "愛知", "三重", "滋賀", "京都", "大阪", "兵庫", "奈良", "和歌山", "鳥取", "島根", "岡山", "広島", "山口", "徳島", "香川", "愛媛", "高知", "福岡", "佐賀", "長崎", "熊本", "大分", "宮崎", "鹿児島", "沖縄"];

// 会派の色（このページだけで使う。賛成・反対の色とは別）
const COLOR: Record<string, string> = {
  "自由民主党・無所属の会": "#3B3B3B", "中道": "#6F8FB3", "日本維新の会": "#7E9A5E", "国民民主党・無所属クラブ": "#C9A227",
  "参政党": "#B86B2B", "チームみらい": "#8A7BB0", "日本共産党": "#C1272D", "志士の会": "#9C7B66", "無所属": "#C9C4BA",
};

const CELL = 64, GAP = 4;

export default function MapPage() {
  const rows = getMembers()
    .filter((m) => m.constituency && !m.constituency.startsWith("（比）") && kaihaOf(m.member_name))
    .map((m) => {
      const [, pref, no] = m.constituency!.match(/^(\D+)(\d+)$/)!;
      return { pref, no: Number(no), name: m.member_name, id: m.id!, kaiha: kaihaOf(m.member_name)!.name };
    });
  const byPref = new Map<string, typeof rows>();
  for (const r of rows) {
    if (!byPref.has(r.pref)) byPref.set(r.pref, []);
    byPref.get(r.pref)!.push(r);
  }
  byPref.forEach((v) => v.sort((a, b) => a.no - b.no));
  const count = new Map<string, number>();
  for (const r of rows) count.set(r.kaiha, (count.get(r.kaiha) || 0) + 1);
  const legend = KAIHA.filter((k) => count.get(k.name)).sort((a, b) => (count.get(b.name) || 0) - (count.get(a.name) || 0));
  const W = 13 * (CELL + GAP), H = 11 * (CELL + GAP);

  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "小選挙区の地図", path: "/map/" }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">衆議院　小選挙区　{formatDate(KAIHA_AS_OF)}現在の会派</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">289の小選挙区の議員は、どの会派か</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">
          衆議院の小選挙区を都道府県ごとにまとめ、1つの四角を1つの選挙区として、今その選挙区から選ばれている議員の会派で色を分けました。選挙のときの政党ではなく、今の会派です。都道府県の位置はおおよそです。
        </p>
      </header>

      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
        {legend.map((k) => (
          <li key={k.id} className="flex items-center gap-2">
            <span className="inline-block w-3 h-3" style={{ background: COLOR[k.name] }} />
            <Link href={`/kaiha/${k.id}/`} className="hover:underline">{k.name}</Link>
            <span className="num text-ink-mute">{count.get(k.name)}</span>
          </li>
        ))}
      </ul>

      <figure className="mt-6 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[640px] max-w-[900px]" role="img" aria-label="都道府県ごとの小選挙区と、議員の会派">
          {POS.map(([pref, cx, cy]) => {
            const list = byPref.get(pref) || [];
            const n = list.length;
            const cols = Math.ceil(Math.sqrt(n));
            const inner = CELL - 18;
            const s = Math.min(inner / cols, 18);
            const x0 = cx * (CELL + GAP), y0 = cy * (CELL + GAP);
            return (
              <g key={pref}>
                <rect x={x0} y={y0} width={CELL} height={CELL} fill="#FFFFFF" stroke="#D9D5CC" />
                <text x={x0 + 4} y={y0 + 11} fontSize="9" fill="#5A5A5A">{pref}</text>
                {list.map((r, i) => (
                  <a key={r.no} href={`/member/${r.id}/`}>
                    <rect x={x0 + 4 + (i % cols) * s} y={y0 + 15 + Math.floor(i / cols) * s} width={s - 1.5} height={s - 1.5} fill={COLOR[r.kaiha] || "#999"}>
                      <title>{`${pref}${r.no}区　${r.name}（${r.kaiha}）`}</title>
                    </rect>
                  </a>
                ))}
              </g>
            );
          })}
        </svg>
        <figcaption className="mt-2 text-[12px] text-ink-mute">四角に触れると選挙区と議員の名前が出ます。押すと議員のページに移ります。</figcaption>
      </figure>

      <p className="mt-6 text-[14px]"><Link href="/senkyo/" className="link">2026年の総選挙での得票と票差を見る</Link></p>

      <section className="mt-12">
        <h2 className="text-[20px] font-serif border-b border-ink pb-2">都道府県ごとの一覧</h2>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
          {ORDER.map((pref) => (
            <section key={pref} className="border-b border-rule py-3 break-inside-avoid">
              <h3 className="text-[15px] font-medium">{pref}<span className="num text-ink-mute text-[12px] ml-2">{byPref.get(pref)?.length}区</span></h3>
              <ul className="mt-1 text-[13px]">
                {byPref.get(pref)?.map((r) => (
                  <li key={r.no} className="flex gap-2 py-0.5">
                    <span className="num text-ink-mute w-8 shrink-0">{r.no}区</span>
                    <span className="inline-block w-2 h-2 mt-1.5 shrink-0" style={{ background: COLOR[r.kaiha] }} />
                    <Link href={`/member/${r.id}/`} className="hover:underline">{r.name}</Link>
                    <span className="text-ink-mute truncate">{KAIHA.find((k) => k.name === r.kaiha)?.short || "無所属"}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <p className="mt-6 text-[12px] text-ink-mute">
        出典：議員の選挙区と会派は、<a href={KAIHA_SOURCE} target="_blank" rel="noopener noreferrer" className="link">衆議院「会派名及び会派別所属議員数」と会派別議員一覧</a>（{formatDate(KAIHA_AS_OF)}現在）。
      </p>
    </article>
  );
}
