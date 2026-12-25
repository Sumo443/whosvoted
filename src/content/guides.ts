export type GuideMeta = { slug: string; title: string; summary: string; updated: string };

// 読み物の一覧（順番がそのまま目次の順になる）
export const GUIDES: GuideMeta[] = [
  { slug: "roll-call", title: "記名投票とは　白票と青票のしくみ", summary: "本会議で誰が賛成し、誰が反対したかが名前つきで残る、ただ一つの採決方法。いつ、どうやって行われるのか。", updated: "2026-12-25" },
  { slug: "why-few", title: "記名投票は年に数回しかない。なぜか", summary: "1947年から数えて581件。年ごとの数を並べると、国会の対立が激しかった時期が浮かび上がります。", updated: "2026-12-25" },
  { slug: "no-confidence", title: "内閣不信任決議案の記録を読む", summary: "記名投票で採決された47件のうち、賛成多数となったのは4件。会議録と衆議院の資料から、その4件を読みます。", updated: "2026-12-25" },
  { slug: "dismissal-motions", title: "委員長の解任決議案と大臣の不信任決議案", summary: "予算や重要法案の採決の前に、なぜ野党はこの決議案を出すのか。可決された例はあるのか。", updated: "2026-12-25" },
  { slug: "party-line", title: "「造反」の数え方　会派の多数と違う票", summary: "このサイトが「会派の多数と違う票」をどう数えているか。党議拘束と、数え方の限界。", updated: "2026-12-25" },
  { slug: "maker-method", title: "推し議員診断の計算方法", summary: "あなたの答えと議員の実際の票を、どう比べて「近さ」を出しているのか。式と注意点。", updated: "2026-12-25" },
  { slug: "seito-method", title: "推し政党診断のしくみと、法案の選び方", summary: "会派の考えを推し量らず、衆議院が公表した賛否だけで判定する。使った12の法案と、結果を読むときの注意。", updated: "2026-12-26" },
  { slug: "data-sources", title: "データの集め方と限界", summary: "国会会議録検索システムから記録を読み取る手順と、まだ直しきれていない不具合の一覧。", updated: "2026-12-25" },
];
