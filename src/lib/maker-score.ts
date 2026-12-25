// 推し議員メーカーの計算。説明ページ（/guide/maker-method/）と同じ式。
export type AnswerValue = 2 | 1 | 0 | -1 | -2;

export const SHRINK_K = 2;      // 共通の設問が少ない議員の一致率を、50%側に少し寄せるための値
export const MIN_COMMON = 3;    // 共通の設問がこれより少ない議員は並べない

/** 1問ぶんの近さ（0〜1）。議員の票は賛成=+2、反対=-2 として、答えとの差で決める */
export function closeness(answer: AnswerValue, vote: "賛成" | "反対"): number {
  const mv = vote === "賛成" ? 2 : -2;
  return 1 - Math.abs(answer - mv) / 4;
}

/** 並べる順に使う値。共通の設問が少ないほど 0.5 に近づく */
export function rankingScore(sum: number, n: number): number {
  return (sum + 0.5 * SHRINK_K) / (n + SHRINK_K);
}
