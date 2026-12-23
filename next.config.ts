import type { NextConfig } from "next";
import { googleProfil } from "./src/content/services/google-profil";
import { previewSecurityHeaders } from "./src/lib/admin/preview-files";
import { referencesOnRequest, showReferences, site } from "./src/lib/site";

/*
 * Content Security Policy for the pages (site and admin): scripts, styles, images, fonts and requests
 * only from webnova.ch itself, no plugins, no foreign forms, no framing by other sites.
 * Static pages carry Next's inline RSC scripts, and nonces would make every page dynamic, so scripts
 * keep 'unsafe-inline' (the approach the Next CSP guide gives for sites without nonces).
 * React needs eval only in development.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  // pdfkit reads its font metrics from disk at runtime, so it must not be bundled. The PDFs also read the logo and the Inter font files from disk.
  // The PDF proposals of client previews run Chromium (@sparticuz/chromium unpacks its bin folder at runtime) and
  // read their fonts, portrait and logo from src/lib/admin/proposal-assets.
  serverExternalPackages: ["pdfkit", "swissqrbill", "@sparticuz/chromium", "puppeteer-core"],
  outputFileTracingIncludes: {
    "/admin/**": ["./node_modules/pdfkit/js/data/**", "./src/lib/admin/logo-print.png", "./src/lib/admin/fonts/**"],
    "/api/**": ["./node_modules/pdfkit/js/data/**", "./src/lib/admin/logo-print.png", "./src/lib/admin/fonts/**"],
    "/api/admin/vorschauen/*/vorschlag/*": ["./node_modules/@sparticuz/chromium/bin/**", "./src/lib/admin/proposal-assets/**"],
  },
  poweredByHeader: false,
  // Next's own trailing-slash redirect runs before every custom redirect, so old addresses like /ueber-uns/ took two
  // hops. It is switched off and rebuilt as the last entry of redirects() below; the sources above it match with or
  // without the slash at the end, so /ueber-uns/ now leads straight to /de/ueber-uns.
  skipTrailingSlashRedirect: true,
  // Branded 404 for unmatched URLs (src/app/global-not-found.tsx); the app has several root layouts.
  experimental: { globalNotFound: true },
  async redirects() {
    // Old WordPress URLs -> new structure (keeps existing Google rankings)
    const map: [string, string][] = [
      ["/ueber-uns", "/de/ueber-uns"],
      ["/kontakt", "/de/kontakt"],
      ["/offerte", "/de/anfrage"],
      ["/webdesign-entwicklung", "/de/webdesign"],
      ["/e-commerce-loesungen", "/de/onlineshop-erstellen"],
      ["/branding-grafikdesign", "/de/branding-grafikdesign"],
      ["/online-marketing", "/de/online-marketing"],
      ["/partner-freelancer", "/de/ueber-uns"],
      // The proxy adds /de as well, but only after the trailing-slash redirect: listed here, /leistungen/ takes one hop.
      ["/leistungen", "/de/leistungen"],
      ["/impressum", "/de/impressum"],
      ["/datenschutzerklaerung", "/de/datenschutz"],
      // More old URLs that still had Google impressions (Search Console export, 3 months to 2026-10-06).
      // Old posts lead to the closest guide; /template-pages/* (theme demo pages) stay 404.
      ["/uber-uns", "/de/ueber-uns"],
      ["/team/:slug*", "/de/ueber-uns"],
      ["/newsletter", "/de/kontakt"],
      ["/blog/website-relaunch-wann-er-sinn-macht", "/de/ratgeber/webseite-erneuern"],
      ["/blog/seo-2026-was-wirklich-funktioniert", "/de/ratgeber/lokales-seo-fuer-kmu"],
      ["/blog/:slug*", "/de/ratgeber"],
      ["/category/:slug*", "/de/ratgeber"],
      ["/seo-in-2026-what-businesses-need-to-focus-on-now", "/de/ratgeber/lokales-seo-fuer-kmu"],
      ["/why-your-website-is-your-most-powerful-marketing-asset", "/de/ratgeber/was-eine-kmu-webseite-braucht"],
      // Old theme sections Google still knows (SEO check 2026-10-21); /template-pages/*, /checkout and /wp-* stay 404.
      ["/services", "/de/leistungen"],
      ["/services/online-marketing", "/de/online-marketing"],
      ["/services/:path*", "/de/leistungen"],
      ["/blog-post-categories/:path*", "/de/ratgeber"],
      ["/case-studies/:path*", "/de/referenzen"],
      // Reference renamed to its real domain dersut.ch (2026-10-08)
      ["/de/referenzen/dersut-kaffee", "/de/referenzen/dersut"],
      ["/fr/references/dersut-kaffee", "/fr/references/dersut"],
      // Projects taken off the site 2026-12-23 (KOVALI, NORELA) and the hidden SS Express lead to the overview.
      ...["kovali", "norela", "ss-express"].flatMap((key): [string, string][] => [
        [`/de/referenzen/${key}`, "/de/referenzen"],
        [`/fr/references/${key}`, "/fr/references"],
      ]),
      // Favicon file renamed when the PNG favicon was added (2026-10-08)
      ["/icon.svg", "/icon2.svg"],
    ];
    return [
      // One canonical host: www.webnova.ch -> https://webnova.ch (301)
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.webnova.ch" }],
        destination: "https://webnova.ch/:path*",
        statusCode: 301 as const,
      },
      // Short links for review requests (e-mails, WhatsApp, business cards): webnova.ch/bewertung and /avis open the
      // Google review form of the business profile. Temporary (307), so the target can still change.
      ...(site.google.review ? ["/bewertung", "/avis"].map((source) => ({ source, destination: site.google.review, permanent: false })) : []),
      // Short links in the QR code of the postcard to newly founded companies: webnova.ch/karte and /carte open the
      // Google profile service with a campaign code (Admin > Besucher shows them as «Postkarte»). Temporary (307),
      // so the target can change without reprinting the cards.
      ...(["de", "fr"] as const).map((locale) => ({
        source: locale === "de" ? "/karte" : "/carte",
        destination: `/${locale}/${googleProfil.content[locale].slug}?utm_source=postkarte&utm_medium=print&utm_campaign=neugruendung`,
        permanent: false,
      })),
      // References on request (src/lib/site.ts): the project pages lead to the overview for now (307).
      // Listed before the old-URL map, so the old Dersut address does not take two hops.
      ...(showReferences && referencesOnRequest
        ? [
            { source: "/de/referenzen/:key", destination: "/de/referenzen", permanent: false },
            { source: "/fr/references/:key", destination: "/fr/references", permanent: false },
          ]
        : []),
      ...map.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Next's trailing-slash redirect (skipTrailingSlashRedirect above): every other /path/ goes to /path (308).
      // Client previews keep their slash (src/proxy.ts adds it), because their files use relative paths.
      // The path starts with a character other than a slash, so //host/ never becomes a redirect to //host.
      { source: "/:path((?!vorschau/)[^/\\\\].*)/", destination: "/:path", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
      // Pages only: API responses (PDFs, CSV exports, the page-view beacon) are not documents that run scripts.
      ...["/de/:path*", "/fr/:path*", "/admin/:path*"].map((source) => ({
        source,
        headers: [{ key: "Content-Security-Policy", value: contentSecurityPolicy }],
      })),
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // Client previews (src/app/vorschau, uploaded in Admin > Vorschauen): noindex and the sandbox, see preview-files.ts.
      {
        source: "/vorschau/:path*",
        headers: Object.entries(previewSecurityHeaders).map(([key, value]) => ({ key, value })),
      },
      // Service worker of the admin app (push notifications): always fetched fresh, and it loads nothing itself.
      {
        source: "/admin-sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
};

export default nextConfig;
