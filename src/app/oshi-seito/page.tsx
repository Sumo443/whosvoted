import type { Metadata } from "next";
import SeitoApp from "./SeitoApp";

export const metadata: Metadata = {
  title: "推し政党診断　実際の法案の賛否で、あなたに近い会派を探す",
  description: "2026年に衆議院で採決された12の法案に答えると、各会派が実際に入れた賛否と比べて、あなたの考えに近い順に並べます。判定の根拠は衆議院が公表している会派ごとの賛否だけです。",
  alternates: { canonical: "/oshi-seito/" },
};

export default function Page() {
  return <SeitoApp />;
}
