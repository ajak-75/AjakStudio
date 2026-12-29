import type { Locale } from "@/i18n";

/**
 * Single source of truth for brand identity, the eight public menus, the app
 * catalogue, the game slate and the media channel seeds.
 *
 * In production these values come from `brand_settings`, `apps`,
 * `media_channels` and `projects` in Supabase (see docs/DATABASE_SCHEMA.sql).
 * This file is the typed default that the site renders when the database is
 * not connected — which is exactly how phase two and three run (zero config).
 */

export type Localized = Record<Locale, string>;

export type AppStatus = "live" | "coming_soon" | "archived" | "locked";
/** Categories that still appear on the public site — the live apps are a community diary and games. */
export type AppCategory = "community" | "game";
export type AppPlatform = "web";

/**
 * Two groups, one studio:
 * - `universe`    — the KOMI & MOMO character universe (K-culture IP + games)
 * - `independent` — the apps locked until the next launch (icon, name and notice only)
 */
export type AppGroup = "universe" | "independent";

interface AppEntryBase {
  id: string;
  name: string;
  group: AppGroup;
  status: AppStatus;
  year: string;
}

/** A live app: tagline, summary, category and its own link. */
export interface LiveAppEntry extends AppEntryBase {
  status: "live";
  tagline: Localized;
  summary: Localized;
  category: AppCategory;
  platform: AppPlatform;
  /** Public URL. `null` renders without a link — never a guess. */
  url: string | null;
  /**
   * Locale-relative path of this site's own introduction page, when an app has
   * one. Kept for future app pages; no app currently uses one.
   */
  detail?: string;
  repo: string | null;
}

/**
 * An app locked before the 12/24 launch: the public site shows only its icon,
 * name and the two-line "in development" notice — no tagline, summary,
 * category hint, platform, URL or repository.
 */
export interface LockedAppEntry extends AppEntryBase {
  status: "locked";
  /** 3D app icon under /public/apps. */
  icon: string;
}

export type AppEntry = LiveAppEntry | LockedAppEntry;

export const isLockedApp = (app: AppEntry): app is LockedAppEntry => app.status === "locked";
export const isLiveApp = (app: AppEntry): app is LiveAppEntry => app.status !== "locked";

/**
 * Where an app row points: the in-site introduction page when the app has one,
 * otherwise its own public URL. `null` means no destination — locked apps never
 * link anywhere.
 */
export function appHref(app: AppEntry, locale: Locale): { href: string; external: boolean } | null {
  if (isLockedApp(app)) return null;
  if (app.detail) return { href: `/${locale}/${app.detail.replace(/^\/+|\/+$/g, "")}/`, external: false };
  if (app.url) return { href: app.url, external: true };
  return null;
}

export type ChannelStatus = "active" | "preparing" | "paused";

/** Media is split the same way the content is made: at home in Korea, and abroad. */
export type ChannelScope = "domestic" | "global";

export interface ChannelEntry {
  id: string;
  platform: string;
  account: string;
  handle: string | null;
  /** Only URLs verifiable from the project record are filled in. */
  url: string | null;
  scope: ChannelScope;
  region: Localized;
  languages: string[];
  field: Localized;
  status: ChannelStatus;
  /** True when the URL was taken from the platform itself (not reconstructed from a name). */
  verified: boolean;
  note?: Localized;
}

export interface NewsEntry {
  id: string;
  date: string;
  title: Localized;
  excerpt: Localized;
  status: "published" | "draft";
}

export type MenuId = "home" | "about" | "apps" | "games" | "kCulture" | "media" | "news" | "contact";

export interface MenuItem {
  id: MenuId;
  /** Dictionary key under `nav`. */
  labelKey: MenuId;
  /** Path below the locale prefix; empty string is the locale home. */
  path: string;
}

