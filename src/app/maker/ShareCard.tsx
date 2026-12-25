"use client";
// 結果を1枚の画像（1200×675）にして共有する。画像はこの端末の中で作り、どこにも送らない。
import { useEffect, useRef, useState } from "react";

export type ShareRow = { name: string; faction: string | null; raw: number; n: number };
type Props = { rows: ShareRow[]; answers: { year: string; label: string | null; value: number | null }[]; total: number };

const W = 1200, H = 675;
const PAPER = "#F7F5F0", INK = "#1A1A1A", SOFT = "#5A564E", MUTE = "#8A857B", RULE = "#D9D5CC", NAY = "#1F4E8C", SEAL = "#C1272D";
const SERIF = '"Hiragino Mincho ProN","Yu Mincho","YuMincho","Noto Serif JP","Noto Serif CJK JP",serif';
const SANS = '"Hiragino Sans","Yu Gothic","Noto Sans JP","Noto Sans CJK JP",sans-serif';

function tablet(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, kind: "yea" | "nay" | "none", soft = false) {
  c.save();
  c.globalAlpha = soft ? 0.55 : 1;
  c.fillStyle = kind === "nay" ? NAY : kind === "yea" ? "#FFFFFF" : PAPER;
  c.fillRect(x, y, w, h);
  c.lineWidth = 2; c.strokeStyle = kind === "none" ? RULE : INK;
  if (kind === "none") c.setLineDash([5, 4]);
  c.strokeRect(x, y, w, h);
  c.restore();
}

function draw(c: CanvasRenderingContext2D, p: Props, showNames: boolean, showAnswers: boolean) {
  c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
  c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(28, 28, W - 56, H - 56);
  // 見出し
  c.fillStyle = MUTE; c.font = `500 22px ${SANS}`; c.textBaseline = "alphabetic";
  c.fillText("推し議員メーカー　|　衆議院の実際の記名投票で比べました", 72, 96);
  c.fillStyle = INK; c.font = `600 56px ${SERIF}`;
  c.fillText(showNames ? "私に近い衆議院議員" : "私と議員の一致率", 72, 172);

  // 上位3人
  const top = p.rows.slice(0, 3);
  let y = 250;
  top.forEach((r, i) => {
    c.strokeStyle = RULE; c.lineWidth = 2; c.beginPath(); c.moveTo(72, y - 44); c.lineTo(700, y - 44); c.stroke();
    c.fillStyle = MUTE; c.font = `500 30px ${SERIF}`; c.fillText(String(i + 1), 72, y + 4);
    c.fillStyle = INK;
    if (showNames) {
      c.font = `600 ${i === 0 ? 50 : 40}px ${SERIF}`; c.fillText(r.name, 124, y + 6);
      c.fillStyle = MUTE; c.font = `400 20px ${SANS}`; c.fillText(r.faction ?? "", 124, y + 36);
    } else {
      c.fillStyle = INK; c.fillRect(124, y - 30, i === 0 ? 220 : 180, i === 0 ? 40 : 32);
      c.fillStyle = MUTE; c.font = `400 20px ${SANS}`; c.fillText("（議員名は伏せています）", 124, y + 36);
    }
    c.fillStyle = INK; c.font = `600 ${i === 0 ? 64 : 48}px ${SERIF}`; c.textAlign = "right";
    c.fillText(`${r.raw}%`, 700, y + 8);
    c.fillStyle = MUTE; c.font = `400 18px ${SANS}`; c.fillText(`${r.n}問で比較`, 700, y + 36);
    c.textAlign = "left";
    y += i === 0 ? 130 : 110;
  });

  // 右：自分の答え（札の並び）
  const rx = 780;
  c.fillStyle = MUTE; c.font = `500 20px ${SANS}`;
  c.fillText(showAnswers ? "私の答え（白＝賛成・青＝反対）" : "答えた問い", rx, 220);
  p.answers.forEach((a, k) => {
    const x = rx + k * 46, ty = 250;
    if (showAnswers) {
      const kind = a.value === null || a.value === 0 ? "none" : a.value > 0 ? "yea" : "nay";
      tablet(c, x, ty, 30, 120, kind, a.value === 1 || a.value === -1);
    } else tablet(c, x, ty, 30, 120, a.value === null ? "none" : "yea");
    c.fillStyle = MUTE; c.font = `400 15px ${SANS}`; c.textAlign = "center";
    c.fillText(`'${a.year.slice(2)}`, x + 15, ty + 146); c.textAlign = "left";
  });
  // 誘い文句
  c.fillStyle = INK; c.font = `600 34px ${SERIF}`;
  c.fillText(`${p.total}つの採決、`, rx, 470);
  c.fillText("あなたならどう投票する？", rx, 516);
  c.fillStyle = INK; c.fillRect(rx, 552, 340, 56);
  c.fillStyle = "#FFFFFF"; c.font = `600 24px ${SANS}`; c.fillText("whosvoted.com/maker", rx + 24, 589);
  // 印
  c.save(); c.translate(1080, 120); c.rotate(-0.12);
  c.strokeStyle = SEAL; c.lineWidth = 3; c.strokeRect(-36, -36, 72, 72);
  c.fillStyle = SEAL; c.font = `600 26px ${SERIF}`; c.textAlign = "center"; c.fillText("記名", 0, 9);
  c.restore();
}

