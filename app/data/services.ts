// Services content. Rendered by the Services accordion and the /services pages,
// and reused by the Service / OfferCatalog structured data and llms.txt.

export interface Service {
    title: string;
    /** URL segment of the service page: /services/<slug>. */
    slug: string;
    /** <title> (before "| YourMomStudio") and H1, plus the meta description (~155 chars), of the service page. */
    seo: { title: string; description: string };
    // Short category badge shown beside the title.
    label?: string;
    /** The home page card: an H3 that carries the service keyword, and a one-sentence summary. */
    headline: string;
    summary: string;
    description: string;
    tags: string[];
    image?: string;
    // A looping reel shown instead of the still. Plays only while its card is open.
    video?: { src: string; poster: string };
}

// Product Design, Websites and Brand Identity carry client-supplied copy. The
// copy for the other four rows is written to match that voice and should be
// reviewed by whoever owns the content.
export const SERVICES: Service[] = [
    {
        title: "Product Design",
        slug: "product-design",
        headline: "Product design that is dev‑ready on delivery",
        summary: "We work inside your workflow and with your engineers, and ship UI and UX that is ready to build, from early MVP to scaled product.",
        seo: {
            title: "Product design agency for startups and MVPs",
            description:
                "Product design for funded startups: UI and UX, MVP and prototype design, design systems and usability testing, delivered dev-ready by one team."
        },
        description:
            "Most design agencies hand you files. We hand you products. We sit inside your workflow, work with your engineers, and ship interfaces that are dev-ready on delivery, not “almost there, just needs a few tweaks.” From early MVP through scaled product, what we ship is what your users see.",
        tags: [
            "UI & UX design",
            "MVP & prototype design",
            "Design systems & component libraries",
            "User flows & wireframing",
            "Mobile & responsive design",
            "Usability testing & iteration"
        ],
        video: {
            src: "/assets/videos/services/pd-reel.mp4",
            poster: "/assets/images/services/pd-reel-poster.webp"
        }
    },
    {
        title: "Websites",
        slug: "websites",
        headline: "Websites designed and built by one team",
        summary: "Marketing sites, landing pages and replatforms on Webflow, Framer or custom code. We have shipped 50+ sites, and they go live looking exactly like the design.",
        seo: {
            title: "Startup website design and development",
            description:
                "Startup website design agency: marketing sites, landing pages and replatforms designed and built by one team, on Webflow, Framer or custom code."
        },
        description:
            "We’ve shipped 50+ sites, from first launches to full rebrands and replatforms. Designed and built by one team, no handoff, no waiting on dev, no round-tripping between Figma and Slack. The site goes live looking exactly like it looked in the comp.",
        tags: [
            "Marketing & company websites",
            "Landing pages & campaign sites",
            "Webflow & Framer development",
            "CMS setup & content architecture",
            "SEO-ready page structure",
            "Responsive & mobile-first design"
        ],
        video: {
            src: "/assets/videos/services/websites-reel.mp4",
            poster: "/assets/images/services/websites-reel-poster.webp"
        }
    },
    {
        title: "Mobile App",
        slug: "mobile-app",
        headline: "Mobile apps built for one thumb and zero patience",
        summary: "Mobile app design agency for iOS and Android: apps designed and built by one team, from onboarding and user flows to App Store launch.",
        seo: {
            title: "Mobile app design and build for startups",
            description:
                "Mobile app design agency for iOS and Android: one team designs and builds your app, from user flows to App Store launch. From $3,999/month."
        },
        label: "iOS & Android",
        description:
            "Great apps feel obvious to use, and that takes a lot of work behind the scenes. We design and build mobile apps around how people actually use their phones: one thumb, half a minute, zero patience. From first idea to App Store launch, you get one team that owns the whole thing, so what we design is exactly what ships.",
        tags: [
            "iOS & Android app design",
            "Mobile app build: cross-platform development (React Native / Flutter)",
            "Onboarding & user flow design",
            "App Store & Play Store launch support",
            "Push notifications, payments & third-party integrations",
            "Post-launch updates & performance tuning"
        ],
        video: {
            src: "/assets/videos/services/mobile-app-reel.mp4",
            poster: "/assets/images/services/mobile-app-reel-poster.webp"
        }
    },
    {
        title: "SaaS Products",
        slug: "saas-products",
        headline: "SaaS products that make complex features feel simple",
        summary: "Dashboards, onboarding and admin experiences that turn trials into paying users, designed to grow from your first customers to a platform that scales.",
        seo: {
            title: "SaaS product design and development",
            description:
                "SaaS product design agency: strategy, UX, dashboards and onboarding that turns trials into paying users, plus front-end development."
        },
        label: "Web Platforms",
        description:
            "SaaS is hard to design because users come back every day, and every confusing screen costs you a subscriber. We design and build SaaS products that make complex features feel simple, from your first paying customers to a platform that scales. We’ve worked on dashboards, analytics tools, and B2B platforms, and we think like product partners, not just a design vendor.",
        tags: [
            "SaaS product strategy & UX design",
            "Dashboard & data visualization design",
            "Onboarding flows that turn trials into paying users",
            "Multi-role access & admin experiences",
            "Design systems built to scale with your team",
            "Front-end development, ready for your engineers or ours"
        ],
        video: {
            src: "/assets/videos/services/saas-reel.mp4",
            poster: "/assets/images/services/saas-reel-poster.webp"
        }
    },
    {
        title: "Web Management System",
        slug: "web-management-system",
        headline: "Management systems that replace spreadsheets",
        summary: "Custom admin panels and role-based dashboards for operations, clients, inventory and approvals, shaped around how your team already works.",
        seo: {
            title: "Web management systems and admin panels",
            description:
                "Custom admin panels, internal tools and role-based dashboards that replace spreadsheets and manual follow-ups, shaped around how your team works."
        },
        label: "Custom Web Systems",
        description:
            "If your team still runs on spreadsheets, WhatsApp threads, and manual follow-ups, a custom management system pays for itself quickly. We build web-based systems for managing operations, teams, clients, inventory, and approvals, shaped around how your business really works, not a template that makes you adapt. Clear for your staff on day one, flexible enough to grow with you.",
        tags: [
            "Custom admin panels & internal tools",
            "Role-based dashboards & permissions",
            "Workflow automation & approval flows",
            "Reporting, analytics & data export",
            "CRM, inventory, HR & booking systems",
            "Secure cloud hosting, training & ongoing support"
        ],
        video: {
            src: "/assets/videos/services/wms-reel.mp4",
            poster: "/assets/images/services/wms-reel-poster.webp"
        }
    },
    {
        title: "Game Design",
        slug: "game-design",
        headline: "2D game design that earns one more round",
        summary: "Core loop, characters, worlds and the game UI that holds it all together, for mobile casual games and branded experiences.",
        seo: {
            title: "2D game design and art studio",
            description:
                "Game art studio for 2D game design: concept and core loop, characters and environments, game UI and HUD, level design and animation-ready art."
        },
        label: "2D Games",
        description:
            "A good game gets players to want “one more round.” We design 2D games with that in mind, covering mechanics, characters, worlds, and the interface that holds it all together. Whether you’re building a mobile casual game, a branded experience, or an indie project, we handle the art and design so your game looks great and feels good to play.",
        tags: [
            "Game concept & core loop design",
            "2D character, environment & asset design",
            "Game UI/UX, menus, HUD & onboarding",
            "Level design & progression systems",
            "Animation-ready art & sprite sheets",
            "Branded & promotional games"
        ],
        video: {
            src: "/assets/videos/services/game-reel.mp4",
            poster: "/assets/images/services/game-reel-poster.webp"
        }
    },
    {
        title: "Brand Identity",
        slug: "brand-identity",
        headline: "Brand identities your team can actually use",
        summary: "Logo, colour, typography and guidelines that stay consistent across your website, product, social media and print.",
        seo: {
            title: "Logo design and brand identity for startups",
            description:
                "Logo design and brand identity for startups: logo and marks, colour and typography, usable brand guidelines, pitch deck and marketing templates."
        },
        label: "Brand & Visuals",
        description:
            "Your brand is what people remember after they close the tab. We build identities that look sharp and are easy to use, a clear system your team can apply consistently across your website, product, social media, and print. No generic logos, no trend-chasing. Just a brand that sounds like you and stands apart from your competitors.",
        tags: [
            "Logo design & brand mark variations",
            "Color palette, typography & visual language",
            "Brand guidelines your team can actually use",
            "Social media & marketing templates",
            "Stationery, pitch deck & presentation design",
            "Brand voice & messaging direction"
        ],
        video: {
            src: "/assets/videos/services/brand-reel.mp4",
            poster: "/assets/images/services/brand-reel-poster.webp"
        }
    },
    {
        title: "Video Editing",
        slug: "video-editing",
        headline: "Video and reel editing that holds attention past the first second",
        summary: "Reels, Shorts, YouTube videos, podcasts and launch films, edited with captions, sound and a colour grade, and exported for every platform.",
        seo: {
            title: "Video editing and reel editing studio",
            description:
                "Video editing and reel editing for brands, creators and podcasts: reels, YouTube videos, ads and launch films, with captions, sound and colour grade."
        },
        label: "Reels & Video",
        description:
            "Footage from your phone, a studio or a full shoot is only half of a good video. We edit reels and Shorts, podcasts, YouTube videos, commercials and launch films, with the hook, the pacing, the captions and the sound mix that keep people watching, and export each edit for every platform you post on.",
        tags: [
            "Reels & Shorts for Instagram, TikTok and YouTube",
            "Podcast editing, with clips from every episode",
            "YouTube videos, vlogs and long-form edits",
            "Ads, commercials and brand launch films",
            "Captions, titles & motion graphics",
            "Colour grade, sound mix & platform exports"
        ],
        video: {
            src: "/assets/videos/services/video-editing-reel.mp4",
            poster: "/assets/images/services/video-editing-reel-poster.webp"
        }
    }
];

export const serviceHref = (service: Pick<Service, "slug">) => `/services/${service.slug}`;