export const brand = {
  /** Editable from Control Center → 브랜드 설정 once Supabase is connected. */
  name: "Ajak Studio",
  shortName: "Ajak Studio",
  monogram: "Ajak Studio",
  /**
   * The operating company the studio belongs to. It is written in the footer
   * and on The About page only — the hero, the hojakdo plate and the founder's
   * own story keep the studio's voice and stay untouched.
   */
  parent: {
    name: "SW Global",
    /**
     * The official wordmark, cut out of its white sheet (transparent PNG, trimmed)
     * and served as-is: the static export has no image optimizer.
     */
    logo: { src: "/brand/sw-global-logo.png", width: 840, height: 97 } as const,
    /** The one-line brand attribution, in each locale's own grammar. */
    attribution: {
      ko: "Ajak Studio는 SW Global이 운영하는 브랜드 스튜디오입니다.",
      en: "Ajak Studio is a brand studio operated by SW Global.",
    } satisfies Localized,
  },
  tagline: {
    ko: "일반 앱과 코미·모모 앱, 한국형·글로벌 SNS가 한곳에 모인 스튜디오",
    en: "Everyday apps, KOMI & MOMO games, Korean and global social — one studio",
  } satisfies Localized,
  founded: "2026",
  base: { ko: "대한민국", en: "Korea" } satisfies Localized,
  /** Official inbox — rendered as a `mailto:` link on the contact page, home and footer. */
  email: "ajakstudio.lab@gmail.com" as string | null,
  domain: null as string | null,
  controlCenterPath: "/ko/admin/",
} as const;

export const menus: readonly MenuItem[] = [
  { id: "home", labelKey: "home", path: "" },
  { id: "about", labelKey: "about", path: "about" },
  { id: "apps", labelKey: "apps", path: "apps" },
  { id: "games", labelKey: "games", path: "games" },
  { id: "kCulture", labelKey: "kCulture", path: "k-culture" },
  { id: "media", labelKey: "media", path: "media" },
  { id: "news", labelKey: "news", path: "news" },
  { id: "contact", labelKey: "contact", path: "contact" },
] as const;

/**
 * Nine app cards in two groups.
 *
 * Group A — KOMI & MOMO Universe: the character IP, its diary app and its games,
 * live and open to visitors.
 * Group B — Locked until launch: the public site shows only the icon, the name
 * and the two-line "in development" notice. Nothing about them is described here.
 */
