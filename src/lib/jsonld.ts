import { createElement } from "react";

import { apps, brand, channels, showcase, type LiveAppEntry } from "@/config/brand";
import { isLiveApp } from "@/config/brand";
import type { Locale } from "@/i18n";
import { SITE_URL } from "@/lib/env";

/**
 * Structured data (schema.org JSON-LD) for the public site.
 *
 * One Organization node and one WebSite node describe the studio on every
 * locale page; the apps and games pages add a SoftwareApplication / VideoGame
 * node for each LIVE item only. Locked apps (name, icon and notice only) never
 * become a node here — nothing about them exists to describe.
 */

export type JsonLdNode = Record<string, unknown>;

/** Stable @id anchors so every page's graph points at the same studio node. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const siteRoot = `${SITE_URL}/`;
const OG_LOGO = `${SITE_URL}/og/ajakstudio-1200x630-v2.jpg`;

/**
 * The studio's official profiles — every verified channel in brand.ts (domestic
 * and global, including X @KCulture75 and the Gumroad MOMO Shop), plus the
 * Ajak Showcase and the Ajak site (komi.ajakstudio.com). Used for Organization.sameAs.
 */
export const officialProfiles: string[] = Array.from(
  new Set<string>([
    ...channels
      .filter((channel) => channel.verified && channel.url)
      .map((channel) => channel.url as string),
    showcase.url,
    "https://komi.ajakstudio.com/",
  ]),
);

/** Organization — the studio itself. */
export function organizationSchema(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: brand.name,
    url: siteRoot,
    description: brand.tagline.en,
    logo: {
      "@type": "ImageObject",
      url: OG_LOGO,
      width: 1200,
      height: 630,
    },
    email: brand.email,
    sameAs: officialProfiles,
  };
}

/** WebSite — the bilingual (ko / en) public site. */
export function websiteSchema(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: brand.name,
    url: siteRoot,
    inLanguage: ["ko", "en"],
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** Schema.org node for one LIVE app or game. */
function liveItemSchema(app: LiveAppEntry, locale: Locale): JsonLdNode {
  const common = {
    "@id": `${siteRoot}#${app.id}`,
    name: app.name,
    url: app.url,
    description: `${app.tagline[locale]} — ${app.summary[locale]}`,
    publisher: { "@id": ORGANIZATION_ID },
  };

  if (app.category === "game") {
    return {
      "@context": "https://schema.org",
      "@type": "VideoGame",
      ...common,
      genre: "Puzzle",
      gamePlatform: "Web browser",
      operatingSystem: "Web",
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    ...common,
    applicationCategory: "SocialNetworkingApplication",
    operatingSystem: "Web browser",
  };
}

/** The LIVE apps and games (Ajak, KOMI & MOMO POP, KOMI & MOMO BUBBLE SHOOTER, KOMI & MOMO MATCH). */
export function liveAppNodes(locale: Locale): JsonLdNode[] {
  return apps.filter(isLiveApp).map((app) => liveItemSchema(app, locale));
}

/** The LIVE games only — used on the games page. */
export function liveGameNodes(locale: Locale): JsonLdNode[] {
  return apps
    .filter((app) => isLiveApp(app) && app.category === "game")
    .map((app) => liveItemSchema(app as LiveAppEntry, locale));
}

/** JSON for a <script type="application/ld+json"> block; `<` escaped so the JSON can never close the tag. */
export function serializeJsonLd(data: JsonLdNode | JsonLdNode[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Server-rendered JSON-LD script tag. */
export function JsonLd({ data }: { data: JsonLdNode | JsonLdNode[] }) {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: serializeJsonLd(data) },
  });
}
