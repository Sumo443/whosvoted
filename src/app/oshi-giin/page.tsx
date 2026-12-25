import type { Metadata } from "next";
import MakerApp from "./MakerApp";

export const metadata: Metadata = {
  title: "推し議員診断　実際の採決であなたに近い議員を探す",
  description: "衆議院で実際に記名投票が行われた8つの採決について答えると、同じ票を入れた今の衆議院議員を一致した割合の順に並べます。計算方法も公開しています。",
  alternates: { canonical: "/oshi-giin/" },
};

export default function MakerPage() {
  return <MakerApp />;
}
