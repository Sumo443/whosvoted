import type { Metadata } from "next";
import MembersBrowser from "./MembersBrowser";

export const metadata: Metadata = {
  title: "議員の一覧",
  description: "今の衆議院議員465人の一覧。会派や名前で絞り込み、一人ひとりの記名投票の記録を見られます。",
  alternates: { canonical: "/members/" },
};

export default function MembersPage() {
  return <MembersBrowser />;
}
