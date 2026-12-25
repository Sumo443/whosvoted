import Link from "next/link";
import { GUIDES } from "@/content/guides";
import { SITE } from "@/lib/site";
import { formatDate } from "@/lib/format";
import JsonLd, { breadcrumb } from "@/components/JsonLd";

// 読み物ページの共通の枠
export default function ArticleShell({ slug, children, kicker = "記録の読み方" }: { slug: string; children: React.ReactNode; kicker?: string }) {
  const idx = GUIDES.findIndex((g) => g.slug === slug);
  const g = GUIDES[idx];
  const next = GUIDES[idx + 1];
  return (
    <article className="mx-auto max-w-page px-4 md:px-6 pt-6 pb-10">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.summary,
        dateModified: g.updated, inLanguage: "ja",
        author: { "@type": "Organization", name: SITE.operatorName, url: SITE.url + "/about/" },
        publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        mainEntityOfPage: `${SITE.url}/guide/${slug}/`,
      }} />
      <JsonLd data={breadcrumb([{ name: "トップ", path: "/" }, { name: "記録の読み方", path: "/guide/" }, { name: g.title, path: `/guide/${slug}/` }])} />
      <nav className="text-[12px] text-ink-mute mb-6" aria-label="現在地">
        <Link href="/" className="hover:underline">トップ</Link>
        <span className="mx-2">/</span>
        <Link href="/guide/" className="hover:underline">記録の読み方</Link>
      </nav>
      <header className="border-b border-ink pb-6 max-w-3xl">
        <p className="kicker">{kicker}　{String(idx + 1).padStart(2, "0")}</p>
        <h1 className="mt-3 text-[26px] md:text-[36px] leading-[1.45]">{g.title}</h1>
        <p className="mt-4 text-[15px] text-ink-soft leading-relaxed">{g.summary}</p>
        <p className="mt-4 text-[12px] text-ink-mute">
          文・{SITE.operatorName}　更新 {formatDate(g.updated)}
        </p>
      </header>
      <div className="grid gap-12 md:grid-cols-[1fr_16rem] mt-4">
        <div className="article max-w-text min-w-0">{children}</div>
        <aside className="md:pt-10">
          <p className="kicker mb-2">記録の読み方</p>
          <ol className="text-[13px]">
            {GUIDES.map((x, i) => (
              <li key={x.slug} className="border-t border-rule">
                {x.slug === slug ? (
                  <span className="block py-2 font-medium">{String(i + 1).padStart(2, "0")}　{x.title}</span>
                ) : (
                  <Link href={`/guide/${x.slug}/`} className="block py-2 text-ink-soft hover:text-ink hover:underline">{String(i + 1).padStart(2, "0")}　{x.title}</Link>
                )}
              </li>
            ))}
          </ol>
        </aside>
      </div>
      {next && (
        <div className="mt-14 border-t border-ink pt-4 max-w-text">
          <p className="kicker">次に読む</p>
          <Link href={`/guide/${next.slug}/`} className="font-serif text-[18px] hover:underline">{next.title}</Link>
        </div>
      )}
    </article>
  );
}
