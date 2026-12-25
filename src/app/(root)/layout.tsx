import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ajak Studio",
  robots: { index: false, follow: true },
};

/**
 * "/" has no content of its own: it forwards to the visitor's phone/browser
 * language — Korean devices to /ko/, everything else to /en/. The site is a
 * static export, so the choice is made by a tiny inline script in <head>
 * (runs before the body renders, so there is no flash of the wrong page).
 * Direct visits to /ko/... or /en/... never pass through here, so shared
 * links keep their language. Without JavaScript, fall back to /ko/ and the
 * manual links on the page itself.
 */
const redirectScript = `(function () {
  var langs = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  var primary = String(langs[0] || "").toLowerCase();
  var target = primary.indexOf("ko") === 0 ? "/ko/" : "/en/";
  window.location.replace(target + window.location.search + window.location.hash);
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
        <noscript>
          <meta httpEquiv="refresh" content="0; url=/ko/" />
        </noscript>
        <link rel="canonical" href="/ko/" />
        <meta name="naver-site-verification" content="f28bb9d242f367f685f39171cc218cc11d15249a" />
      </head>
      <body>{children}</body>
    </html>
  );
}
