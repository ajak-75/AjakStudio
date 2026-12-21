/**
 * Cloudflare Pages advanced-mode worker (`_worker.js`).
 *
 * One job only: keep the removed ABI introduction pages from coming back.
 * The `/ko/apps/abi/` · `/en/apps/abi/` pages were deleted before the 12/24
 * launch, but Cloudflare Pages keeps a per-data-center "asset retention" copy
 * of a removed file for up to seven days and offers no self-service purge for
 * `*.pages.dev`. Pages Functions run before that retained copy is checked, so
 * these two paths are answered with the site's own 404 page here.
 *
 * Every other request goes straight to the static assets.
 */
const REMOVED = /^\/(?:ko|en)\/apps\/abi(?:\/.*)?$/;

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
    if (REMOVED.test(url.pathname)) {
      const page = await env.ASSETS.fetch(new Request(new URL("/404.html", url.origin), { method: "GET" }));
      return notFoundResponse(page);
    }
    return env.ASSETS.fetch(request);
  },
};
