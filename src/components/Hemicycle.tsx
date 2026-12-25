// 議場の座席に見立てて、投票した議員を1人1つの点で並べる。
// 白は賛成（白票）、青は反対（青票）。今の任期の採決では会派ごとにまとめて並べる。

type Seat = { vote: "yea" | "nay"; faction?: string };

function layout(n: number, rows: number) {
  // 外側の列ほど座席が多くなるように配分する
  const radii = Array.from({ length: rows }, (_, i) => 0.42 + (0.58 * i) / (rows - 1));
  const sum = radii.reduce((a, b) => a + b, 0);
  let counts = radii.map((r) => Math.floor((n * r) / sum));
  let rest = n - counts.reduce((a, b) => a + b, 0);
  for (let i = rows - 1; rest > 0; i = (i - 1 + rows) % rows, rest--) counts[i]++;
  const pts: { x: number; y: number; a: number }[] = [];
  radii.forEach((r, i) => {
    const c = counts[i];
    for (let k = 0; k < c; k++) {
      const a = Math.PI - (Math.PI * (k + 0.5)) / c;
      pts.push({ x: r * Math.cos(a), y: r * Math.sin(a), a });
    }
  });
  // 左から右へ（角度の大きい順）並べる
  pts.sort((p, q) => q.a - p.a);
  return pts;
}

export default function Hemicycle({ seats, caption }: { seats: Seat[]; caption?: string }) {
  const n = seats.length;
  const rows = n > 300 ? 9 : n > 150 ? 7 : 5;
  const pts = layout(n, rows);
  const W = 400, H = 210, R = 190;
  const dot = n > 300 ? 3.6 : 4.4;
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={caption || "議場の座席図"}>
        {pts.map((p, i) => {
          const s = seats[i];
          if (!s) return null;
          return (
            <circle
              key={i}
              cx={W / 2 + p.x * R}
              cy={H - 8 - p.y * R}
              r={dot}
              fill={s.vote === "yea" ? "#FFFFFF" : "#1F4E8C"}
              stroke="#1A1A1A"
              strokeWidth={s.vote === "yea" ? 0.9 : 0.4}
            >
              {s.faction ? <title>{s.faction}</title> : null}
            </circle>
          );
        })}
        <line x1={W / 2 - R * 0.36} x2={W / 2 + R * 0.36} y1={H - 2} y2={H - 2} stroke="#1A1A1A" strokeWidth={0.8} />
      </svg>
      {caption && <figcaption className="mt-2 text-[12px] text-ink-mute">{caption}</figcaption>}
    </figure>
  );
}
