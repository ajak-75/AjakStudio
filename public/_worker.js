/**
 * Cloudflare Pages advanced-mode worker (`_worker.js`).
 *
 * Three jobs:
 *
 * 1. Whatever is asked of the bare apex `/`, answer with a 301 to the Korean
 *    home `/ko/`. The exported `/` page is a JavaScript redirect stub with no
 *    readable content, so a crawler that does not run scripts sees an empty
 *    page; a permanent redirect sends it straight to a real page. ONLY the
 *    exact path `/` is answered here — `/ko/`, `/en/`, static files, `_next/*`,
 *    `llms.txt`, `sitemap.txt` and `robots.txt` all fall through untouched.
 *
 * 2. Send the old eight-menu addresses to their home in the four-menu hub:
 *    `/games/` → `/apps/#games`, `/k-culture/` → `/about/#k-culture`,
 *    `/news/` → `/about/#news`, `/contact/` → `/about/#contact` (ko and en).
 *    Bookmarks, search results and old shared links keep working with a 301.
 *
 * 3. Keep the removed ABI introduction pages from coming back. The
 *    `/ko/apps/abi/` · `/en/apps/abi/` pages were deleted before the 12/24
 *    launch, but Cloudflare Pages keeps a per-data-center "asset retention" copy
 *    of a removed file for up to seven days and offers no self-service purge for
 *    `*.pages.dev`. Pages Functions run before that retained copy is checked, so
 *    these two paths are answered with the site's own 404 page here.
 *
 * Every other request goes straight to the static assets.
 */
const REMOVED = /^\/(?:ko|en)\/apps\/abi(?:\/.*)?$/;

/** Old menu path → the location inside the four-menu hub. */
const LEGACY = {
  games: "apps/#games",
  "k-culture": "about/#k-culture",
  news: "about/#news",
  contact: "about/#contact",
};
const LEGACY_PATH = /^\/(?:(ko|en)\/)?(games|k-culture|news|contact)\/?$/;

function notFoundResponse(assetResponse) {
  const headers = new Headers();
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("cache-control", "no-store");
  headers.set("x-robots-tag", "noindex");
  headers.set("x-frame-options", "DENY");
  headers.set("x-content-type-options", "nosniff");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("permissions-policy", "camera=(), microphone=(), geolocation=()");
  return new Response(assetResponse ? assetResponse.body : "Not Found", { status: 404, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      const target = new URL("/ko/" + url.search, url.origin);
      return new Response(null, {
        status: 301,
        headers: { location: target.toString(), "cache-control": "public, max-age=3600" },
      });
    }

    const legacy = url.pathname.match(LEGACY_PATH);
    if (legacy) {
      const locale = legacy[1] || "ko";
      const [pathPart, hash] = LEGACY[legacy[2]].split("#");
      const location = `/${locale}/${pathPart}${url.search}#${hash}`;
      return new Response(null, {
        status: 301,
        headers: { location, "cache-control": "public, max-age=3600" },
      });
    }

    if (REMOVED.test(url.pathname)) {
      const page = await env.ASSETS.fetch(new Request(new URL("/404.html", url.origin), { method: "GET" }));
      return notFoundResponse(page);
    }
    return env.ASSETS.fetch(request);
  },
};
