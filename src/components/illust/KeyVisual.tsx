// トップのキービジュアル：議場の演壇と投票箱、白票・青票の木札。
// 編集部オリジナルの線画（素材は使っていない）。政党の色は使わず、賛成＝白、反対＝藍のみ。
const INK = "#1A1A1A";
const NAY = "#1F4E8C";
const PAPER = "#F7F5F0";
const SHEET = "#FFFFFF";
const RULE = "#D9D5CC";

function Tablet({ x, y, r, nay }: { x: number; y: number; r: number; nay?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-13} y={-46} width={26} height={92} fill={nay ? NAY : SHEET} stroke={INK} strokeWidth={1.6} />
      {/* 札に書かれた名前を、字ではなく線で表す */}
      {[-30, -18, -6, 6, 18].map((dy) => (
        <line key={dy} x1={0} x2={0} y1={dy} y2={dy + 7} stroke={nay ? SHEET : INK} strokeWidth={2.2} strokeLinecap="square" opacity={0.85} />
      ))}
      <circle cx={0} cy={-38} r={2.4} fill={PAPER} stroke={INK} strokeWidth={1} />
    </g>
  );
}

export default function KeyVisual({ className = "" }: { className?: string }) {
  // 背景の議席（半円に並ぶ小さな四角）
  const seats: { x: number; y: number; a: number }[] = [];
  const cx = 300, cy = 330;
  [150, 182, 214, 246, 278].forEach((rad, ri) => {
    const n = 14 + ri * 4;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI + (Math.PI * i) / n;
      seats.push({ x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a) * 0.62, a: (a * 180) / Math.PI + 90 });
    }
  });
  return (
    <svg viewBox="0 0 600 420" className={className} role="img" aria-label="議場の演壇に置かれた投票箱へ、白い木札と青い木札が投じられる様子の絵">
      {seats.map((s, i) => (
        <rect key={i} x={s.x - 4} y={s.y - 3} width={8} height={6} transform={`rotate(${s.a} ${s.x} ${s.y})`} fill="none" stroke={RULE} strokeWidth={1.2} />
      ))}
      {/* 演壇 */}
      <path d="M150 300 H450 L470 410 H130 Z" fill={PAPER} stroke={INK} strokeWidth={1.8} />
      <line x1={140} y1={350} x2={460} y2={350} stroke={INK} strokeWidth={1} />
      <rect x={140} y={290} width={320} height={12} fill={SHEET} stroke={INK} strokeWidth={1.8} />
      {/* 投票箱 */}
      <path d="M232 214 L300 196 L368 214 L368 292 L232 292 Z" fill={SHEET} stroke={INK} strokeWidth={1.8} />
      <path d="M232 214 L300 232 L368 214" fill="none" stroke={INK} strokeWidth={1.4} />
      <line x1={300} y1={232} x2={300} y2={292} stroke={INK} strokeWidth={1.2} />
      <rect x={282} y={209} width={36} height={6} transform="skewY(-2)" fill={INK} />
      {/* 投じられる木札 */}
      <Tablet x={300} y={150} r={4} />
      <Tablet x={238} y={96} r={-16} nay />
      <Tablet x={362} y={84} r={14} />
      <Tablet x={180} y={176} r={-30} />
      <Tablet x={420} y={168} r={26} nay />
      {/* 朱の印：数えた札 */}
      <g transform="translate(486 76) rotate(-8)">
        <rect x={-22} y={-22} width={44} height={44} fill="none" stroke="#C1272D" strokeWidth={2} />
        <text x={0} y={7} textAnchor="middle" fontSize={20} fill="#C1272D" fontFamily="serif">記名</text>
      </g>
    </svg>
  );
}
