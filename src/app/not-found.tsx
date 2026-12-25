import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-4 md:px-6 pt-16 pb-10">
      <p className="kicker">404</p>
      <h1 className="mt-3 text-[26px] md:text-[32px]">このページは見つかりませんでした</h1>
      <p className="mt-4 text-[15px] text-ink-soft max-w-text leading-relaxed">
        アドレスが変わったか、削除された可能性があります。採決の一覧か議員の一覧から探してみてください。
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/bills/" className="btn">採決の一覧</Link>
        <Link href="/members/" className="btn-ghost">議員の一覧</Link>
      </div>
    </div>
  );
}
