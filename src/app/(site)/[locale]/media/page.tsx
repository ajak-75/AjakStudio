import type { Metadata } from "next";

import { PlatformMark } from "@/components/media/PlatformMark";
import { ArrowGlyph, PageHeader, SectionLabel, StatusTag } from "@/components/site/Editorial";
import { domesticChannels, globalChannels } from "@/config/brand";
import { getDictionary, isLocale, type Locale } from "@/i18n";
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
    path: "media",
    title: dict.media.title,
    description: dict.media.lead,
  });
}

export default async function MediaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  /* Overseas first — the eight global channels open the page, the five at home follow. */
  const groups = [
    {
      key: "global",
      list: globalChannels,
      title: dict.media.globalLabel,
      note: dict.media.globalNote,
    },
    {
      key: "domestic",
      list: domesticChannels,
      title: dict.media.domesticLabel,
      note: dict.media.domesticNote,
    },
  ];

  return (
    <>
      <PageHeader eyebrow={dict.media.eyebrow} title={dict.media.title} lead={dict.media.lead} />

      <section className="shell pb-section">
        {groups.map((group) => (
          <div key={group.key} className="mb-14 last:mb-0">
            <SectionLabel>
              {group.title}
              <span className="ml-2 text-brass">({group.list.length})</span>
            </SectionLabel>
            <p className="mt-3 max-w-measure font-sans text-[0.75rem] leading-relaxed text-muted">
              {group.note}
            </p>

            <ul className="mt-7 grid grid-cols-1 border-t border-ink/80 md:grid-cols-2 md:gap-x-10">
              {group.list.map((channel) => (
                <li key={channel.id} className="border-b border-line">
                  <div className="flex items-start gap-4 py-3">
                    <PlatformMark platform={channel.platform} />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-serif text-[1.1875rem] leading-tight text-ink">
                            {channel.account}
                          </h3>
                          <p className="mt-1 font-sans text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                            {channel.platform}
                          </p>
                        </div>

                        {channel.url ? (
                          <a
                            href={channel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${channel.account} — ${channel.platform} ${dict.home.openApp}`}
                            className="inline-flex min-h-[2.25rem] shrink-0 items-center gap-1.5 whitespace-nowrap border border-ink/50 px-3 font-sans text-[0.625rem] uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                          >
                            {dict.home.openApp}
                            <ArrowGlyph className="h-2.5 w-2.5" />
                          </a>
                        ) : (
                          <span className="inline-flex min-h-[2.25rem] shrink-0 items-center whitespace-nowrap border border-line px-3 font-sans text-[0.625rem] tracking-[0.06em] text-muted">
                            {dict.media.unverified}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[0.75rem] leading-snug text-graphite">
                        {channel.handle ? (
                          <>
                            <span className="text-ink">{channel.handle}</span>
                            <span aria-hidden="true" className="text-muted/60">
                              ·
                            </span>
                          </>
                        ) : null}
                        <span>{channel.field[locale]}</span>
                        {channel.status === "paused" ? (
                          <span className="inline-flex items-center border border-brass/60 bg-brass-soft px-2 py-0.5">
                            <StatusTag
                              status={channel.status}
                              label={dict.media.status[channel.status]}
                            />
                          </span>
                        ) : null}
                      </p>

                      {channel.note ? (
                        <p className="mt-1 font-sans text-[0.6875rem] leading-relaxed text-muted">
                          {channel.note[locale]}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <p className="mt-10 font-sans text-[0.75rem] leading-relaxed text-muted">
          {locale === "ko"
            ? "주소를 다시 만든 링크는 쓰지 않습니다. 각 채널의 앱에서 복사한 고유 주소만 등록하고, 확인되지 않은 계정은 ‘확인 중’으로 표시합니다."
            : "We never reconstruct a URL. Only addresses copied from the platform itself are listed; unconfirmed accounts show as being verified."}
        </p>
      </section>
    </>
  );
}
