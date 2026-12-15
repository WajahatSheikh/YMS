import type { MetadataRoute } from "next";
import { SITE, absoluteUrl } from "./data/site";
import { SERVICES, serviceHref } from "./data/services";
import { PAGE_UPDATED, SERVICES_UPDATED } from "./data/pageDates";
import { TUIT } from "./portfolio/tuit-luxury-candle/content";
import { NW } from "./portfolio/naturally-white/content";
import { MB } from "./portfolio/mdrn-blk/content";
import { GME } from "./portfolio/global-minds-education/content";
import { SS } from "./portfolio/squat-smart/content";
import { PS } from "./portfolio/paramount-students/content";

// /sitemap.xml — only pages meant to rank.
//
// <lastmod> is each page's real last-edit date (app/data/pageDates.ts), never
// the build time: a sitemap that says every page changed on every deploy
// teaches Google to ignore its dates.
//
// Of the /portfolio/* case studies only the real ones are listed (CASE_STUDIES).
// The rest are placeholder projects, marked noindex (see
// app/portfolio/[slug]/page.tsx). Add each one here when it is replaced with a
// real case study.
// Each case study lists its share image (image sitemap) and, where it has films,
// the video (video sitemap), so Google Images and Video can find them.
const CASE_STUDIES = [PS, SS, GME, MB, TUIT, NW].map((study) => ({ path: study.path, lastModified: study.published, image: study.og.src }));
const VIDEOS: Record<string, NonNullable<MetadataRoute.Sitemap[number]["videos"]>> = {
    [PS.path]: [
        {
            title: "Paramount Students app showreel",
            description: "A one-minute film of the Paramount Students iOS and Android app: the problem, the six stages of the project and the screens.",
            thumbnail_loc: absoluteUrl(PS.reel.video.poster),
            content_loc: absoluteUrl(PS.reel.video.src),
            duration: 63
        },
        {
            title: "Paramount Students app walkthrough",
            description: "Seven flows of the Paramount Students app as a walkthrough: sign up, sign in, browse programs, universities, chat, profile and virtual tour.",
            thumbnail_loc: absoluteUrl(PS.walkthrough.video.poster),
            content_loc: absoluteUrl(PS.walkthrough.video.src),
            duration: 49
        }
    ]
};

// <changefreq> and <priority> are ignored by Google, so the sitemap leaves them
// out; the only signals it carries are the URL and its real <lastmod>.
const PAGES: { path: string }[] = [
    { path: "/design-subscription" },
    { path: "/portfolio" },
    { path: "/services" },
    { path: "/pricing" },
    { path: "/tools/mvp-cost-calculator" },
    { path: "/book-a-call" },
    { path: "/process" },
    { path: "/team" },
    { path: "/faq" }
];

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE.url, lastModified: PAGE_UPDATED["/"] },
        ...PAGES.map((page) => ({ url: absoluteUrl(page.path), lastModified: PAGE_UPDATED[page.path] })),
        ...SERVICES.map((service) => ({ url: absoluteUrl(serviceHref(service)), lastModified: PAGE_UPDATED[serviceHref(service)] ?? SERVICES_UPDATED })),
        ...CASE_STUDIES.map((study) => ({
            url: absoluteUrl(study.path),
            lastModified: study.lastModified,
            images: [absoluteUrl(study.image)],
            ...(VIDEOS[study.path] ? { videos: VIDEOS[study.path] } : {})
        }))
    ];
}
