// トップのキービジュアル：版画調の投票箱と、白票・青票の札。
// 画像は Canva で作成（public/illust/kv-ballot.jpg）。作成元を示すメタデータ（C2PA など）を
// 消さないよう、画像は再圧縮・変換せず Canva から書き出したまま置いている。
// 絵の紙色はページの地（#F7F5F0）とほぼ同じなので、左と上の端だけぼかして境目を消す。
// スマホでは右側（投票箱）を中心に切り出す。
export default function KeyVisual({ className = "" }: { className?: string }) {
  return (
    <div className={`aspect-square md:aspect-[4/3] overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/illust/kv-ballot.jpg"
        width={1200}
        height={900}
        alt="議場を背に、木の投票箱へ白い札と青い札が投じられる様子の絵"
        className="block w-full h-full object-cover object-right md:object-center"
        style={{
          maskImage: "linear-gradient(to right, transparent 0, #000 22%), linear-gradient(to bottom, transparent 0, #000 14%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0, #000 22%), linear-gradient(to bottom, transparent 0, #000 14%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}