export default function ShareCard(p: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [showNames, setShowNames] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const c = ref.current?.getContext("2d");
    if (c) draw(c, p, showNames, showAnswers);
  }, [p, showNames, showAnswers]);

  const top = p.rows[0];
  const text = showNames
    ? `推し議員メーカーをやってみた。実際の採決で私にいちばん近い衆議院議員は${top.name}議員（一致率${top.raw}%）。あなたは誰に近い？`
    : `推し議員メーカーをやってみた。実際の採決で、いちばん近い衆議院議員との一致率は${top.raw}%。あなたは誰に近い？`;
  const url = "https://whosvoted.com/maker/";
  const intent = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

  const blob = () => new Promise<Blob | null>((res) => ref.current?.toBlob(res, "image/png"));
  const save = async () => {
    const b = await blob(); if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "oshi-giin.png"; a.click();
    setMsg("画像を保存しました。Xに投稿するときに、この画像を添えてください。");
  };
  const shareImage = async () => {
    const b = await blob(); if (!b) return;
    const file = new File([b], "oshi-giin.png", { type: "image/png" });
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (nav.canShare && nav.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: `${text}\n${url}` }); } catch { /* 取り消し */ }
    } else { await save(); }
  };

  return (
    <section className="mt-10 border-t border-ink pt-6">
      <p className="kicker">結果を画像で共有する</p>
      <h2 className="mt-2 text-[20px] md:text-[24px]">共有する前に、画像の中身を確かめてください</h2>
      <p className="mt-2 text-[13px] text-ink-soft leading-relaxed max-w-text">
        結果には、あなたの考えが表れます。議員名や自分の答えを載せるかどうかを選べます。画像はこの端末の中で作られ、このサイトには送られません。
      </p>
      <div className="mt-5 grid gap-6 md:grid-cols-[1fr_16rem] md:items-start">
        <canvas ref={ref} width={W} height={H} className="w-full h-auto border border-rule" aria-label="共有用の画像の見本" />
        <div className="space-y-4 text-[14px]">
          <fieldset>
            <legend className="text-[12px] text-ink-mute mb-1">議員名</legend>
            <label className="flex gap-2 items-center py-1"><input type="radio" checked={showNames} onChange={() => setShowNames(true)} />載せる</label>
            <label className="flex gap-2 items-center py-1"><input type="radio" checked={!showNames} onChange={() => setShowNames(false)} />伏せる（一致率だけ）</label>
          </fieldset>
          <fieldset>
            <legend className="text-[12px] text-ink-mute mb-1">自分の答え（賛成・反対）</legend>
            <label className="flex gap-2 items-center py-1"><input type="radio" checked={!showAnswers} onChange={() => setShowAnswers(false)} />載せない</label>
            <label className="flex gap-2 items-center py-1"><input type="radio" checked={showAnswers} onChange={() => setShowAnswers(true)} />載せる</label>
          </fieldset>
          <div className="flex flex-col gap-2 pt-2">
            <button onClick={shareImage} className="btn">画像をXなどで共有する</button>
            <button onClick={save} className="btn-ghost">画像を保存する</button>
            <a href={intent} target="_blank" rel="noopener noreferrer" className="text-[13px] link">文章とリンクだけXに投稿する</a>
          </div>
          {msg && <p className="text-[12px] text-ink-soft">{msg}</p>}
        </div>
      </div>
    </section>
  );
}
