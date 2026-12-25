"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import questionsData from "@/data/maker-questions.json";
import membersData from "@/data/members.json";
import { currentFaction, isCurrentMember } from "@/lib/kaiha";
import { closeness, rankingScore, MIN_COMMON } from "@/lib/maker-score";
import type { AnswerValue } from "@/lib/maker-score";
import ShareCard from "@/components/ShareCard";

type Q = { bill_name: string; date: string; description?: string; question?: string; yeas: { member_name: string }[]; nays: { member_name: string }[] };
type M = { member_name: string; faction: string | null; id?: string; constituency: string | null };
const questions = questionsData as Q[];
const members = (membersData as M[]).filter((m) => isCurrentMember(m.member_name)).map((m) => ({ ...m, faction: currentFaction(m.member_name, m.faction) }));

const SCALE: { value: AnswerValue; label: string }[] = [
  { value: 2, label: "賛成" },
  { value: 1, label: "どちらかといえば賛成" },
  { value: 0, label: "決められない" },
  { value: -1, label: "どちらかといえば反対" },
  { value: -2, label: "反対" },
];

type Result = { m: M; raw: number; n: number; score: number };

export default function MakerApp() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(AnswerValue | null)[]>(() => questions.map(() => null));

  const sets = useMemo(() => questions.map((q) => ({
    yea: new Set(q.yeas.map((v) => v.member_name)),
    nay: new Set(q.nays.map((v) => v.member_name)),
  })), []);

  const results: Result[] = useMemo(() => {
    if (step !== "result") return [];
    const out: Result[] = [];
    for (const m of members) {
      let sum = 0, n = 0;
      answers.forEach((a, qi) => {
        if (a === null) return;
        const v = sets[qi].yea.has(m.member_name) ? "賛成" : sets[qi].nay.has(m.member_name) ? "反対" : null;
        if (!v) return;
        sum += closeness(a, v);
        n++;
      });
      if (n >= MIN_COMMON) out.push({ m, raw: Math.round((sum / n) * 100), n, score: rankingScore(sum, n) });
    }
    return out.sort((a, b) => b.score - a.score || b.n - a.n).slice(0, 20);
  }, [step, answers, sets]);

  const answeredCount = answers.filter((a) => a !== null).length;

  const choose = (v: AnswerValue | null) => {
    const next = answers.slice();
    next[i] = v;
    setAnswers(next);
    if (i < questions.length - 1) setI(i + 1);
    else setStep("result");
  };

  const restart = () => { setAnswers(questions.map(() => null)); setI(0); setStep("intro"); };

  if (step === "intro") {
    return (
      <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-6">
        <header className="border-b border-ink pb-6">
          <p className="kicker">推し議員診断</p>
          <h1 className="mt-2 text-[28px] md:text-[38px] leading-snug">あなたが議員だったら、<br className="sm:hidden" />どう投票したか。</h1>
        </header>
        <div className="grid gap-10 md:grid-cols-[1fr_20rem] mt-8">
          <div className="article max-w-text">
            <p>
              衆議院で実際に記名投票が行われた{questions.length}つの採決について、賛成か反対かを答えてください。あなたの答えと、今の衆議院議員がそのとき実際に入れた票を比べて、近い順に20人を並べます。
            </p>
            <p>
              古い採決には、当時まだ議員でなかった人は投票していません。そのため、あなたの答えと3問以上を比べられる議員だけを対象にしています。「決められない」を選んだ問いと、飛ばした問いは計算に入りません。
            </p>
            <p className="note">
              結果は、限られた採決での一致を示すものです。議員の考え方の全体や、支持すべき人を示すものではありません。<Link href="/guide/maker-method/">計算のしかた</Link>
            </p>
            <button onClick={() => setStep("quiz")} className="btn mt-2">はじめる（約3分）</button>
          </div>
          <aside className="md:border-l md:border-rule md:pl-8">
            <p className="kicker mb-3">取り上げる採決</p>
            <ol className="text-[14px]">
              {questions.map((q, k) => (
                <li key={k} className="border-t border-rule py-2 grid grid-cols-[2.75rem_1fr]">
                  <span className="num text-ink-mute">{q.date.slice(0, 4)}</span>
                  <span className="leading-snug">{q.bill_name.length > 26 ? q.bill_name.slice(0, 26) + "…" : q.bill_name}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    );
  }

  if (step === "quiz") {
    const q = questions[i];
    return (
      <div className="mx-auto max-w-text px-4 pt-8 pb-6">
        <div className="flex items-center justify-between text-[12px] text-ink-mute num">
          <span>{i + 1} / {questions.length}</span>
          <button onClick={() => (i > 0 ? setI(i - 1) : setStep("intro"))} className="hover:underline">← 前へ</button>
        </div>
        <div className="mt-2 h-px bg-rule"><div className="h-px bg-ink" style={{ width: `${((i + 1) / questions.length) * 100}%` }} /></div>

        <p className="kicker mt-8">{q.date.replace(/-/g, ".")}　衆議院本会議</p>
        <h1 className="mt-2 text-[22px] md:text-[26px] leading-[1.55]">{q.question}</h1>
        <p className="mt-4 text-[15px] leading-[1.9] text-ink-soft">{q.description}</p>

        <fieldset className="mt-8">
          <legend className="sr-only">あなたの答え</legend>
          <div className="border-t border-ink">
            {SCALE.map((s) => (
              <button
                key={s.value}
                onClick={() => choose(s.value)}
                className={`w-full flex items-center justify-between border-b border-rule px-1 py-3.5 text-left text-[15px] hover:bg-sheet ${answers[i] === s.value ? "bg-sheet font-medium" : ""}`}
              >
                <span>{s.label}</span>
                <span aria-hidden className={`inline-block w-3.5 h-3.5 border border-ink ${s.value > 0 ? "bg-sheet" : s.value < 0 ? "bg-nay" : "bg-rule"} ${Math.abs(s.value) === 1 ? "opacity-50" : ""}`} />
              </button>
            ))}
          </div>
          <button onClick={() => choose(null)} className="mt-4 text-[13px] text-ink-mute hover:underline">この問いは飛ばす</button>
        </fieldset>
      </div>
    );
  }

  // 結果
  return (
    <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-6">
      <header className="border-b border-ink pb-6">
        <p className="kicker">推し議員診断　結果</p>
        <h1 className="mt-2 text-[26px] md:text-[34px]">あなたの答えに近い議員</h1>
        <p className="mt-3 text-[14px] text-ink-soft num">答えた問い {answeredCount} / {questions.length}</p>
      </header>

      {results.length === 0 ? (
        <div className="py-12 max-w-text">
          <p className="text-[15px] leading-relaxed">比べられる議員がいませんでした。「決められない」や飛ばした問いが多いと、比べられる議員が少なくなります。</p>
          <button onClick={restart} className="btn mt-6">もう一度答える</button>
        </div>
      ) : (
        <div className="grid gap-10 md:grid-cols-[1fr_20rem] mt-6">
          <div className="min-w-0">
            <table className="w-full text-[14px] num">
              <thead>
                <tr className="text-[12px] text-ink-mute">
                  <th className="text-left font-normal py-2 w-8">順</th>
                  <th className="text-left font-normal py-2">議員</th>
                  <th className="text-right font-normal py-2 w-20">一致率</th>
                  <th className="text-right font-normal py-2 w-20">比べた問い</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, k) => (
                  <tr key={r.m.member_name} className="border-t border-rule">
                    <td className="py-2.5 text-ink-mute">{k + 1}</td>
                    <td className="py-2.5">
                      <Link href={`/member/${r.m.id}/`} className="hover:underline text-[15px]">{r.m.member_name}</Link>
                      <span className="block text-[11px] text-ink-mute">{r.m.faction}</span>
                    </td>
                    <td className="py-2.5 text-right">{r.raw}%</td>
                    <td className="py-2.5 text-right text-ink-soft">{r.n}問</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[12px] text-ink-mute leading-relaxed">
              並び順は、比べた問いが少ない議員の一致率を少し割り引いて決めています。そのため、一致率が同じでも比べた問いが多い議員が上に来ます。
            </p>
          </div>
          <aside className="md:border-l md:border-rule md:pl-8 space-y-6">
            <div>
              <p className="kicker mb-2">あなたの答え</p>
              <ol className="text-[13px]">
                {questions.map((q, k) => (
                  <li key={k} className="border-t border-rule py-2 grid grid-cols-[2.75rem_1fr]">
                    <span className="num text-ink-mute">{q.date.slice(0, 4)}</span>
                    <span>{answers[k] === null ? <span className="text-ink-mute">飛ばした</span> : SCALE.find((s) => s.value === answers[k])?.label}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col items-start gap-3">
              <button onClick={restart} className="btn-ghost">もう一度答える</button>
              <Link href="/guide/maker-method/" className="text-[13px] link">計算のしかた</Link>
            </div>
          </aside>
        </div>
      )}
      {results.length > 0 && (
        <ShareCard
          rows={results.map((r) => ({ name: r.m.member_name, faction: r.m.faction, raw: r.raw, n: r.n }))}
          answers={questions.map((q, k) => ({ year: q.date.slice(0, 4), label: null, value: answers[k] }))}
          total={questions.length}
          cfg={{
            label: "推し議員診断", path: "/oshi-giin/", titleShown: "私に近い衆議院議員", titleHidden: "私と議員の一致率",
            noun: "議員", file: "oshi-giin.png", lead: `${questions.length}つの採決、`,
            text: (top, show) => show && top
              ? `推し議員診断をやってみた。実際の採決で私にいちばん近い衆議院議員は${top.name}議員（一致率${top.raw}%）。あなたは誰に近い？`
              : `推し議員診断をやってみた。実際の採決で、いちばん近い衆議院議員との一致率は${top?.raw ?? 0}%。あなたは誰に近い？`,
          }}
        />
      )}
    </div>
  );
}
