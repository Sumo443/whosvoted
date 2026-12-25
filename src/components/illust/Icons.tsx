// 「できること」の小さな挿絵。編集部オリジナルの線画。
const S = { fill: "none", stroke: "#1A1A1A", strokeWidth: 1.6 } as const;
const NAY = "#1F4E8C";

export function IconBill() { // 採決：白票と青票の札
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden>
      <rect x={16} y={8} width={14} height={46} {...S} fill="#fff" transform="rotate(-8 23 31)" />
      <rect x={34} y={10} width={14} height={46} {...S} fill={NAY} transform="rotate(7 41 33)" />
    </svg>
  );
}
export function IconMember() { // 議員：議員バッジと名札
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden>
      <circle cx={22} cy={22} r={10} {...S} />
      <circle cx={22} cy={22} r={4} {...S} />
      <rect x={30} y={30} width={26} height={22} {...S} fill="#fff" />
      <line x1={35} y1={38} x2={51} y2={38} {...S} />
      <line x1={35} y1={45} x2={46} y2={45} {...S} />
    </svg>
  );
}
export function IconShimei() { // 首相指名：投票用紙と筆
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden>
      <rect x={12} y={10} width={30} height={42} {...S} fill="#fff" />
      <line x1={27} y1={18} x2={27} y2={44} stroke="#1A1A1A" strokeWidth={3} />
      <path d="M44 50 L56 14 L60 16 L48 52 Z" {...S} />
      <path d="M44 50 L46 56 L48 52" {...S} />
    </svg>
  );
}
export function IconMap() { // 地元：碁盤の地図とピン
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden>
      {[[8,36],[18,36],[18,26],[28,26],[28,36],[38,36],[38,46],[48,46]].map(([x,y],i)=>(
        <rect key={i} x={x} y={y} width={9} height={9} {...S} fill={i===4?NAY:"#fff"} />
      ))}
      <path d="M32 6 a8 8 0 0 1 8 8 c0 6 -8 14 -8 14 s-8 -8 -8 -14 a8 8 0 0 1 8 -8 z" {...S} fill="#fff" />
      <circle cx={32} cy={14} r={2.5} {...S} />
    </svg>
  );
}
export function IconCount() { // カウンター：日めくり
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14" aria-hidden>
      <rect x={12} y={14} width={40} height={40} {...S} fill="#fff" />
      <line x1={12} y1={24} x2={52} y2={24} {...S} />
      <line x1={22} y1={8} x2={22} y2={18} {...S} />
      <line x1={42} y1={8} x2={42} y2={18} {...S} />
      <text x={32} y={46} textAnchor="middle" fontSize={16} fontFamily="serif" fill="#1A1A1A">273</text>
    </svg>
  );
}

export function MakerArt() { // メーカー：8枚の札と、それに並ぶ議員の札
  const mine = [1, 1, -1, 1, -1, -1, 1, 1];
  return (
    <svg viewBox="0 0 300 150" className="w-full max-w-[300px] h-auto" aria-hidden>
      {mine.map((v, i) => (
        <rect key={i} x={10 + i * 36} y={14} width={22} height={60} fill={v > 0 ? "#fff" : NAY} stroke="#1A1A1A" strokeWidth={1.6} />
      ))}
      {mine.map((v, i) => {
        const same = i !== 2 && i !== 6;
        const w = same ? v : -v;
        return <rect key={i} x={10 + i * 36} y={84} width={22} height={60} fill={w > 0 ? "#fff" : NAY} stroke="#1A1A1A" strokeWidth={1.6} opacity={same ? 1 : 0.35} />;
      })}
      <line x1={4} y1={79} x2={296} y2={79} stroke="#C1272D" strokeWidth={1.4} strokeDasharray="4 3" />
    </svg>
  );
}
