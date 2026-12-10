import path from "node:path";

import type { NextConfig } from "next";

import { adminInExport } from "./src/lib/env";

/**
 * Deployment target: Cloudflare Pages (Free) — static export.
 *
 * `output: "export"` emits a fully static `out/` directory that Cloudflare Pages
 * serves from its global network with unlimited static requests (see
 * docs/FREE_INFRA_AND_LIMITS.md). No Node server, no paid runtime.
 *
 * `trailingSlash` keeps every route as `/<route>/index.html`, which is what
 * Cloudflare Pages resolves without extra redirect rules and keeps locale
 * prefixes (`/ko/`, `/en/`) stable.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Static export cannot use the Next.js image optimizer.
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { webpack }) => {
    /**
     * The Control Center carries internal business figures. In a production
     * export its screen module is replaced with a short notice before the
     * module graph is built, so neither the operator UI nor the seed data it
     * imports reaches the public build (audit 2026-12-11, LB-4). `next dev`
     * keeps the real screen.
     *
     * A module replacement rather than a `resolve.alias` entry: the tsconfig
     * `@/*` path plugin resolves `@/components/admin/AdminApp` itself.
     */
    if (!adminInExport) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /^@\/components\/admin\/AdminApp$/,
          path.resolve(process.cwd(), "src/components/admin/AdminLocked.tsx"),
        ),
      );
    }
    return config;
  },
};

export default nextConfig;
