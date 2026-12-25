import Link from "next/link";
import VoteTally from "./VoteTally";
import type { BillSummary } from "@/lib/data-loader";

function short(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${y}.${m}.${d}`;
}

// 採決の一覧の1行。カードではなく、新聞のデータ面のような表の行として見せる
export default function BillRow({ bill, kind }: { bill: BillSummary; kind?: string }) {
  const passed = bill.yea_count > bill.nay_count;
  return (
    <li className="row">
      <Link href={`/bill/${bill.id}/`} className="group grid grid-cols-[5.5rem_1fr] md:grid-cols-[6.5rem_1fr_11rem] gap-x-4 gap-y-2 py-4 items-start">
        <span className="num text-[13px] text-ink-mute pt-[2px]">{short(bill.date)}</span>
        <span>
          {kind && <span className="block text-[11px] text-ink-mute tracking-wider mb-0.5">{kind}</span>}
          <span className="font-serif text-[15px] md:text-[16px] leading-snug group-hover:underline decoration-1 underline-offset-4">{bill.bill_name}</span>
        </span>
        <span className="col-start-2 md:col-start-3">
          <span className="flex items-baseline justify-between text-[12px] num mb-1">
            <span>賛成 <b className="font-medium text-ink">{bill.yea_count}</b></span>
            <span className={passed ? "text-ink-mute" : "text-nay"}>{passed ? "賛成多数" : "反対多数"}</span>
            <span>反対 <b className="font-medium text-nay">{bill.nay_count}</b></span>
          </span>
          <VoteTally yea={bill.yea_count} nay={bill.nay_count} size="sm" />
        </span>
      </Link>
    </li>
  );
}
