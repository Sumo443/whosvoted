// 記名投票のしくみの図解（3段階）。編集部オリジナル。
const INK = "#1A1A1A", NAY = "#1F4E8C";
const S = { fill: "none", stroke: INK, strokeWidth: 1.6 } as const;

function Step1() { // 議員は札を2枚持つ
  return (
    <svg viewBox="0 0 160 104" className="h-full w-auto" aria-hidden>
      <rect x={52} y={14} width={20} height={72} {...S} fill="#fff" />
      <rect x={88} y={14} width={20} height={72} {...S} fill={NAY} />
    </svg>
  );
}
function Step2() { // 演壇の投票箱に1枚入れる
  return (
    <svg viewBox="0 0 160 104" className="h-full w-auto" aria-hidden>
      <path d="M40 60 L80 50 L120 60 L120 96 L40 96 Z" {...S} fill="#fff" />
      <rect x={70} y={53} width={20} height={4} fill={INK} />
      <rect x={70} y={6} width={18} height={40} {...S} fill="#fff" transform="rotate(6 79 26)" />
      <path d="M79 46 v4" {...S} />
    </svg>
  );
}
function Step3() { // 札の名前が会議録に残る
  return (
    <svg viewBox="0 0 160 104" className="h-full w-auto" aria-hidden>
      <rect x={34} y={8} width={92} height={92} {...S} fill="#fff" />
      {[22, 34, 46, 58, 70, 82].map((y, i) => (
        <line key={y} x1={46} x2={i % 2 ? 98 : 112} y1={y} y2={y} stroke={i === 0 ? INK : "#8A857B"} strokeWidth={i === 0 ? 2 : 1.4} />
      ))}
      <rect x={96} y={64} width={22} height={22} fill="none" stroke="#C1272D" strokeWidth={1.6} transform="rotate(-8 107 75)" />
    </svg>
  );
}

export default function HowItWorks() {
  const steps = [
    { fig: <Step1 />, t: "議員は札を2枚持つ", d: "名前を書いた白い札（賛成）と青い札（反対）を、一人ひとりが持っています。" },
    { fig: <Step2 />, t: "演壇で1枚を投じる", d: "議長の指示で、議員は順に演壇へ上がり、どちらか1枚を投票箱に入れます。" },
    { fig: <Step3 />, t: "名前が会議録に残る", d: "数えた札の名前は会議録に載ります。このサイトはそれを読み取って並べています。" },
  ];
  return (
    <ol className="grid md:grid-cols-3 gap-px bg-rule border border-rule">
      {steps.map((s, i) => (
        <li key={i} className="bg-paper p-5 md:p-6">
          <div className="h-28 flex items-center">{s.fig}</div>
          <p className="mt-3 num font-serif text-ink-mute text-[13px]">{String(i + 1).padStart(2, "0")}</p>
          <p className="font-serif text-[17px] mt-1">{s.t}</p>
          <p className="text-[13px] text-ink-soft mt-1.5 leading-relaxed">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}
