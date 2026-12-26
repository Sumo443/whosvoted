// サイト全体の設定。公開前に輝さんが確認して埋める値はここに集めている。
export const SITE = {
  name: "WHO VOTED",
  url: "https://whosvoted.com",
  // 運営者名（輝さんの全サイト統一ルール：「サイト名＋編集部」）
  operatorName: "WHO VOTED 編集部",
  operatorX: "https://x.com/WhoVotedJP",
  operatorXLabel: "@WhoVotedJP",
  // お問い合わせ用 Google フォーム（whovotedofficial のアカウントで作成。回答者のメールは集めない設定）
  contactFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSemxg8pvb3ufwRrh4xHSzt8R562Alc8UfF_oDdXieL3Or9SqQ/viewform",
  // サイトを始めた時期
  startedAt: "2026年3月",
  // AdSense の審査が通るまでは広告枠を出さない
  adsEnabled: false,
};

// 現在の衆議院議員の任期で最初の国会（特別会）の回次。
// これより前の採決は、議員の「今の会派」でまとめると誤解を招くので会派別の集計をしない。
// Google アナリティクスの測定ID（merumaga.hikaru5 のアカウント、プロパティ「WHO VOTED」）
export const GA_ID = "G-V51ZM42F0C";

export const CURRENT_TERM_FIRST_SESSION = 220;
