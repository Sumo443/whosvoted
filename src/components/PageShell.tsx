import Link from "next/link";

// 運営者情報などの固定ページの枠
export default function PageShell({ kicker, title, lead, updated, children }: { kicker: string; title: string; lead?: string; updated?: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">{kicker}</p>
        <h1 className="mt-3 text-[26px] md:text-[34px] leading-snug">{title}</h1>
        {lead && <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">{lead}</p>}
        {updated && <p className="mt-3 text-[12px] text-ink-mute">最終更新 {updated}</p>}
      </header>
      <div className="article max-w-text">{children}</div>
    </article>
  );
}
