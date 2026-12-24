/**
 * The production stand-in for the Control Center screen.
 *
 * In a public build the operator screen is swapped for this notice at bundle
 * time (see the `webpack` alias in `next.config.ts`), so the admin code — and
 * the seed data it carries — never reaches the public export. The route still
 * answers, with one quiet sentence and a way back home, instead of the
 * browser's 404 (audit 2026-12-11, LB-4).
 */
export function AdminApp() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-20">
      <div className="max-w-[34rem]">
        <p className="eyebrow text-brass">Ajak Studio</p>
        <h1 className="mt-6 font-serif text-display-s text-ink">CONTROL CENTER</h1>
        <p className="mt-6 font-sans text-[0.9375rem] leading-[1.85] text-graphite">
          이 화면은 공개 사이트에 포함되지 않습니다. 운영 화면은 스튜디오 기기에서만 엽니다.
        </p>
        <p className="mt-2 font-sans text-[0.8125rem] leading-relaxed text-muted">
          This screen is not part of the public site.
        </p>
        <p className="mt-10 border-t border-line pt-6 font-sans text-[0.8125rem]">
          <a href="/ko/" className="link-rule text-ink">
            아작스튜디오 홈
          </a>
          <span className="mx-3 text-line">/</span>
          <a href="/en/" className="link-rule text-ink">
            English
          </a>
        </p>
      </div>
    </main>
  );
}

export default AdminApp;
