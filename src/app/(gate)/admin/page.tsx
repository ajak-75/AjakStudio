import { adminInExport } from "@/lib/env";

/**
 * `/admin` — the door to the private Control Center, and nothing else.
 *
 * In a production build the Control Center is not part of the export at all
 * (see `src/app/(control)/[locale]/admin/layout.tsx`), so this page states that
 * plainly and points back to the public site instead of linking nowhere.
 */
export default function AdminGatePage() {
  return (
    <div>
      <p style={{ letterSpacing: "0.24em", fontSize: "11px", textTransform: "uppercase" }}>Ajak Studio</p>
      <p style={{ marginTop: "1rem", fontSize: "1.25rem" }}>CONTROL CENTER</p>

      {adminInExport ? (
        <p style={{ marginTop: "1.5rem", fontSize: "0.875rem", color: "#6b6862" }}>
          <a href="/ko/admin/" style={{ borderBottom: "1px solid currentColor", color: "#14140f" }}>
            한국어 관리자
          </a>
          <span style={{ margin: "0 0.75rem" }}>/</span>
          <a href="/en/admin/" style={{ borderBottom: "1px solid currentColor", color: "#14140f" }}>
            English
          </a>
        </p>
      ) : (
        <>
          <p
            style={{
              marginTop: "1.5rem",
              maxWidth: "30ch",
              marginInline: "auto",
              fontSize: "0.875rem",
              lineHeight: 1.7,
              color: "#6b6862",
            }}
          >
            이 화면은 공개 사이트에 포함되지 않습니다. 운영 화면은 스튜디오 기기에서만 엽니다.
            <br />
            This screen is not part of the public site.
          </p>
          <p style={{ marginTop: "1.5rem", fontSize: "0.875rem" }}>
            <a href="/ko/" style={{ borderBottom: "1px solid currentColor", color: "#14140f" }}>
              아작스튜디오 홈
            </a>
            <span style={{ margin: "0 0.75rem", color: "#83807a" }}>/</span>
            <a href="/en/" style={{ borderBottom: "1px solid currentColor", color: "#14140f" }}>
              English
            </a>
          </p>
        </>
      )}
    </div>
  );
}
