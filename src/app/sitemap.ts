import type { MetadataRoute } from "next";

import { menus } from "@/config/brand";
import { locales } from "@/i18n";
import { SITE_URL } from "@/lib/env";

/**
 * `/sitemap.xml` for the static export.
 *
 * Only public pages are listed: the eight menu pages (HOME included) plus the
 * ABI introduction page, for both locales — eighteen URLs. The Control Center
 * is never listed and is not part of the production export at all.
 */

export const dynamic = "force-static";

/** Menu pages that exist as their own route, in menu order. */
const MENU_PAGES = menus.map((menu) => menu.path).filter((path) => path.length > 0);

/** Pages reachable from the apps list but not from the main menu. */
const DETAIL_PAGES = ["apps/abi"];

const PRIORITY: Record<string, number> = {
  "": 1,
  apps: 0.9,
  "apps/abi": 0.8,
  games: 0.8,
  "k-culture": 0.7,
  about: 0.7,
  media: 0.6,
  news: 0.5,
  contact: 0.6,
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
