import Link from "next/link";
import type { News } from "@/content/news";

const jd = (s: string) => s.replace(/-/g, ".");

export default function NewsList({ items }: { items: News[] }) {
  return (
    <ul>
      {items.map((n, i) => (
        <li key={i} className="border-b border-rule py-3 grid grid-cols-[5.5rem_1fr] md:grid-cols-[6rem_5.5rem_1fr] gap-x-3 gap-y-1 items-baseline text-[14px]">
          <span className="num text-[12px] text-ink-mute">{jd(n.date)}</span>
          <span className="text-[11px] text-ink-soft md:order-none"><span className="border border-rule px-1.5 py-0.5 whitespace-nowrap">{n.kind}</span></span>
          <span className="col-span-2 md:col-span-1 leading-relaxed">
            {n.href ? <Link href={n.href} className="hover:underline">{n.text}</Link> : n.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
