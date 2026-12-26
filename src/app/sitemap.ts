import type { MetadataRoute } from "next";
import { getBills, getMembers, getMemberDetailById } from "@/lib/data-loader";
import { GUIDES } from "@/content/guides";
import { SHIMEI } from "@/lib/shimei";
import { KAIHA } from "@/lib/kaiha";

export const dynamic = "force-static";

const BASE = "https://whosvoted.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["/", "/bills/", "/members/", "/guide/", "/oshi-giin/", "/about/", "/privacy/", "/contact/", "/disclaimer/", "/shimei/", "/kaiha/", "/map/", "/senkyo/", "/shimei/nenpyo/", "/mine/", "/keireki/", "/oshi-seito/", "/news/"];
  return [
    ...fixed.map((p) => ({ url: BASE + p })),
    ...GUIDES.map((g) => ({ url: `${BASE}/guide/${g.slug}/`, lastModified: g.updated })),
    ...KAIHA.map((k) => ({ url: `${BASE}/kaiha/${k.id}/` })),
    ...SHIMEI.map((x) => ({ url: `${BASE}/shimei/${x.id}/` })),
    ...getBills().map((b) => ({ url: `${BASE}/bill/${b.id}/` })),
    ...getMembers().filter((m) => (getMemberDetailById(m.id ?? "")?.votes.length ?? 0) >= 3).map((m) => ({ url: `${BASE}/member/${m.id}/` })),
  ];
}
