import type { NextConfig } from "next";

// Security headers sent with every response.
//
// The Content-Security-Policy is deliberately limited to directives that can't
// break the page: no plugins, no <base> hijacking, forms only post to us, and
// the site can't be framed by another origin (clickjacking). Script and frame
// sources aren't restricted — the inline theme script, Google Tag Manager and
// the Calendly booking iframe would each need allow-listing, and nonces would
// force every page to render dynamically instead of statically.
//
// HSTS leaves out includeSubDomains: mail/webmail subdomains are served by the
// hosting panel, not Vercel, and may not all have certificates.
const SECURITY_HEADERS = [
    {
        key: "Content-Security-Policy",
        value: "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
    },
    { key: "Strict-Transport-Security", value: "max-age=63072000" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "SAMEORIGIN" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" }
];

const nextConfig: NextConfig = {
    // Lets a production build run beside `next dev` without clobbering .next.
    distDir: process.env.NEXT_DIST_DIR || ".next",
    poweredByHeader: false,
    sassOptions: {
        // Note: no `additionalData` here — globals.scss opens with `@use`, and
        // Sass requires `@use` to precede every other rule, so a prepended
        // `@import` breaks the build. Stylesheets import _variables.scss directly.
        silenceDeprecations: ["import", "legacy-js-api"]
    },
    async headers() {
        return [
            { source: "/:path*", headers: SECURITY_HEADERS },
            // Reels and previews keep their file names, so they get a week, not a
            // year: long enough that a repeat visit never re-checks a 1 MB video
            // (it was `max-age=0`, a revalidation on every play), short enough
            // that a replaced file shows up within days.
            // Images and icons served straight from /public (logos, SVGs) had no
            // cache lifetime; a week matches the videos. next/image output is
            // already cached for a year.
            {
                source: "/assets/images/:path*",
                headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }]
            },
            {
                source: "/icons/:path*",
                headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }]
            },
            {
                source: "/assets/videos/:path*",
                headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }]
            }
        ];
    }
};

export default nextConfig;
