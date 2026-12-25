import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Inter, Noto_Serif_KR } from "next/font/google";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { brand } from "@/config/brand";
import { getDictionary, isLocale, localeMeta, locales, type Locale } from "@/i18n";
import { SITE_URL } from "@/lib/env";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

import "../../globals.css";

/**
 * Editorial pairing: a high-contrast serif for display, a neutral grotesque for
 * interface and body, and a Korean serif so Korean headlines keep the same
 * editorial weight as Latin ones. All self-hosted by next/font at build time —
 * no runtime request to a font CDN, no cookie banner consequence.
 */
const serifLatin = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const serifKorean = Noto_Serif_KR({
  // Korean glyphs ship as many unicode-range files; next/font bundles them all
  // when no subset is declared. `preload: false` keeps the initial HTML light.
  weight: ["300", "400", "500"],
  variable: "--font-noto-serif-kr",
  display: "swap",
  preload: false,
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const title = `${brand.name} — ${dict.meta.tagline}`;

  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata({ locale, title, description: dict.meta.description, absolute: true }),
    title: {
      default: title,
      template: `%s — ${brand.name}`,
    },
    applicationName: brand.name,
    other: {
      "naver-site-verification": "f28bb9d242f367f685f39171cc218cc11d15249a",
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <html
      lang={localeMeta[locale].htmlLang}
      className={`${serifLatin.variable} ${serifKorean.variable} ${sans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-[0.75rem] focus:uppercase focus:tracking-[0.16em] focus:text-paper"
        >
          {locale === "ko" ? "본문으로" : "Skip to content"}
        </a>
        <Header locale={locale} dict={dict} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
