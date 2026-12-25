import type { Metadata } from "next";
import { GUIDES } from "@/content/guides";

export function guideMetadata(slug: string): Metadata {
  const g = GUIDES.find((x) => x.slug === slug)!;
  return { title: g.title, description: g.summary, alternates: { canonical: `/guide/${slug}/` } };
}
