// 賛成（白票）と反対（青票）の割合を、1本の帯で示す
export default function VoteTally({ yea, nay, size = "md" }: { yea: number; nay: number; size?: "sm" | "md" }) {
  const total = yea + nay || 1;
  const y = (yea / total) * 100;
  const h = size === "sm" ? "h-[6px]" : "h-[10px]";
  return (
    <div className={`relative flex w-full border border-ink ${h}`} role="img" aria-label={`賛成${yea}、反対${nay}`}>
      <div className="bg-sheet" style={{ width: `${y}%` }} />
      <div className="bg-nay" style={{ width: `${100 - y}%` }} />
      <div className="absolute inset-y-[-3px] left-1/2 w-px bg-ink/50" aria-hidden />
    </div>
  );
}
