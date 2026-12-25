import type { Metadata } from "next";
import BillsBrowser from "./BillsBrowser";

export const metadata: Metadata = {
  title: "採決の一覧",
  description: "1947年から今までに衆議院本会議で行われた記名投票の一覧。年・種類・言葉で絞り込めます。",
  alternates: { canonical: "/bills/" },
};

export default function BillsPage() {
  return <BillsBrowser />;
}
