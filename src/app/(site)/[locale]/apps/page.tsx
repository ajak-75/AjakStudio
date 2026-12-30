import type { Metadata } from "next";

import { ArrowGlyph, PageHeader, SectionLabel, StatusTag } from "@/components/site/Editorial";
import {
  appHref,
  apps,
  isLockedApp,
  isLiveApp,
  type LiveAppEntry,
  type LockedAppEntry,
} from "@/config/brand";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { JsonLd, liveAppNodes } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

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
    path: "apps",
    title: dict.apps.title,
    description: dict.apps.lead,
  });
}

export default async function AppsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  const liveApps = apps.filter(
    (app): app is LiveAppEntry => app.group === "universe" && isLiveApp(app),
  );
  const upcomingApps = apps.filter(
    (app): app is LockedAppEntry => app.group === "independent" && isLockedApp(app),
  );

  return (
    <div data-surface="white">
      <JsonLd data={liveAppNodes(locale)} />
      <PageHeader eyebrow={dict.apps.eyebrow} title={dict.apps.title} lead={dict.apps.lead} />

      <section className="shell pb-section">
        {/*
         * Group A — live apps & games. The old /games/ URL lands here at
         * #games, so the anchor sits on this whole shelf.
         */}
        <div id="games" className="anchor-offset">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/80 pb-3">
            <SectionLabel className="flex-1">{dict.apps.groupUniverse}</SectionLabel>
          </div>
          <p className="mt-3 max-w-measure font-sans text-[0.75rem] leading-relaxed text-muted">
            {dict.apps.groupUniverseNote}
          </p>

          <div className="mt-2">
            {liveApps.map((app, index) => {
              const link = appHref(app, locale);

              return (
                <article key={app.id} className="border-b border-line py-10 md:py-14">
                  <div className="grid-12 items-center gap-y-7">
                    <div className="col-span-12 md:col-span-7">
                      <div className="flex items-center gap-5 md:gap-7">
                        {link ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${app.name} — ${dict.apps.labels.open}`}
                            className="shrink-0 transition-transform duration-300 ease-editorial hover:-translate-y-0.5 focus-visible:-translate-y-0.5"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={app.icon}
                              alt=""
                              width={88}
                              height={88}
                              loading={index === 0 ? "eager" : "lazy"}
                              decoding="async"
                              className="h-[4.5rem] w-[4.5rem] md:h-[5.5rem] md:w-[5.5rem]"
                            />
                          </a>
                        ) : (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={app.icon}
                            alt=""
                            width={88}
                            height={88}
                            decoding="async"
                            className="h-[4.5rem] w-[4.5rem] shrink-0 md:h-[5.5rem] md:w-[5.5rem]"
                          />
                        )}

                        <div className="min-w-0">
                          <div className="flex items-baseline gap-4">
                            <span className="font-sans text-[0.625rem] tracking-[0.18em] text-brass">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <StatusTag status={app.status} label={dict.status[app.status]} />
                          </div>
                          <h2 className="mt-3 font-serif text-display-s text-ink">
                            {app.name}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-12 md:col-span-5">
                      <p className="font-sans text-[0.875rem] leading-[1.85] text-graphite">
                        {app.summary[locale]}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                        <p className="font-sans text-[0.75rem] text-muted">
                          {dict.apps.platforms[app.platform]} · {dict.apps.categories[app.category]}
                        </p>
                        {link ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[2.75rem] items-center gap-2.5 border border-ink px-5 py-3 font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
                          >
                            {dict.apps.labels.open}
                            <ArrowGlyph />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Group B — locked apps: icon, name and the two-line notice only -- */}
        <div id="locked" className="anchor-offset mt-24 md:mt-32">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/80 pb-3">
            <SectionLabel className="flex-1">{dict.apps.groupIndependent}</SectionLabel>
          </div>
          <p className="mt-3 max-w-measure font-sans text-[0.75rem] leading-relaxed text-muted">
            {dict.apps.groupIndependentNote}
          </p>

          <ul className="mt-6 border-t border-ink/80">
            {upcomingApps.map((app) => (
              <li key={app.id} className="border-b border-line">
                <div className="flex items-center gap-5 px-1 py-6 md:gap-7 md:px-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={app.icon}
                    alt=""
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-16 shrink-0 md:h-20 md:w-20"
                  />
                  <div>
                    <h2 className="font-serif text-[1.375rem] leading-tight text-ink md:text-[1.5rem]">
                      {app.name}
                    </h2>
                    <p className="mt-1.5 font-sans text-[0.8125rem] leading-[1.7] text-muted">
                      {dict.apps.lockedNote.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-16 border-t border-line pt-6 font-sans text-[0.75rem] leading-relaxed text-muted">
          {dict.apps.note}
        </p>
      </section>
    </div>
  );
}
