/**
 * Environment access.
 *
 * Only `NEXT_PUBLIC_*` values are read on the client — the Supabase anon key is
 * designed to be public because Row Level Security decides what it can touch
 * (docs/DATABASE_SCHEMA.sql §13). The service-role key is NEVER referenced in
 * this project: no server runtime, no place to keep it safely on the Free plan.
 */

const trimmed = (value: string | undefined): string => (value ?? "").trim();

export const supabaseConfig = {
  url: trimmed(process.env.NEXT_PUBLIC_SUPABASE_URL),
  anonKey: trimmed(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
} as const;

/** True only when both values look usable, so a missing key never breaks a build. */
export const isSupabaseConfigured =
  supabaseConfig.url.startsWith("https://") && supabaseConfig.anonKey.length > 20;

/** Canonical origin for absolute URLs (OG tags, canonical links). Optional. */
export const siteUrl = trimmed(process.env.NEXT_PUBLIC_SITE_URL).replace(/\/+$/, "");

/**
 * The origin every absolute URL is built from. `.env.production` sets
 * `NEXT_PUBLIC_SITE_URL=https://ajakstudio-web.pages.dev`; this fallback means a build
 * without the variable still emits the launch domain instead of `localhost`,
 * which used to leak into canonical, og:url and hreflang (audit B-2).
 */
export const SITE_URL = siteUrl || "https://ajakstudio-web.pages.dev";

export const siteEnvironment = trimmed(process.env.NEXT_PUBLIC_SITE_ENV) || "development";

/**
 * Whether the Control Center (`/{locale}/admin/`) is part of this build.
 *
 * The admin screen is local-first (IndexedDB) but it shows internal figures, so
 * it is kept out of the public static export unless a build explicitly asks for
 * it (`NEXT_PUBLIC_ENABLE_ADMIN=1`, for an access-locked deploy or a local
 * build). Audit 2026-12-11, LB-4.
 */
export const adminInExport =
  trimmed(process.env.NEXT_PUBLIC_ENABLE_ADMIN) === "1" || siteEnvironment !== "production";

