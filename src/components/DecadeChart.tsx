// 年代ごとの記名投票の件数（横棒）
export default function DecadeChart({ rows }: { rows: { label: string; count: number }[] }) {
  const max = Math.max(...rows.map((r) => r.count));
  return (
    <table className="w-full text-[13px] num">
      <caption className="sr-only">年代ごとの記名投票の件数</caption>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-b border-rule last:border-0">
            <th scope="row" className="text-left font-normal text-ink-soft py-1.5 w-20">{r.label}</th>
            <td className="py-1.5">
              <div className="flex items-center gap-2">
                <div className="h-[9px] bg-ink" style={{ width: `${(r.count / max) * 100}%` }} />
                <span className="text-ink-soft">{r.count}</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
