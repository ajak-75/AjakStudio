import type { MetadataRoute } from "next";

import { menus } from "@/config/brand";
import { locales } from "@/i18n";
import { SITE_URL } from "@/lib/env";

/**
 * `/sitemap.xml` for the static export.
 *
 * Only public pages are listed: the four menu pages (home, apps & games,
 * channels, studio) for both locales — eight URLs. The old games, k-culture,
 * news and contact addresses are permanent redirects to `/apps/` and `/about/`,
 * so they are not listed. The Control Center is never listed and is not part
 * of the production export at all.
 */

export const dynamic = "force-static";

/** Menu pages that exist as their own route, in menu order. */
const MENU_PAGES = menus.map((menu) => menu.path).filter((path) => path.length > 0);

/** No app has its own introduction page; locked apps link nowhere. */
const DETAIL_PAGES: string[] = [];

const PRIORITY: Record<string, number> = {
  "": 1,
  apps: 0.9,
  media: 0.7,
  about: 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = ["", ...MENU_PAGES, ...DETAIL_PAGES];

  return locales.flatMap((locale) =>
    pages.map((path) => {
      const tail = path ? `${path}/` : "";
      return {
        url: `${SITE_URL}/${locale}/${tail}`,
        lastModified,
        changeFrequency: path ? ("monthly" as const) : ("weekly" as const),
        priority: PRIORITY[path] ?? 0.5,
      };
    }),
  );
}
