import { CASE_STUDIES } from "@/app/data/caseStudies";

// The home page "Case studies" section: one tab per kind of work, each listing
// the real case studies in it. A tab with no case studies yet shows an honest
// "Uploading soon" panel instead of placeholders.
//
// To add a case study: build its page (app/portfolio/<slug>), add it to
// CASE_STUDIES in app/data/caseStudies.ts, then list its slug in the right
// category below with a one-line teaser and its preview reel.

export interface WorkProject {
    slug: string;
    path: string;
    title: string;
    category: string;
    year: string;
    teaser: string;
    image: string;
    imageAlt: string;
    /** 1280 × 880 reel for hover / in-view preview; `reelSmall` (640 × 440) on phones. */
    reel?: string;
    reelSmall?: string;
    /** A project with a reel and a card but no case study page yet: the card does not link and says "Coming soon". */
    soon?: boolean;
    /** A finished film: the card opens it in a player instead of linking to a case study page. */
    film?: { src: string; portrait: boolean; duration: string };
}

export interface WorkCategory {
    id: string;
    label: string;
    /** The label in sentence case, for running text ("Mobile app case studies…"). */
    name: string;
    /** One line under the tabs: what this kind of work is. */
    intro: string;
    /** Shown when the tab has no case studies yet. */
    soon: string;
    projects: WorkProject[];
}

const REELS = "/assets/videos/work";
const FILMS = "/assets/videos/work/films";

const project = (slug: string, teaser: string, reel: string, reelSmall: string): WorkProject => {
    const study = CASE_STUDIES.find((s) => s.slug === slug);
    if (!study) throw new Error(`work.ts: no case study "${slug}" in CASE_STUDIES`);
    return {
        slug,
        path: study.path,
        title: study.client,
        category: study.category,
        year: study.year,
        teaser,
        image: study.image,
        imageAlt: study.imageAlt,
        reel: `${REELS}/${reel}`,
        reelSmall: `${REELS}/${reelSmall}`
    };
};

