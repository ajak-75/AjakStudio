import type { Metadata } from "next";

import { adminInExport } from "@/lib/env";

export const metadata: Metadata = {
  title: "CONTROL CENTER",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * `/admin` — a static forward to the private Control Center in Korean.
 * The forward only exists in a build that actually contains the Control Center;
 * a production export has no `/{locale}/admin/` to forward to.
 */
export default function AdminGateLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {adminInExport ? <meta httpEquiv="refresh" content="0; url=/ko/admin/" /> : null}
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#fbfaf7",
          color: "#14140f",
          fontFamily: "ui-serif, Georgia, serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        {children}
      </body>
    </html>
  );
}
