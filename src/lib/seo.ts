import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { localeMeta, type Locale } from "@/i18n";
import { SITE_URL } from "@/lib/env";

/**
 * Canonical origin. `NEXT_PUBLIC_SITE_URL` is injected at build time (see
 * `.env.production`); when it is missing the launch domain is used so a build
 * can never ship `localhost` into canonical, OG or hreflang tags.
 */

/** The one share card every page falls back to: 1200×630, the hojakdo hanji sheet (v2, 2026-12-30). */
export const OG_IMAGE_PATH = "/og/ajakstudio-1200x630-v2.jpg";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const OG_ALT: Record<Locale, string> = {
  ko: "따뜻한 한지 위에 소나무와 까치, 웃는 민화 호랑이를 담은 호작도와 Ajak Studio 워드마크",
  en: "Korean hojakdo folk art with pine branch, magpie and smiling tiger on warm hanji paper beside the Ajak Studio wordmark",
};

interface PageMetaInput {
  locale: Locale;
  /** Path below the locale prefix; `""` is the locale home. */
  path?: string;
  title: string;
  description: string;
  /** Set when the title is already a full headline and must not take the layout template. */
  absolute?: boolean;
}

/**
 * One page's complete metadata: canonical, ko/en/x-default alternates, and an
 * Open Graph / Twitter card that names the page rather than the home page.
 * Next replaces `openGraph` and `alternates` wholesale rather than merging
 * them, so each page states every field it needs here.
 */
export function pageMetadata({ locale, path = "", title, description, absolute = false }: PageMetaInput): Metadata {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const tail = clean ? `${clean}/` : "";
  const canonical = `${SITE_URL}/${locale}/${tail}`;
  const koUrl = `${SITE_URL}/ko/${tail}`;
  const enUrl = `${SITE_URL}/en/${tail}`;
  /** The share card names the studio as well, so a card in a chat still says whose page it is. */
  const shareTitle = absolute ? title : `${title} — ${brand.name}`;
  const image = {
    url: `${SITE_URL}${OG_IMAGE_PATH}`,
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    alt: OG_ALT[locale],
  };

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: {
        ko: koUrl,
        en: enUrl,
        "x-default": koUrl,
      },
    },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: localeMeta[locale].ogLocale,
      title: shareTitle,
      description,
      url: canonical,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image.url],
    },
  };
}
