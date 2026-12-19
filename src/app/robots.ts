import type { MetadataRoute } from "next";

import { PROFILE } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${PROFILE.siteUrl}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/sitemap.xml`,
  };
}