export const apps: readonly AppEntry[] = [
  /* ── Group A · KOMI & MOMO Universe ─────────────────────────────────── */
  {
    id: "komi-diary",
    name: "Ajak",
    group: "universe",
    tagline: { ko: "K-컬처 커뮤니티 · 글로벌 팬덤 다이어리", en: "Global K-culture community diary" },
    summary: {
      ko: "세계의 팬이 모이는 K-컬처 커뮤니티. 케미 매칭, 실시간 번역, 단청 스티커, 모모 샵을 한 앱에 담았습니다.",
      en: "A K-culture community for a worldwide fandom: Kemi matching, live translation, dancheong stickers and the MOMO shop in one app.",
    },
    category: "community",
    platform: "web",
    status: "live",
    url: "https://komi.ajakstudio.com/",
    repo: "https://github.com/ajak-75/KOMI-Diary",
    year: "2026",
  },
  {
    id: "komi-momo-pop",
    name: "KOMI & MOMO POP",
    group: "universe",
    tagline: { ko: "한붓그리기 팡! 스테이지 퍼즐", en: "One-stroke link & pop stage puzzle" },
    summary: {
      ko: "같은 코미·모모 유리 구슬을 3개 이상 한붓으로 이어 터뜨리는 퍼즐. 7개 이상 이으면 황금 폭탄이 터지고, 별·코인·도감을 모으며 스테이지를 깨 나갑니다.",
      en: "Link three or more matching Komi & Momo glass beads in one stroke to pop them. Connect seven or more for a golden bomb, and clear stages while collecting stars, coins and your album.",
    },
    category: "game",
    platform: "web",
    status: "live",
    url: "https://ajak-75.github.io/komi-pop/",
    repo: "https://github.com/ajak-75/ajak-75.github.io",
    year: "2026",
  },
  {
    id: "komi-momo-bubble-merge",
    name: "KOMI & MOMO BUBBLE SHOOTER",
    group: "universe",
    tagline: { ko: "손가락으로 조준해 터뜨리는 버블슈터", en: "Aim-and-shoot Komi & Momo bubble puzzle" },
    summary: {
      ko: "손가락으로 각도를 겨냥해 버블을 쏘아 올리고, 같은 색 코미·모모 버블을 3개 이상 맞춰 터뜨리는 슈팅 퍼즐. 벽 반사와 구슬 교체를 활용해 콤보를 이어 갑니다.",
      en: "Aim with your finger and shoot bubbles upward to match three or more of the same color. Use wall bounces and bubble swaps to keep your combo going.",
    },
    category: "game",
    platform: "web",
    status: "live",
    url: "https://ajak-75.github.io/komi-momo-bubble-merge/",
    repo: "https://github.com/ajak-75/komi-momo-bubble-merge",
    year: "2026",
  },
  {
    id: "komi-momo-match",
    name: "KOMI & MOMO MATCH",
    group: "universe",
    tagline: { ko: "네모 보석 타일을 맞추는 매치 3 퍼즐", en: "A match-3 puzzle with square jewel tiles" },
    summary: {
      ko: "코미와 모모의 네모 보석 타일을 밀거나 두 번 탭해 바꿔 3개 이상 맞추는 매치 3 퍼즐. 10개 스테이지와 60초 타임어택, 5가지 색 타일, 4개 일렬 단청꽃 줄폭탄·5개 일렬 왕관 코미·ㄱ·ㄴ·T자 왕관 커플(3×3 폭발) 특수 타일이 터집니다.",
      en: "A match-3 puzzle where you slide or double-tap Komi and Momo's square jewel tiles to line up three or more. Ten stages plus a 60-second time attack, five tile colours, and special tiles: four in a row for a Dancheong flower line bomb, five for a Crown Komi, an L or T shape for a Crown Couple with a 3×3 blast.",
    },
    category: "game",
    platform: "web",
    status: "live",
    url: "https://ajak-75.github.io/komi-match/",
    repo: "https://github.com/ajak-75/ajak-75.github.io",
    year: "2026",
  },

  /* ── Group B · Locked until launch (icon · name · notice only) ───────── */
  {
    id: "momo-run",
    name: "MOMO ADVENTURE RUN",
    group: "independent",
    status: "locked",
    icon: "/apps/momo-run.png",
    year: "2026",
  },
  {
    id: "ajak",
    name: "단디",
    group: "independent",
    status: "locked",
    icon: "/apps/dandi.png",
    year: "2026",
  },
  {
    id: "k-sajoo",
    name: "K-Sajoo",
    group: "independent",
    status: "locked",
    icon: "/apps/k-sajoo.png",
    year: "2026",
  },
  {
    id: "abi",
    name: "ABI",
    group: "independent",
    status: "locked",
    icon: "/apps/abi.png",
    year: "2026",
  },
  {
    id: "snap-rate",
    name: "SnapRate",
    group: "independent",
    status: "locked",
    icon: "/apps/snap-rate.png",
    year: "2026",
  },
  {
    id: "kiddo-gallery",
    name: "Kiddo Gallery",
    group: "independent",
    status: "locked",
    icon: "/apps/kiddo-gallery.png",
    year: "2026",
  },
] as const;

/** Games slate: the three live games — MOMO ADVENTURE RUN is locked until launch. */
export const games = [
  {
    id: "komi-momo-pop",
    name: "KOMI & MOMO POP",
    tagline: {
      ko: "한붓그리기 팡! 스테이지 퍼즐",
      en: "One-stroke link & pop stage puzzle",
    } satisfies Localized,
    status: "live",
    url: "https://ajak-75.github.io/komi-pop/",
    year: "2026",
  },
  {
    id: "komi-momo-bubble-merge",
    name: "KOMI & MOMO BUBBLE SHOOTER",
    tagline: {
      ko: "손가락으로 조준해 터뜨리는 버블슈터",
      en: "Aim-and-shoot Komi & Momo bubble puzzle",
    } satisfies Localized,
    status: "live",
    url: "https://ajak-75.github.io/komi-momo-bubble-merge/",
    year: "2026",
  },
  {
    id: "komi-momo-match",
    name: "KOMI & MOMO MATCH",
    tagline: {
      ko: "네모 보석 타일을 맞추는 매치 3 퍼즐",
      en: "A match-3 puzzle with square jewel tiles",
    } satisfies Localized,
    status: "live",
    url: "https://ajak-75.github.io/komi-match/",
    year: "2026",
  },
] as const;

/**
 * External channels in two shelves — five at home in Korea under 단짠살림
 * and KFN, eight abroad under KOMI's Unnie, AjakStudio and Ajak Lounge, plus
 * X @KCulture75 and the Gumroad MOMO Shop. A URL appears only when it is
 * documented in the project record; anything unconfirmed stays `null` and
 * renders as "확인 중".
 */
