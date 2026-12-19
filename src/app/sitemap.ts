import type { MetadataRoute } from "next";

import { CASE_STUDIES, PROFILE } from "@/content/site";
import { caseStudyHref } from "@/lib/links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `${PROFILE.siteUrl}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`;
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...CASE_STUDIES.map((study) => ({
      url: `${base}${caseStudyHref(study.slug)}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
