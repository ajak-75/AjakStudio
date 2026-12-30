import type { Metadata } from "next";

import { CopyEmailButton } from "@/components/about/CopyEmailButton";
import { ArrowGlyph, BrandText, PageHeader, SectionLabel } from "@/components/site/Editorial";
import { OperatingCompanyMark } from "@/components/site/OperatingCompanyMark";
import { brand, news } from "@/config/brand";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { formatEditorialDate } from "@/lib/utils";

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
    path: "about",
    title: dict.about.title,
    description: dict.about.lead,
  });
}

/**
 * `/ko/about/`, `/en/about/` — the studio page.
 *
 * The four-menu hub keeps its story, its craft and its inbox on one page:
 * the story (01), how the studio works (02), the K-culture it makes (03),
 * the principles (04), the studio notes (05, `#news`) and the direct inbox
 * (06, `#contact`). The old `/news/` and `/contact/` addresses land on those
 * anchors, and the old `/k-culture/` address lands on `#k-culture`.
 */
export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  const publishedNews = news.filter((item) => item.status === "published");

  return (
    <>
      <PageHeader
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        lead={dict.about.lead}
        note={<BrandText text={brand.parent.attribution[locale]} />}
      />

      {/* 01 · Story -------------------------------------------------------- */}
      <section className="shell py-section-lg">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel index="01">{dict.about.storyLabel}</SectionLabel>
          </div>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <h2 className="max-w-[22ch] font-serif text-display-m leading-tight text-ink">
              {dict.about.storyTitle}
            </h2>
            <div className="mt-10 space-y-6 border-t border-line pt-8">
              {dict.about.story.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={
                    index === 0
                      ? "max-w-measure font-serif text-[1.375rem] leading-[1.75] text-ink"
                      : "max-w-measure font-sans text-[1rem] leading-[1.95] text-graphite"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 · How we work -------------------------------------------------- */}
      <section className="border-y border-line bg-porcelain">
        <div className="shell py-section-lg">
          <SectionLabel index="02">{dict.about.workLabel}</SectionLabel>
          <div className="mt-12 grid-12 gap-y-14">
            {dict.about.blocks.map((block) => (
              <article key={block.label} className="col-span-12 md:col-span-4">
                <p className="font-sans text-[0.625rem] uppercase tracking-[0.18em] text-brass">
                  {block.label}
                </p>
                <h3 className="mt-5 font-serif text-display-s text-ink">{block.title}</h3>
                <p className="mt-4 font-sans text-[0.9375rem] leading-[1.9] text-graphite">
                  {block.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · K-Culture ---------------------------------------------------- */}
      <section id="k-culture" className="anchor-offset shell py-section-lg">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel index="03">{dict.about.kCultureLabel}</SectionLabel>
          </div>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <h2 className="font-serif text-display-m text-ink">{dict.kCulture.title}</h2>
            <p className="mt-5 max-w-measure font-sans text-[0.9375rem] leading-[1.9] text-graphite">
              {dict.kCulture.lead}
            </p>
            <div className="mt-10 grid gap-10 border-t border-line pt-8 md:grid-cols-3 md:gap-8">
              {dict.kCulture.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-serif text-[1.375rem] leading-snug text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 font-sans text-[0.875rem] leading-[1.85] text-graphite">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Principles --------------------------------------------------- */}
      <section className="border-y border-line bg-porcelain">
        <div className="shell py-section-lg">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 md:col-span-3">
              <SectionLabel index="04">{dict.about.principlesLabel}</SectionLabel>
            </div>
            <ol className="col-span-12 md:col-span-8 md:col-start-5">
              {dict.about.principles.map((principle, index) => (
                <li
                  key={principle}
                  className="flex items-baseline gap-6 border-b border-line py-5 first:border-t first:border-line"
                >
                  <span className="font-sans text-[0.625rem] tracking-[0.18em] text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-[1.25rem] leading-snug text-ink">
                    {principle}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 05 · Studio notes (#news) ----------------------------------------- */}
      <section id="news" className="anchor-offset shell py-section-lg">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 md:col-span-3">
            <SectionLabel index="05">{dict.about.newsLabel}</SectionLabel>
          </div>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <h2 className="font-serif text-display-m text-ink">{dict.news.title}</h2>
            <p className="mt-5 max-w-measure font-sans text-[0.875rem] leading-relaxed text-muted">
              {dict.news.lead}
            </p>
            {publishedNews.length === 0 ? (
              <p className="mt-10 font-sans text-[0.875rem] text-muted">{dict.news.empty}</p>
            ) : (
              <ul className="mt-10 border-t border-ink/80">
                {publishedNews.map((item) => (
                  <li key={item.id} className="border-b border-line py-8">
                    <div className="flex items-baseline gap-5">
                      <time
                        dateTime={item.date}
                        className="font-sans text-[0.625rem] tracking-[0.18em] text-muted"
                      >
                        {formatEditorialDate(item.date, locale)}
                      </time>
                      <span aria-hidden className="h-px flex-1 bg-line" />
                    </div>
                    <p className="mt-4 font-serif text-[1.5rem] leading-snug text-ink">
                      {item.title[locale]}
                    </p>
                    <p className="mt-3 max-w-measure font-sans text-[0.9375rem] leading-[1.85] text-graphite">
                      {item.excerpt[locale]}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 06 · Contact (#contact) ------------------------------------------- */}
      <section id="contact" className="anchor-offset border-t border-line">
        <div className="shell py-section-lg">
          <div className="grid-12 gap-y-8">
            <div className="col-span-12 md:col-span-3">
              <SectionLabel index="06">{dict.about.contactLabel}</SectionLabel>
            </div>
            <div className="col-span-12 md:col-span-8 md:col-start-5">
              <h2 className="font-serif text-display-m text-ink">{dict.about.contactTitle}</h2>
              <p className="mt-5 max-w-measure font-sans text-[0.9375rem] leading-[1.9] text-graphite">
                {dict.contact.directBody}
              </p>

              {brand.email ? (
                <>
                  <p className="mt-10 border-t border-line pt-8">
                    <a
                      href={`mailto:${brand.email}`}
                      className="break-all font-serif text-[1.75rem] leading-tight text-ink underline decoration-brass decoration-1 underline-offset-4 transition-colors duration-300 hover:text-brass"
                    >
                      {brand.email}
                    </a>
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${brand.email}?subject=Ajak%20Studio`}
                      className="inline-flex min-h-[2.75rem] items-center gap-3 border border-ink px-6 py-3 font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
                    >
                      {dict.contact.emailCta}
                      <ArrowGlyph />
                    </a>
                    <CopyEmailButton
                      email={brand.email}
                      label={dict.about.copyEmail}
                      copiedLabel={dict.about.copied}
                      className="inline-flex min-h-[2.75rem] items-center gap-3 border border-line px-6 py-3 font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ink"
                    />
                  </div>
                </>
              ) : (
                <p className="mt-8 font-serif text-[1.375rem] leading-tight text-muted">
                  {dict.common.emailPending}
                </p>
              )}

              <p className="mt-10 border-t border-line pt-4 font-sans text-[0.75rem] leading-relaxed text-muted">
                <span className="uppercase tracking-[0.16em]">{dict.contact.studioLabel}</span>
                <span className="mx-2 text-line">/</span>
                {dict.contact.studioNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing ----------------------------------------------------------- */}
      <section className="border-t border-line bg-porcelain">
        <div className="shell grid-12 gap-y-6 py-section">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow">STUDIO</p>
            <p className="mt-4 font-sans text-[0.875rem] text-graphite">
              {brand.name} · {brand.base[locale]}
            </p>
            {/* The operating company closes the page with its own mark. */}
            <OperatingCompanyMark className="mt-7" logoHeight={22} />
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <p className="font-serif text-display-s leading-snug text-ink">
              {locale === "ko"
                ? "“작게 시작해서, 오래 가는 것을 만듭니다.”"
                : "“Start small. Build what lasts.”"}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
