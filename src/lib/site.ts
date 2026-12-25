// サイト全体の設定。公開前に輝さんが確認して埋める値はここに集めている。
export const SITE = {
  name: "WHO VOTED",
  url: "https://whosvoted.com",
  // 運営者名（輝さんの全サイト統一ルール：「サイト名＋編集部」）
  operatorName: "WHO VOTED 編集部",
  operatorX: "https://x.com/WhoVotedJP",
  operatorXLabel: "@WhoVotedJP",
  // お問い合わせ用 Google フォームの URL（公開前に作って貼る）
  contactFormUrl: "",
  // サイトを始めた時期
  startedAt: "2026年3月",
  // AdSense の審査が通るまでは広告枠を出さない
  adsEnabled: false,
};

// 現在の衆議院議員の任期で最初の国会（特別会）の回次。
// これより前の採決は、議員の「今の会派」でまとめると誤解を招くので会派別の集計をしない。
export const CURRENT_TERM_FIRST_SESSION = 220;
