import type { Metadata } from "next";
import Link from "next/link";

import { ArrowGlyph, SectionLabel } from "@/components/site/Editorial";
import { Hero } from "@/components/home/Hero";
import {
  appHref,
  apps,
  brand,
  domesticChannels,
  globalChannels,
  isLiveApp,
  showcase,
  type LiveAppEntry,
} from "@/config/brand";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { JsonLd, liveAppNodes } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { localeHref } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    title: `${brand.name} — ${dict.meta.tagline}`,
    description: dict.meta.description,
    absolute: true,
  });
}

const liveApps = apps.filter(
  (app): app is LiveAppEntry => app.group === "universe" && isLiveApp(app),
);

/** Two-digit editorial index (`05`, `08`). */
const twoDigit = (count: number) => String(count).padStart(2, "0");

/** The one outlined ink button shared by the section-closing links (01, 02, 03). */
const inkButton =
  "inline-flex min-h-[2.75rem] items-center gap-3 border border-ink px-6 py-3 font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd data={liveAppNodes(locale)} />
      <Hero locale={locale} dict={dict} />

      {/* Ajak Showcase — the artist's camellia sheet, the live shelf under the hero */}
      <section
        aria-labelledby="showcase-title"
        className="showcase-band border-y border-brass/40"
      >
        {/*
         * One plate: the artist's sheet exactly as painted — the dark hanji, the
         * five camellias and the red 아작 스튜디오 seal, edge to edge. A phone is
         * served a portrait crop of that same sheet, a window onto the painting
         * that frames the central bloom without zooming into it; the pixels
         * inside the window are the artist's own.
         */}
        <div className="showcase-plate">
          <picture>
            <source srcSet="/art/showcase-camellia-1125.avif" type="image/avif" />
            <source srcSet="/art/showcase-camellia-1125.webp" type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/art/showcase-camellia-1125.jpg"
              alt={dict.home.showcaseArtAlt}
              width={1760}
              height={880}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
        <div aria-hidden className="showcase-scrim" />

        <div className="showcase-inner">
          <div className="showcase-copy">
            <div className="flex items-center gap-4">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass-soft" />
              <p className="showcase-kicker">
                {dict.home.showcaseLabel}
              </p>
            </div>
            <div className="showcase-row">
              <div className="showcase-lead">
                <h2 id="showcase-title" className="showcase-title">
                  {dict.home.showcaseTitle}
                </h2>
                <p className="showcase-note">{dict.home.showcaseNote}</p>
              </div>
              <div className="showcase-actions">
                <Link
                  href={`${localeHref(locale, showcase.path)}#locked`}
                  className="showcase-cta group"
                >
                  {dict.home.showcaseCta}
                  <span
                    aria-hidden
                    className="showcase-cta-arrow transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apps & games — the four live ones: an icon, a name, one hook line - */}
      <section className="shell py-section-lg" id="apps" aria-labelledby="home-apps-title">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="01">{dict.home.appsLabel}</SectionLabel>
            <h2
              id="home-apps-title"
              className="mt-8 max-w-[16ch] font-serif text-display-m text-ink"
            >
              {dict.home.appsTitle}
            </h2>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-1 border-t border-ink/80 md:mt-16 md:grid-cols-2 md:gap-x-16">
          {liveApps.map((app, index) => {
            const link = appHref(app, locale);
            const body = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={app.icon}
                  alt=""
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-20 shrink-0 md:h-24 md:w-24"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-sans text-[0.625rem] tracking-[0.18em] text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-serif text-[1.5rem] leading-tight text-ink transition-colors duration-300 group-hover:text-brass md:text-[1.875rem]">
                    {app.name}
                  </h3>
                  <p className="mt-2 font-sans text-[0.875rem] leading-relaxed text-graphite">
                    {app.tagline[locale]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-ink">
                    {dict.home.openApp}
                    <ArrowGlyph />
                  </span>
                </div>
              </>
            );

            return (
              <li key={app.id} className="border-b border-line">
                {link ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-row group flex items-center gap-5 px-1 py-8 md:gap-7 md:px-2 md:py-10"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="flex items-center gap-5 px-1 py-8 md:gap-7 md:px-2 md:py-10">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-end md:mt-12">
          <Link
            href={localeHref(locale, "apps")}
            className={inkButton}
          >
            {dict.common.allApps}
            <ArrowGlyph />
          </Link>
        </div>
      </section>

      {/* Channels & studio — one connecting line, the counts, the inbox ----- */}
      <section className="border-t border-line bg-porcelain" id="channels">
        <div className="shell py-section-lg">
          <div className="grid-12 gap-y-16">
            <p className="col-span-12 max-w-[30ch] border-t border-ink/80 pt-8 font-serif text-display-s leading-snug text-ink md:col-span-8">
              {dict.home.connectLine}
            </p>

            <div className="col-span-12 md:col-span-5">
              <SectionLabel index="02">{dict.home.channelsLabel}</SectionLabel>
              <h2 className="mt-8 font-serif text-display-m text-ink">{dict.home.channelsTitle}</h2>
              <p className="mt-5 max-w-[34ch] font-sans text-[0.875rem] leading-[1.85] text-graphite">
                {dict.home.channelsNote}
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-line pt-6">
                <div>
                  <dd className="font-serif text-[2.25rem] leading-none text-ink">
                    {twoDigit(domesticChannels.length)}
                  </dd>
                  <dt className="mt-3 font-sans text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                    {dict.home.domestic}
                  </dt>
                </div>
                <div>
                  <dd className="font-serif text-[2.25rem] leading-none text-ink">
                    {twoDigit(globalChannels.length)}
                  </dd>
                  <dt className="mt-3 font-sans text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                    {dict.home.global}
                  </dt>
                </div>
              </dl>

              <div className="mt-10">
                <Link
                  href={localeHref(locale, "media")}
                  className={inkButton}
                >
                  {dict.home.channelsCta}
                  <ArrowGlyph />
                </Link>
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <SectionLabel index="03">{dict.home.studioLabel}</SectionLabel>
              <h2 className="mt-8 font-serif text-display-m text-ink">{dict.home.studioTitle}</h2>
              <p className="mt-5 max-w-[34ch] font-sans text-[0.875rem] leading-[1.85] text-graphite">
                {dict.home.studioNote}
              </p>

              {brand.email ? (
                <p className="mt-10 border-t border-line pt-6">
                  <a
                    href={`mailto:${brand.email}`}
                    className="break-all font-serif text-[1.5rem] leading-tight text-ink underline decoration-brass decoration-1 underline-offset-4 transition-colors duration-300 hover:text-brass"
                  >
                    {brand.email}
                  </a>
                </p>
              ) : null}

              <div className="mt-8">
                <Link
                  href={localeHref(locale, "about")}
                  className={inkButton}
                >
                  {dict.home.studioCta}
                  <ArrowGlyph />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
