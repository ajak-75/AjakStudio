import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다 — Ajak Studio",
  robots: { index: false, follow: true },
};

/**
 * The site's own 404, in both languages.
 *
 * Static export writes this to `out/404.html`, which Cloudflare Pages serves for
 * every unknown path — so a Korean visitor gets Korean, not Next.js's English
 * default page (audit 2026-12-11, P-7). It is a root-level not-found, so the
 * document chrome (html/body) is its own.
 */
export default function NotFound() {
  return (
    <html lang="ko">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body
        style={{
          minHeight: "100vh",
          margin: 0,
          display: "grid",
          placeItems: "center",
          background: "#f8f4ea",
          color: "#14140f",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: "34rem", width: "100%" }}>
          <p
            style={{
              margin: 0,
              fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
              fontSize: "11px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#8a6a3c",
            }}
          >
            Ajak Studio
          </p>

          <h1
            style={{
              margin: "1.5rem 0 0",
              fontFamily: "ui-serif, Georgia, 'Noto Serif KR', serif",
              fontWeight: 400,
              fontSize: "clamp(1.75rem, 5vw, 2.5rem)",
              lineHeight: 1.25,
            }}
          >
            찾으시는 페이지가 없습니다.
          </h1>
          <p
            style={{
              margin: "1rem 0 0",
              fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
              fontSize: "0.9375rem",
              lineHeight: 1.8,
              color: "#43433c",
            }}
          >
            주소가 바뀌었거나, 아직 열지 않은 페이지입니다. 아래에서 다시 찾아가실 수 있습니다.
          </p>

          <nav
            style={{
              marginTop: "2.5rem",
              paddingTop: "1.25rem",
              borderTop: "1px solid #e2d8c4",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem 1.5rem",
              fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
              fontSize: "0.8125rem",
            }}
          >
            <a href="/ko/" style={{ color: "#14140f", borderBottom: "1px solid currentColor", paddingBottom: "0.15em", textDecoration: "none" }}>
              홈
            </a>
            <a href="/ko/apps/" style={{ color: "#14140f", borderBottom: "1px solid currentColor", paddingBottom: "0.15em", textDecoration: "none" }}>
              앱 & 게임
            </a>
            <a href="/ko/media/" style={{ color: "#14140f", borderBottom: "1px solid currentColor", paddingBottom: "0.15em", textDecoration: "none" }}>
              채널
            </a>
            <a href="/ko/about/" style={{ color: "#14140f", borderBottom: "1px solid currentColor", paddingBottom: "0.15em", textDecoration: "none" }}>
              스튜디오
            </a>
          </nav>

          <p
            style={{
              margin: "2.5rem 0 0",
              paddingTop: "1.25rem",
              borderTop: "1px solid #e2d8c4",
              fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
              fontSize: "0.8125rem",
              lineHeight: 1.8,
              color: "#6b6862",
            }}
          >
            This page could not be found — it may have moved, or it is not open yet.
            <br />
            <a href="/en/" style={{ color: "#14140f", borderBottom: "1px solid currentColor", paddingBottom: "0.15em", textDecoration: "none" }}>
              Go to the English site
            </a>
          </p>
        </div>
      </body>
    </html>
  );
}