export const channels: readonly ChannelEntry[] = [
  /* ── 국내 · 단짠살림 & KFN ─────────────────────────────────────────── */
  {
    id: "naver-cafe",
    platform: "NAVER CAFE",
    account: "단짠살림",
    handle: "danjjansallim",
    url: "https://cafe.naver.com/danjjansallim",
    scope: "domestic",
    region: { ko: "대한민국", en: "Korea" },
    languages: ["ko"],
    field: { ko: "커뮤니티", en: "Community" },
    status: "active",
    verified: true,
  },
  {
    id: "naver-blog",
    platform: "NAVER BLOG 01",
    account: "단짠살림",
    handle: "songja75",
    url: "https://blog.naver.com/songja75",
    scope: "domestic",
    region: { ko: "대한민국", en: "Korea" },
    languages: ["ko"],
    field: { ko: "살림 · 절약", en: "Home & saving" },
    status: "active",
    verified: true,
  },
  {
    id: "naver-blog-kfn",
    platform: "NAVER BLOG 02",
    account: "KFN 미디어 팩트",
    handle: "sjwson12",
    url: "https://blog.naver.com/sjwson12",
    scope: "domestic",
    region: { ko: "대한민국", en: "Korea" },
    languages: ["ko"],
    field: { ko: "방송 · 드라마 팩트", en: "Broadcast & drama facts" },
    status: "active",
    verified: true,
  },
  {
    id: "naver-creator-shop",
    platform: "NAVER CREATOR SHOP",
    account: "단짠살림",
    handle: "danjjan",
    url: "https://cshop.naver.com/danjjan",
    scope: "domestic",
    region: { ko: "대한민국", en: "Korea" },
    languages: ["ko"],
    field: { ko: "공동구매 · 큐레이션", en: "Group buying" },
    status: "active",
    verified: true,
  },
  {
    id: "naver-smartstore",
    platform: "NAVER SMARTSTORE",
    account: "단짠살림",
    handle: "danjjansallim",
    url: "https://smartstore.naver.com/danjjansallim",
    scope: "domestic",
    region: { ko: "대한민국", en: "Korea" },
    languages: ["ko"],
    field: { ko: "생활 · 주방 상품", en: "Home & kitchen goods" },
    status: "active",
    verified: true,
  },

  /* ── 국외 · 글로벌 (KOMI's Unnie · AjakStudio) ────────────────────── */
  {
    id: "instagram",
    platform: "INSTAGRAM",
    account: "KOMI's Unnie",
    handle: "@ajakstudio.lab",
    url: "https://www.instagram.com/ajakstudio.lab/",
    scope: "global",
    region: { ko: "글로벌", en: "Global" },
    languages: ["ko", "en", "th", "ja", "ar", "tl", "vi"],
    field: { ko: "K-라이프", en: "K-life" },
    status: "active",
    verified: true,
    note: {
      ko: "필리핀·베트남·일본·두바이 위성 계정 4개의 핸들은 확인 후 등록합니다.",
      en: "Handles for the four satellite accounts (Philippines, Vietnam, Japan, Dubai) are pending verification.",
    },
  },
  {
    id: "threads",
    platform: "THREADS",
    account: "단짠살림 · KOMI's Unnie",
    handle: "@ajakstudio.lab",
    url: "https://www.threads.net/@ajakstudio.lab",
    scope: "global",
    region: { ko: "글로벌", en: "Global" },
    languages: ["ko", "en"],
    field: { ko: "일상 · 바이럴", en: "Daily life" },
    status: "active",
    verified: true,
  },
  {
    id: "tiktok",
    platform: "TIKTOK",
    account: "Ajak Studio",
    handle: "@komi_0520",
    url: "https://www.tiktok.com/@komi_0520",
    scope: "global",
    region: { ko: "글로벌", en: "Global" },
    languages: ["en", "th"],
    field: { ko: "숏폼", en: "Short video" },
    status: "active",
    verified: true,
  },
  {
    id: "youtube",
    platform: "YOUTUBE",
    account: "AjakStudioKFN",
    handle: "@K-컬처박스75",
    url: "https://www.youtube.com/@K-컬처박스75",
    scope: "global",
    region: { ko: "글로벌", en: "Global" },
    languages: ["ko", "en"],
    field: { ko: "쇼츠 · K-컬처", en: "Shorts · K-culture" },
    status: "active",
    verified: true,
    note: {
      ko: "채널명과 달리 고유 핸들은 옛 주소를 유지합니다.",
      en: "The unique handle keeps the original address, separate from the channel name.",
    },
  },
  {
    id: "youtube-lounge",
    platform: "YOUTUBE",
    account: "Ajak Lounge",
    handle: "@AjakLounge",
    url: "https://www.youtube.com/@AjakLounge",
    scope: "global",
    region: { ko: "글로벌", en: "Global" },
    languages: ["en"],
    field: { ko: "재즈 라운지 · 플레이리스트", en: "Jazz Lounge · Playlists" },
    status: "active",
    verified: true,
  },
  {
    id: "xiaohongshu",
    platform: "XIAOHONGSHU",
    account: "komi_88",
    handle: "komi_88",
    url: "https://xhslink.cn/o/4MnsV7lTcNU",
    scope: "global",
    region: { ko: "중국", en: "China" },
    languages: ["zh"],
    field: { ko: "K-라이프", en: "K-life" },
    status: "active",
    verified: true,
    note: {
      ko: "외부 링크·유도 문구 없이 계정 성장용으로만 운영합니다.",
      en: "Kept free of outbound links and calls to action; used purely for account growth.",
    },
  },
  {
    id: "x",
    platform: "X",
    account: "Ajak Studio",
    handle: "@KCulture75",
    url: "https://x.com/KCulture75",
    scope: "global",
    region: { ko: "글로벌", en: "Global" },
    languages: ["ko", "en"],
    field: { ko: "K-컬처 · 스튜디오 소식", en: "K-culture · studio news" },
    status: "active",
    verified: true,
  },
  {
    id: "gumroad",
    platform: "GUMROAD",
    account: "MOMO Shop",
    handle: "kulture75.gumroad.com",
    url: "https://kulture75.gumroad.com",
    scope: "global",
    region: { ko: "글로벌", en: "Global" },
    languages: ["en"],
    field: { ko: "모모 샵 · 디지털 굿즈", en: "MOMO Shop · digital goods" },
    status: "active",
    verified: true,
  },
] as const;

