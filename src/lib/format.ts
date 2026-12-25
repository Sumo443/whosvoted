// ブラウザ側でも使う、計算だけの関数

export type BillKind =
  | "内閣不信任決議案" | "大臣不信任決議案" | "委員長解任決議案" | "議長・副議長の不信任"
  | "予算" | "条約・承認" | "法律案" | "動議・議事手続" | "その他の決議案";

export function billKind(name: string): BillKind {
  if (name.includes("内閣不信任")) return "内閣不信任決議案";
  // 1948年の吉田内閣不信任決議案は、会議録では「〇〇外十四名提出不信任決議案」とだけ書かれている
  if (/提出不信任決議案$/.test(name)) return "内閣不信任決議案";
  if (/(議長|副議長).*(不信任)/.test(name) && !name.includes("委員長")) return "議長・副議長の不信任";
  if (name.includes("不信任決議案")) return "大臣不信任決議案";
  if (name.includes("解任決議案")) return "委員長解任決議案";
  if (name.includes("予算")) return "予算";
  if (name.includes("条約") || name.includes("承認")) return "条約・承認";
  if (name.includes("法律案") || name.includes("法案")) return "法律案";
  if (/動議|会期|延長|修正案|設置/.test(name)) return "動議・議事手続";
  if (name.includes("決議案")) return "その他の決議案";
  return "動議・議事手続";
}

/** 採決の結果を言葉にする（可決・否決は議決に必要な数が案件で違うので使わない） */
export function outcome(yea: number, nay: number): "賛成多数" | "反対多数" | "同数" {
  if (yea > nay) return "賛成多数";
  if (nay > yea) return "反対多数";
  return "同数";
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map((s) => parseInt(s, 10));
  return `${y}年${m}月${d}日`;
}

export function eraYear(iso: string): string {
  const y = parseInt(iso.slice(0, 4), 10);
  const md = iso.slice(5);
  if (y > 2019 || (y === 2019 && md >= "05-01")) return `令和${y - 2018 === 1 ? "元" : y - 2018}年`;
  if (y > 1989 || (y === 1989 && md >= "01-08")) return `平成${y - 1988 === 1 ? "元" : y - 1988}年`;
  return `昭和${y - 1925}年`;
}
