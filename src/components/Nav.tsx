"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import Wordmark from "./Wordmark";

const ITEMS = [
  { href: "/bills/", label: "採決" },
  { href: "/members/", label: "議員" },
  { href: "/shimei/", label: "首相指名" },
  { href: "/guide/", label: "読み方" },
  { href: "/oshi-giin/", label: "推し議員診断" },
];

export default function Nav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");
  const path = usePathname() || "/";
  const on = (href: string) => path.startsWith(href.replace(/\/$/, "")) && href !== "/";

  return (
    <header className="relative bg-paper border-b border-ink">
      <div className="mx-auto max-w-page px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" aria-label="WHO VOTED トップ" className="flex items-baseline gap-3">
            <Wordmark />
            <span className="hidden sm:inline text-[11px] text-ink-mute tracking-wider">衆議院 記名投票の記録</span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-[14px]">
            {ITEMS.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                className={`py-4 border-b-2 -mb-px ${on(it.href) ? "border-ink text-ink" : "border-transparent text-ink-soft hover:text-ink"}`}
              >
                {it.label}
              </Link>
            ))}
          </nav>
          <details ref={menu} className="md:hidden group">
            <summary className="list-none cursor-pointer -mr-2 px-2 py-2 text-[13px] text-ink [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">メニュー</span>
              <span className="hidden group-open:inline">閉じる</span>
            </summary>
            <nav className="absolute left-0 right-0 top-14 z-40 border-y border-ink bg-paper">
              <ul className="px-4">
                {ITEMS.map((it) => (
                  <li key={it.href} className="border-b border-rule last:border-0">
                    <Link href={it.href} onClick={close} className="flex justify-between py-3.5 text-[15px]">
                      {it.label}
                      <span aria-hidden className="text-ink-mute">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
