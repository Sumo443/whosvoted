"use client";
// 推し政党診断。答えはこの端末の中だけで計算し、どこにも送らず、保存もしない。
import { useMemo, useState } from "react";
import Link from "next/link";
import { SEITO_QUESTIONS as QS, PARTIES, type Party } from "@/content/seito-questions";
import { closeness, type AnswerValue } from "@/lib/maker-score";
import ShareCard from "@/components/ShareCard";

const SCALE: { value: AnswerValue; label: string }[] = [
  { value: 2, label: "賛成" },
  { value: 1, label: "どちらかといえば賛成" },
  { value: 0, label: "決められない" },
  { value: -1, label: "どちらかといえば反対" },
  { value: -2, label: "反対" },
];
const jd = (s: string) => { const [y, m, d] = s.split("-").map(Number); return `${y}年${m}月${d}日`; };
const ANS = (v: AnswerValue | null) => (v === null ? "飛ばした" : SCALE.find((s) => s.value === v)!.label);

// 2026年の衆議院の採決で、自民と維新の賛否はすべて同じだったため、1つにまとめて示す
const GROUPS: { ids: Party[]; name: string; note?: string }[] = [
  { ids: ["jimin", "ishin"], name: "自民党・日本維新の会", note: "この診断で使った法案では、2つの会派の賛否がすべて同じでした（2026年に衆議院で賛否が分かれた法案でも、すべて同じ態度です）。" },
  { ids: ["chudo"], name: "中道" },
  { ids: ["kokumin"], name: "国民民主党" },
  { ids: ["sansei"], name: "参政党" },
  { ids: ["mirai"], name: "チームみらい" },
  { ids: ["kyosan"], name: "日本共産党" },
];