export const WORK_CATEGORIES: WorkCategory[] = [
    {
        id: "mobile-app",
        label: "Mobile App",
        name: "Mobile app",
        intro: "iOS and Android apps, from first flows to the screens a developer can build from.",
        soon: "Our mobile app case studies are being written up.",
        projects: [
            project("paramount-students", "Interactive showcase of an iOS and Android study abroad app: one profile, 322 screens and a 154-variable design system.", "paramount-students-reel.mp4", "paramount-students-preview.mp4")
        ]
    },
    {
        id: "website-design",
        label: "Website Design",
        name: "Website",
        intro: "Websites and online stores, designed for desktop, tablet and phone and handed over as a build-ready system.",
        soon: "Website case studies are being written up.",
        projects: [
            project("squat-smart", "Shopify landing page and product page for an at-home squat mat, built around its A, B and C foot zones.", "squat-smart-website-reel.mp4", "squat-smart-website-preview.mp4"),
            project("global-minds-education", "Seven-page website for an online university partner, rebuilt phone first for desktop, iPad and mobile.", "gme-website-reel.mp4", "gme-website-preview.mp4"),
            project("mdrn-blk", "Skatewear e-commerce homepage, rebuilt for desktop, iPad and mobile around a sticker-bombed design system.", "mdrn-blk-website-reel.mp4", "mdrn-blk-website-preview.mp4"),
            project("naturally-white", "Eight-page teeth-whitening website built around one job: getting the visitor to book.", "naturally-white-website-reel.mp4", "naturally-white-website-reel-sm.mp4"),
            project("tuit-luxury-candle", "Luxury candle storefront with a calm, slow-burn design system for three screen sizes.", "tuit-candle-website-reel.mp4", "tuit-candle-website-preview.mp4")
        ]
    },
    {
        id: "branding",
        label: "Branding",
        name: "Branding",
        intro: "Identities, logos and the visual systems that carry them across product and marketing.",
        soon: "Our branding case studies are being written up.",
        projects: [
            {
                // From the owner's portfolio: the same card, reel and wording.
                slug: "global-minds-brand",
                path: "",
                title: "Global Minds Education",
                category: "Logo and brand identity",
                year: "2024",
                teaser: "Four learners, one mark. Logo, colour, type, stationery and social posts for an online degree provider, redrawn when Global Learners became Global Minds.",
                image: "/assets/images/work/global-minds-brand/global-minds-brand-card.webp",
                imageAlt: "Global Minds Education brand identity: the pinwheel mark, wordmark and colour palette on navy",
                reel: `${REELS}/global-minds-brand-reel.mp4`,
                reelSmall: `${REELS}/global-minds-brand-preview.mp4`,
                soon: true
            },
            {
                // From the owner's portfolio: the same card, reel and wording.
                slug: "a-mothers-luv",
                path: "",
                title: "A Mother’s Luv",
                category: "Logo and branding",
                year: "",
                teaser: "A line-art mark for a skin and hair care brand. Logo and identity for A Mother’s Luv, a skin and hair care line: a gold line-art mark, a warm palette, and packaging for jars, bottles, boxes and stationery.",
                image: "/assets/images/work/a-mothers-luv/a-mothers-luv-card.webp",
                imageAlt: "A Mother’s Luv branding: a model holding the jar inside an arch, the gold line-art mark in a tagline ring, and the brand palette",
                reel: `${REELS}/a-mothers-luv-reel.mp4`,
                reelSmall: `${REELS}/a-mothers-luv-preview.mp4`,
                soon: true
            },
            {
                // From the owner's portfolio: the same card, reel and wording.
                slug: "omix-technologies",
                path: "",
                title: "OMIX Technologies",
                category: "Logo and branding",
                year: "2017",
                teaser: "A cell-cluster mark for a biotech startup. Logo for OMIX Technologies, a biotech startup working on regenerative medicine: a sphere of connected cells, with orange, white, green and blue versions.",
                image: "/assets/images/work/omix-technologies/omix-technologies-card.webp",
                imageAlt: "OMIX Technologies branding: the orange cell-cluster mark under a microscope lens, the wordmark and the brand palette",
                reel: `${REELS}/omix-technologies-reel.mp4`,
                reelSmall: `${REELS}/omix-technologies-preview.mp4`,
                soon: true
            }
        ]
    },
    {
        id: "saas-product",
        label: "SaaS Product",
        name: "SaaS product",
        intro: "Dashboards and web apps for startups, designed around the workflows people repeat every day.",
        soon: "Our SaaS product case studies are being written up.",
        projects: [
            {
                // From the owner's portfolio: the same card, reel and wording. (Paramount Students is not repeated here: it is already under Mobile App.)
                slug: "goalytics",
                path: "",
                title: "Goalytics",
                category: "AI OKR platform",
                year: "2024 to now",
                teaser: "Build your OKR strategy with AI. An AI-powered OKR platform, designed from the first user story to a production-ready system.",
                image: "/assets/images/work/goalytics/goalytics-card.webp",
                imageAlt: "Goalytics OKR intelligence logo on a tablet screen",
                reel: `${REELS}/goalytics-reel.mp4`,
                reelSmall: `${REELS}/goalytics-preview.mp4`,
                soon: true
            },
            {
                slug: "dp-world",
                path: "",
                title: "DP World ConnectiveOne",
                category: "Multi-tenant management system",
                year: "2025 to 2026",
                teaser: "One design system behind two admin apps. A back office for an employee super-app: one design system behind a Super Admin and a Tenant Admin, across 526 screens.",
                image: "/assets/images/work/dp-world/dp-world-card.webp",
                imageAlt: "DP World ConnectiveOne user management dashboard on a desktop monitor",
                soon: true
            },
            {
                slug: "university-and-school-portals",
                path: "",
                title: "University and high school portals",
                category: "Admissions and verification portals",
                year: "2022 to 2024",
                teaser: "The other two sides of Paramount Students: universities receive applications and send decisions, and high schools verify a student’s documents once.",
                image: "/assets/images/work/university-and-school-portals/university-and-school-portals-card.webp",
                imageAlt: "The Paramount Students portal sign-in screen beside a photo of a university campus",
                soon: true
            }
        ]
    },
    {
        id: "game-design",
        label: "Game Design",
        name: "Game design",
        intro: "Learning and casual games, from game loop and levels to the interface around them.",
        soon: "Our game design case studies are being written up.",
        projects: [
            {
                // From the owner's portfolio ("MUSE learning games"): the same card, reel and wording.
                slug: "muse-learning-games",
                path: "",
                title: "MUSE learning games",
                category: "Educational games",
                year: "2017 to 2020",
                teaser: "The school curriculum, turned into games. More than 25 award-winning educational games for MUSE, a learning app for children from kindergarten to grade 5.",
                image: "/assets/images/work/muse-learning-games/muse-learning-games-card.webp",
                imageAlt: "MUSE learning games: a school timetable whose lessons turn into game title screens, under the headline The school curriculum, turned into games",
                reel: `${REELS}/muse-learning-games-reel.mp4`,
                reelSmall: `${REELS}/muse-learning-games-preview.mp4`,
                soon: true
            },
            {
                // One MUSE game on its own card, from the owner's portfolio ("Flutter Word"): same wording and reel.
                slug: "flutter-word",
                path: "",
                title: "Flutter Word",
                category: "Game design",
                year: "",
                teaser: "Birds carry words up the sky. A word game for MUSE: birds rise from the bottom of the screen carrying words, and the player taps the right one. Title, play, settings and score screens, with the buttons, baskets and birds behind them.",
                image: "/assets/images/work/flutter-word/flutter-word-card.webp",
                imageAlt: "Flutter Word: the game title screen on an iPad, with two square birds beside the logo and a Play button, over a wall of game screens",
                reel: `${REELS}/flutter-word-reel.mp4`,
                reelSmall: `${REELS}/flutter-word-preview.mp4`,
                soon: true
            }
        ]
    },
    {
        id: "video-editing",
        label: "Video Editing",
        name: "Video editing",
        intro: "Reels, YouTube videos, podcasts and launch films, edited with captions and sound for every platform.",
        soon: "Our video editing work is being uploaded.",
        projects: [
            {
                slug: "tvc-showreel",
                path: "",
                title: "TVC showreel",
                category: "Commercials · 16:9",
                year: "",
                teaser: "Commercials for Daraz, HBL and L'Oréal Professionnel, cut together into one showreel.",
                image: "/assets/images/work/films/tvc-showreel-card.webp",
                imageAlt: "A frame from the TVC showreel: a presenter in a suit holds up a glowing logo in an HBL commercial",
                reel: `${FILMS}/tvc-showreel-reel.mp4`,
                reelSmall: `${FILMS}/tvc-showreel-preview.mp4`,
                film: { src: `${FILMS}/tvc-showreel.mp4`, portrait: false, duration: "1:21" }
            },
            {
                slug: "7up-collection-reel-1",
                path: "",
                title: "The 7UP Collection, reel 1",
                category: "Brand reel · 9:16",
                year: "",
                teaser: "A vertical reel for Sapphire West x 7UP: a model in the green and white collection, cut to the beat.",
                image: "/assets/images/work/films/7up-collection-reel-1-card.webp",
                imageAlt: "A model in a 7UP bucket hat and green and white top holds up a can of 7UP",
                reel: `${FILMS}/7up-collection-reel-1-reel.mp4`,
                reelSmall: `${FILMS}/7up-collection-reel-1-preview.mp4`,
                film: { src: `${FILMS}/7up-collection-reel-1.mp4`, portrait: true, duration: "0:20" }
            },
            {
                slug: "7up-collection-reel-2",
                path: "",
                title: "The 7UP Collection, reel 2",
                category: "Brand reel · 9:16",
                year: "",
                teaser: "The second vertical reel for Sapphire West x 7UP, made to run next to the first.",
                image: "/assets/images/work/films/7up-collection-reel-2-card.webp",
                imageAlt: "A model in a green and white jacket in front of a building, from the second 7UP collection reel",
                reel: `${FILMS}/7up-collection-reel-2-reel.mp4`,
                reelSmall: `${FILMS}/7up-collection-reel-2-preview.mp4`,
                film: { src: `${FILMS}/7up-collection-reel-2.mp4`, portrait: true, duration: "0:20" }
            },
            {
                slug: "russell-peters-bts",
                path: "",
                title: "Russell Peters BTS",
                category: "Behind the scenes · 9:16",
                year: "",
                teaser: "A behind-the-scenes edit of Russell Peters, cut for vertical feeds.",
                image: "/assets/images/work/films/russell-peters-bts-card.webp",
                imageAlt: "Russell Peters in a black cap and sunglasses, from a behind-the-scenes edit",
                reel: `${FILMS}/russell-peters-bts-reel.mp4`,
                reelSmall: `${FILMS}/russell-peters-bts-preview.mp4`,
                film: { src: `${FILMS}/russell-peters-bts.mp4`, portrait: true, duration: "0:25" }
            },
            {
                slug: "shenzhen-city-of-the-future",
                path: "",
                title: "Shenzhen: city of the future",
                category: "Travel story · 16:9",
                year: "",
                teaser: "A narrated short on Shenzhen: skyline footage, captions on every line and a sound mix under the voiceover.",
                image: "/assets/images/work/films/shenzhen-city-of-the-future-card.webp",
                imageAlt: "Shenzhen's skyline at night with the caption: and still become one of the safest cities on earth",
                reel: `${FILMS}/shenzhen-city-of-the-future-reel.mp4`,
                reelSmall: `${FILMS}/shenzhen-city-of-the-future-preview.mp4`,
                film: { src: `${FILMS}/shenzhen-city-of-the-future.mp4`, portrait: false, duration: "0:31" }
            },
            {
                slug: "creator-vlog",
                path: "",
                title: "Creator vlog",
                category: "YouTube · 16:9",
                year: "",
                teaser: "A vlog cut with kinetic captions, cut-out titles and a punch-in on every beat. Contains strong language.",
                image: "/assets/images/work/films/creator-vlog-card.webp",
                imageAlt: "A creator in sunglasses on a lawn with torn-paper style titles and a caption over the footage",
                reel: `${FILMS}/creator-vlog-reel.mp4`,
                reelSmall: `${FILMS}/creator-vlog-preview.mp4`,
                film: { src: `${FILMS}/creator-vlog.mp4`, portrait: false, duration: "0:27" }
            },
            {
                slug: "food-creator-reel",
                path: "",
                title: "Food creator reel",
                category: "Reel · 9:16",
                year: "",
                teaser: "A vertical edit of a food creator building and tasting a giant cookie stack, cut tight for Reels and Shorts.",
                image: "/assets/images/work/films/food-creator-reel-card.webp",
                imageAlt: "A creator behind a tall stack of chocolate chip cookies on a wooden board",
                reel: `${FILMS}/food-creator-reel-reel.mp4`,
                reelSmall: `${FILMS}/food-creator-reel-preview.mp4`,
                film: { src: `${FILMS}/food-creator-reel.mp4`, portrait: true, duration: "0:18" }
            }
        ]
    }
];

// The headline count is case studies you can open; a "coming soon" card is not one yet.
export const WORK_COUNT = WORK_CATEGORIES.reduce((n, c) => n + c.projects.filter((p) => !p.soon && !p.film).length, 0);
