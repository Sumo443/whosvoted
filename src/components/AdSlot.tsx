import { SITE } from "@/lib/site";

// 審査が通るまでは何も出さない（空の広告枠は「作りかけ」に見えるため）
export default function AdSlot({ id, className = "" }: { id: string; className?: string }) {
  if (!SITE.adsEnabled) return null;
  return (
    <div className={`my-10 ${className}`} aria-label="広告">
      <p className="kicker mb-1">広告</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client="ca-pub-5129078857293408"
        data-ad-format="auto"
        data-full-width-responsive="true"
        id={id}
      />
    </div>
  );
}