export default function SeitoApp() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(AnswerValue | null)[]>(() => QS.map(() => null));

  const results = useMemo(() => {
    if (step !== "result") return [];
    return GROUPS.map((g) => {
      const p = g.ids[0];
      let sum = 0, n = 0;
      QS.forEach((q, k) => {
        const a = answers[k], v = q.votes[p];
        if (a === null || a === 0 || v === 0) return;
        sum += closeness(a, v === 1 ? "賛成" : "反対"); n++;
      });
      return { ...g, raw: n ? Math.round((sum / n) * 100) : 0, n };
    }).filter((r) => r.n >= 3).sort((a, b) => b.raw - a.raw || b.n - a.n);
  }, [step, answers]);

  const choose = (v: AnswerValue | null) => {
    const next = answers.slice(); next[i] = v; setAnswers(next);
    if (i < QS.length - 1) setI(i + 1); else setStep("result");
  };
  const restart = () => { setAnswers(QS.map(() => null)); setI(0); setStep("intro"); };

  if (step === "intro") {
    return (
      <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-10">
        <header className="border-b border-ink pb-6">
          <p className="kicker">推し政党診断</p>
          <h1 className="mt-2 text-[28px] md:text-[38px] leading-snug">あの法案、あなたなら<br className="sm:hidden" />賛成？反対？</h1>
        </header>
        <div className="grid gap-10 md:grid-cols-[1fr_20rem] mt-8">
          <div className="article max-w-text">
            <p>2026年に衆議院で採決された{QS.length}の法案を、身近な場面とともに紹介します。賛成か反対かを答えると、各会派が本会議で実際に入れた賛否と比べて、あなたの答えに近い順に並べます。</p>
            <p>どの会派がどちらに入れたかは、衆議院が「議案審議経過情報」で公表している記録だけを使っています。このサイトが政党の考えを推し量って点をつけることはしていません。結果のページで、問いごとの根拠を確かめられます。</p>
            <p className="note">結果は、限られた法案での賛否の一致を示すものです。投票先を勧めるものではありません。答えはこの端末の中だけで計算し、どこにも送らず、保存もしません。<Link href="/guide/seito-method/">計算のしかたと、使った法案の選び方</Link></p>
            <button onClick={() => setStep("quiz")} className="btn mt-2">はじめる（約3分）</button>
          </div>
          <aside className="md:border-l md:border-rule md:pl-8">
            <p className="kicker mb-3">比べる会派</p>
            <ul className="text-[14px]">
              {PARTIES.map((p) => <li key={p.id} className="border-t border-rule py-2">{p.kaiha}</li>)}
            </ul>
            <p className="mt-3 text-[12px] text-ink-mute leading-relaxed">所属議員が2人の「志士の会」は、2026年秋にできた会派で、比べられる法案が少ないため外しています。</p>
          </aside>
        </div>
      </div>
    );
  }

  if (step === "quiz") {
    const q = QS[i];
    return (
      <div className="mx-auto max-w-text px-4 pt-8 pb-10">
        <div className="flex items-center justify-between text-[12px] text-ink-mute num">
          <span>{i + 1} / {QS.length}</span>
          <button onClick={() => (i > 0 ? setI(i - 1) : setStep("intro"))} className="hover:underline">← 前へ</button>
        </div>
        <div className="mt-2 h-px bg-rule"><div className="h-px bg-ink" style={{ width: `${((i + 1) / QS.length) * 100}%` }} /></div>
        <p className="mt-8 text-[14px] text-ink-soft">{q.scene}</p>
        <h1 className="mt-3 text-[20px] md:text-[24px] leading-[1.6]">{q.policy}</h1>
        <p className="mt-3 text-[12px] text-ink-mute leading-relaxed">もとになった法案：{q.bill}（{q.by}提出）</p>
        <fieldset className="mt-8">
          <legend className="sr-only">あなたの答え</legend>
          <div className="border-t border-ink">
            {SCALE.map((s) => (
              <button key={s.value} onClick={() => choose(s.value)}
                className={`w-full flex items-center justify-between border-b border-rule px-1 py-3.5 text-left text-[15px] hover:bg-sheet ${answers[i] === s.value ? "bg-sheet font-medium" : ""}`}>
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

  const answered = answers.filter((a) => a !== null && a !== 0).length;
  return (
    <div className="mx-auto max-w-page px-4 md:px-6 pt-10 pb-10">
      <header className="border-b border-ink pb-6">
        <p className="kicker">推し政党診断　結果</p>
        <h1 className="mt-2 text-[26px] md:text-[34px]">あなたの答えに近い会派</h1>
        <p className="mt-3 text-[14px] text-ink-soft num">賛成か反対かを答えた問い {answered} / {QS.length}</p>
      </header>
      {results.length === 0 ? (
        <div className="py-12 max-w-text">
          <p className="text-[15px] leading-relaxed">比べられる会派がありませんでした。賛成か反対かを3問以上答えると比べられます。</p>
          <button onClick={restart} className="btn mt-6">もう一度答える</button>
        </div>
      ) : (
        <>
          <ol className="mt-6 max-w-3xl">
            {results.map((r, k) => (
              <li key={r.name} className="border-b border-rule py-3 grid grid-cols-[2rem_1fr_auto] gap-3 items-center">
                <span className="num text-ink-mute">{k + 1}</span>
                <span>
                  <span className="font-serif text-[17px]">{r.name}</span>
                  <span className="mt-1.5 block h-2.5 border border-ink"><span className="block h-full bg-ink" style={{ width: `${r.raw}%` }} /></span>
                  {r.note && <span className="block mt-1 text-[11px] text-ink-mute leading-relaxed">{r.note}</span>}
                </span>
                <span className="num text-right"><span className="font-serif text-[22px]">{r.raw}</span>%<span className="block text-[11px] text-ink-mute">{r.n}問で比較</span></span>
              </li>
            ))}
          </ol>

          <section className="mt-12">
            <div className="section-head"><h2>判定の根拠：各会派の実際の賛否</h2></div>
            <p className="mt-3 text-[13px] text-ink-mute max-w-text leading-relaxed">衆議院本会議での各会派の賛否です。会派が反対した理由はさまざまで、法案の一部に反対した場合や、別の案を出していた場合もあります。</p>
            <ol className="mt-4">
              {QS.map((q, k) => (
                <li key={k} className="border-b border-rule py-4">
                  <p className="text-[12px] text-ink-mute num">問{k + 1}　{jd(q.date)}　{q.result}　<span className="text-ink">あなた：{ANS(answers[k])}</span></p>
                  <p className="mt-1 text-[15px] leading-relaxed">{q.policy}</p>
                  <p className="mt-2 text-[13px] leading-relaxed">
                    <span className="mr-3">賛成：{PARTIES.filter((p) => q.votes[p.id] === 1).map((p) => p.name).join("・") || "—"}</span>
                    <span className="text-nay">反対：{PARTIES.filter((p) => q.votes[p.id] === -1).map((p) => p.name).join("・") || "—"}</span>
                    {PARTIES.some((p) => q.votes[p.id] === 0) && <span className="ml-3 text-ink-mute">記録なし：{PARTIES.filter((p) => q.votes[p.id] === 0).map((p) => p.name).join("・")}</span>}
                  </p>
                  <p className="mt-1 text-[12px]"><a href={q.keika} target="_blank" rel="noopener noreferrer" className="link">衆議院「{q.bill.length > 30 ? q.bill.slice(0, 30) + "…" : q.bill}」の審議経過</a></p>
                </li>
              ))}
            </ol>
            <button onClick={restart} className="btn-ghost mt-6">もう一度答える</button>
          </section>

          <ShareCard
            rows={results.map((r) => ({ name: r.name, faction: null, raw: r.raw, n: r.n }))}
            answers={QS.map((_, k) => ({ year: "", label: `${k + 1}`, value: answers[k] }))}
            total={QS.length}
            cfg={{
              label: "推し政党診断", path: "/oshi-seito/", titleShown: "私の答えに近い会派", titleHidden: "私と会派の一致率",
              noun: "会派", file: "oshi-seito.png", lead: `${QS.length}の法案、`,
              text: (top, show) => show && top
                ? `推し政党診断をやってみた。2026年の法案への賛否で、私の答えにいちばん近い会派は${top.name}（一致率${top.raw}%）。あなたは？`
                : `推し政党診断をやってみた。2026年の法案への賛否で、いちばん近い会派との一致率は${top?.raw ?? 0}%。あなたは？`,
            }}
          />
        </>
      )}
    </div>
  );
}