/** Domestic and overseas shelves, in menu order. */
export const domesticChannels = channels.filter((channel) => channel.scope === "domestic");
export const globalChannels = channels.filter((channel) => channel.scope === "global");

/** The GitHub showcase is not a social channel; the footer and About carry it. */
export const showcase = {
  name: "아작 쇼케이스",
  handle: "ajak-75.github.io",
  url: "https://ajak-75.github.io/",
  note: {
    ko: "아작 쇼케이스 — 새 앱과 게임이 가장 먼저 올라오는 실시간 공간입니다.",
    en: "Ajak Showcase — the live space where new apps and games land first.",
  } satisfies Localized,
};

/** News seeds — only published rows render on the public site. */
export const news: readonly NewsEntry[] = [
  {
    id: "site-build-02",
    date: "2026-11-22",
    title: {
      ko: "앱과 채널을 두 갈래로 나눠 홈페이지를 다시 엮었습니다",
      en: "Apps and channels put on two shelves — the site is rewoven",
    },
    excerpt: {
      ko: "코미·모모 유니버스와 독립 앱, 단짠살림의 국내 채널과 글로벌 채널을 한눈에 나눠 담았습니다.",
      en: "The KOMI & MOMO universe and the independent apps, the Korean and the global channels — each on its own shelf.",
    },
    status: "published",
  },
  {
    id: "site-build-01",
    date: "2026-11-20",
    title: {
      ko: "아작스튜디오, 공식 사이트를 열었습니다",
      en: "Ajak Studio opens its official site",
    },
    excerpt: {
      ko: "흩어져 있던 앱과 게임, 국내외 채널을 한곳에서 만날 수 있도록 공식 사이트를 열었습니다. 코미와 모모의 세계가 이제 한 주소에서 시작됩니다.",
      en: "The scattered apps, games and channels now meet in one place — the official site is open. The world of KOMI and MOMO begins at a single address.",
    },
    status: "published",
  },
] as const;

/** Brand axes, not tallies — the list keeps growing, so no fixed counts here. */
export const siteFacts = [
  { value: "KOMI & MOMO", labelKey: "UNIVERSE" },
  { value: "APPS & GAMES", labelKey: "TOOLS" },
  { value: "KR & GLOBAL", labelKey: "CHANNELS" },
] as const;
