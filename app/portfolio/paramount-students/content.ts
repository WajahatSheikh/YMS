// Paramount Students showcase: every word and number on the page.
//
// Source: Figma file bGd0GJyxtIjPiUSSDs7Kbn "Paramount Students 2026" (the iOS
// redesign canvas, every flow drawn as happy path, edge cases and corner cases),
// its "YMS Case Study" frame (212:57901) and the two films made from it. The
// figures are the ones written in that frame: 200 hours of work, 322 screens,
// 82 components on 154 variables, 64 component sets, 327 variants. They are
// counts of design work, not performance claims; the app has no usage data here
// and the page does not say it has launched.

const IMG = "/assets/images/work/paramount-students";
const VID = "/assets/videos/case-studies";

/** A screen export: 640 px wide, 1385 px tall is one full phone screen; taller ones scroll. */
const screen = (code: string, h: number, alt: string, label: string) => ({
    src: `${IMG}/ps-screen-${code}.webp`,
    width: 640,
    height: h,
    alt,
    label
});

export const PS = {
    slug: "paramount-students",
    path: "/portfolio/paramount-students",
    client: "Paramount Students",
    clientShort: "Paramount",
    category: "Mobile app design",
    year: "2026",
    published: "2026-12-02",

    seoTitle: "Paramount Students app design showcase",
    seoDescription:
        "Interactive showcase of the Paramount Students iOS and Android app: one profile, 322 screens, a 154-variable design system and two films.",

    hero: {
        meta: ["Interactive showcase", "iOS and Android · 322 screens", "YourMomStudio · 2026"],
        title: ["One profile.", "Every university."],
        titleFor: "Paramount Students app design",
        intro: "Paramount Students helps students find, apply to and get into university, at home or abroad. We designed the whole app: one profile, a school check done once, and every application, fee and chat with the university in a single place.",
        cue: "Scroll to run the app",
        reel: "Watch the showreel",
        byline: { name: "Wajahat Sheikh", role: "Head of Product Design", date: "December 2026" },
        mark: { src: `${IMG}/ps-mark.svg`, alt: "Paramount Students logo: a looping P" },
        phones: [
            { src: `${IMG}/ps-hero-home.webp`, width: 640, height: 1385, alt: "Paramount Students home screen: Good morning Gustavo, browse by program, study abroad places and leading universities", label: "Home" },
            { src: `${IMG}/ps-hero-profile.webp`, width: 640, height: 1385, alt: "Paramount Students profile: a yellow student ID card for Gustavo Ferreira, profile 80 percent complete and the document vault", label: "Profile" }
        ]
    },

    stats: {
        label: "By the numbers",
        title: "A whole product, *drawn to the last state.*",
        items: [
            { value: 200, suffix: "", label: "Hours of work" },
            { value: 322, suffix: "", label: "Screens designed" },
            { value: 82, suffix: "", label: "Components" },
            { value: 154, suffix: "", label: "Variables behind them" }
        ],
        note: "Figures are from the project file: design work, not app usage."
    },

    reel: {
        no: "01",
        label: "Showreel",
        title: "The whole app, *in a minute.*",
        body: "A one-minute film of the product: why choosing a university is exhausting, the six stages we worked through, and the screens that fix it.",
        video: { src: `${VID}/ps-showreel.mp4`, poster: `${IMG}/ps-showreel-poster.webp`, alt: "Paramount Students showreel: the app's screens on a yellow ground", width: 1280, height: 720, length: "1:03" }
    },

    flows: {
        no: "02",
        label: "Run the app",
        title: "Scroll, and *the app runs itself.*",
        body: "Seven flows, every screen real. Scroll to step through them, or pick a flow. On a phone, tap a flow and swipe the steps.",
        hint: "Scroll to step through the app",
        list: [
            {
                id: "sign-up",
                name: "Sign up",
                line: "Create your account and profile in minutes.",
                steps: [
                    { ...screen("su1", 1385, "Onboarding: Ready when you are, with Create free account and Browse programs first", "Create a free account") },
                    { ...screen("su2", 1385, "Let's set up your profile: profile, contacts, education, documents and review", "Set up your profile") },
                    { ...screen("su3", 1385, "About you: name and date of birth, written the way it appears on your passport", "Add your details") },
                    { ...screen("su4", 1385, "Profile sent: submitted, school verification and start applying", "Profile sent") }
                ]
            },
            {
                id: "sign-in",
                name: "Sign in",
                line: "No password. Just a one-time code.",
                steps: [
                    { ...screen("si1", 1385, "Welcome back: sign in with your email", "Enter your email") },
                    { ...screen("si2", 1385, "Enter the code: a four-digit code sent to your email", "Type the 4-digit code") },
                    { ...screen("si3", 1385, "You're in: your email is verified, with two applications waiting", "You're in") }
                ]
            },
            {
                id: "browse-programs",
                name: "Browse programs",
                line: "Search, filter and open the program that fits you.",
                steps: [
                    { ...screen("bp1", 3170, "Home: browse by program, study abroad places, leading universities and popular programs", "Start from Home") },
                    { ...screen("bp2", 2294, "Search results for computer science with filters and match scores", "Search and filter") },
                    { ...screen("bp3", 1513, "BSc Computer Science program page with duration, tuition, start date and requirements met", "Open the program") }
                ]
            },
            {
                id: "universities",
                name: "Universities",
                line: "Compare tuition, ranking and acceptance at a glance.",
                steps: [
                    { ...screen("un1", 1935, "University search results with ranking, tuition, acceptance rate and international share", "Search universities") },
                    { ...screen("un2", 1519, "University of Waterloo overview: students, international share, tuition and acceptance", "See the overview") },
                    { ...screen("un3", 1385, "University of Waterloo programs filtered by level, with a fit check on each", "Programs that fit you") }
                ]
            },
            {
                id: "chat",
                name: "Chat",
                line: "Talk to the admissions office, topic by topic.",
                steps: [
                    { ...screen("ch1", 1385, "Inbox: chat opens once you apply, with one thread per university", "Open your inbox") },
                    { ...screen("ch2", 1385, "University of Alberta topics: admission fee and payment slip, documents, admission question", "Pick a topic") },
                    { ...screen("ch3", 1385, "A fee thread: the payment slip is attached and the receipt is confirmed in the same place", "Answers in one thread") }
                ]
            },
            {
                id: "profile",
                name: "Your profile",
                line: "One student ID and one document vault for every application.",
                steps: [
                    { ...screen("pr1", 1735, "Profile: student ID card, profile 80 percent complete and the document vault", "Your student ID") },
                    { ...screen("pr2", 1385, "Documents: eight documents with verified, needs attention and required states", "Document vault") },
                    { ...screen("pr3", 1385, "Profile complete: 100 percent, with the student ID and every document verified", "Profile complete") }
                ]
            },
            {
                id: "virtual-tour",
                name: "Virtual tour",
                line: "Walk the campus in 360 before you apply.",
                steps: [
                    { ...screen("vt1", 1430, "Campus tour: University of Waterloo, twelve places to look around in 360", "Start the tour") },
                    { ...screen("vt2", 1385, "A 360 view of the Rufford Library reading room with places to jump to", "Look around in 360") },
                    { ...screen("vt3", 1385, "The campus map with the library pinned and directions", "Jump on the campus map") },
                    { ...screen("vt4", 1385, "Tour finished: eight of twelve places seen, with the programs at Waterloo next", "Tour finished") }
                ]
            }
        ]
    },

    wall: {
        no: "03",
        label: "Every state",
        title: "322 screens. *Nothing left to guess.*",
        body: "Every flow is drawn three ways: the happy path, the edge cases where something goes wrong, and the corner cases nobody plans for. A wrong code, an expired code, no internet, the largest text size, an iPhone SE.",
        legend: [
            { kind: "happy", label: "Happy path", text: "The way it should go" },
            { kind: "edge", label: "Edge case", text: "Something goes wrong" },
            { kind: "corner", label: "Corner case", text: "The rare one" }
        ],
        hint: "Hover a screen to read its name"
    },

    process: {
        no: "04",
        label: "Process",
        title: "From a blank brief to a shipped app, in *six stages.*",
        body: "Each stage asked its own questions, produced its own outputs and handed something concrete to the next. Every step builds on the one before.",
        stages: [
            { no: "01", name: "Discover", tone: "blue", items: ["Kickoff and brief", "Stakeholder goals", "Competitor audit", "Success metrics"] },
            { no: "02", name: "Research", tone: "green", items: ["Student interviews", "Personas", "Jobs to be done", "Journey map"] },
            { no: "03", name: "Define", tone: "orange", items: ["Information architecture", "User flows", "Edge and corner cases", "Wireframes"] },
            { no: "04", name: "Design", tone: "yellow", items: ["Visual direction", "Design system", "High fidelity screens", "iOS and Android patterns"] },
            { no: "05", name: "Validate", tone: "red", items: ["Clickable prototype", "Usability tests", "Accessibility check", "Iteration"] },
            { no: "06", name: "Ship", tone: "ink", items: ["Dev handoff", "Specs and annotations", "Motion and showreel", "Launch support"] }
        ]
    },

    structure: {
        no: "05",
        label: "Structure",
        title: "Eight rooms. *One map.*",
        body: "The app is eight areas, and every screen has one home in them. A student can always say where they are.",
        rooms: [
            { name: "Sign in", items: ["Email or phone", "One-time code", "Profile setup", "School verification"] },
            { name: "Home", items: ["Your applications", "Browse by program", "Study abroad places", "Leading universities", "Edit your feed"] },
            { name: "Search", items: ["Programs", "Universities", "Countries", "Filters and sort"] },
            { name: "University", items: ["Overview", "Programs", "Costs", "Campus", "Ask an advisor"] },
            { name: "Applications", items: ["All applications", "Offer and accept", "Application detail", "Application fee", "Swipe actions"] },
            { name: "Chats", items: ["Topic thread", "University topics", "Paramount advisors", "Notification settings"] },
            { name: "Saved", items: ["Wallet", "Compare up to 3", "Dream schools"] },
            { name: "Profile", items: ["Student ID", "Document vault", "Edit details", "Settings"] }
        ]
    },

    system: {
        no: "06",
        label: "Design system",
        title: "One yellow. *One typeface.* 154 variables.",
        body: "Paramount yellow carries the brand and the main action. Neutrals do the work, and blue, green, orange and red are kept for meaning. Tap a swatch to tint the page and copy its hex.",
        palette: [
            { name: "yellow/500", hex: "#F1C111", role: "Brand, main action", big: true },
            { name: "yellow/300", hex: "#F8D65A", role: "Hover, highlight" },
            { name: "yellow/100", hex: "#FFF3CC", role: "Soft ground" },
            { name: "neutral/900", hex: "#191C1C", role: "Text, dark button" },
            { name: "neutral/700", hex: "#444A5B", role: "Secondary text" },
            { name: "neutral/300", hex: "#BDC2D0", role: "Lines, disabled" },
            { name: "blue/600", hex: "#007AFF", role: "Links, info" },
            { name: "blue/100", hex: "#D6E6F5", role: "Info ground" },
            { name: "green/500", hex: "#34C759", role: "Verified, success" },
            { name: "green/100", hex: "#D1FADF", role: "Success ground" },
            { name: "orange/500", hex: "#F79009", role: "Warning, expiring" },
            { name: "red/500", hex: "#F04438", role: "Error, required" }
        ],
        typeLabel: "Main font",
        family: "Inter",
        scaleLabel: "Type scale",
        scale: [
            { sample: "Find your university", name: "Display / Large", spec: "40 · Bold", size: 40, weight: 700 },
            { sample: "Apply from one profile", name: "Heading / H1", spec: "32 · Bold", size: 32, weight: 700 },
            { sample: "Track every application", name: "Heading / H2", spec: "28 · Semi Bold", size: 28, weight: 600 },
            { sample: "Chat with admissions", name: "Heading / H3", spec: "24 · Semi Bold", size: 24, weight: 600 },
            { sample: "University of Waterloo", name: "Title / Large", spec: "17 · Semi Bold", size: 17, weight: 600 },
            { sample: "Spring intake is open. Co-op in every program.", name: "Body / Large", spec: "16 · Regular", size: 16, weight: 400 },
            { sample: "Explore universities", name: "Label / Medium", spec: "14 · Medium", size: 14, weight: 500 },
            { sample: "Tuition per year", name: "Caption / Regular", spec: "10 · Regular", size: 10, weight: 400 }
        ]
    },

    components: {
        no: "07",
        label: "Components",
        title: "Every piece is a component, *every state drawn.*",
        body: "Application and verification passes, program cards, the tab bar, inputs, toasts, switches, the student ID. Each one is built once and bound to the same variables.",
        caption: "64 component sets · 327 variants · every one bound to the same 154 variables",
        board: { src: `${IMG}/ps-board-components.webp`, alt: "Component board: application pass, verification pass, buttons, inputs, program and university cards, tab bar, toasts, switches, OTP boxes and the student ID card", width: 2400, height: 1499 }
    },

    // The design file's own presentation boards, exported at 2x and shown at full size.
    boards: {
        no: "08",
        label: "The screens",
        title: "The boards, *at full size.*",
        body: "The presentation boards from the design file, exported at twice the size, so every label and every state can be read.",
        items: [
            {
                no: "01",
                name: "Main",
                caption: "Home at the centre, with search and filters on the left and the profile set-up on the right.",
                src: `${IMG}/ps-board-main.webp`,
                alt: "Main board: the Home screen at the centre, search results and the filter sheet on the left, and the profile set-up, About you, Review and send and Profile sent screens on the right",
                width: 2400,
                height: 1999
            },
            {
                no: "02",
                name: "Browse programs, Saved, Virtual tour",
                caption: "Browse programs, your feed, saved programs with compare, and the campus tour with its map.",
                src: `${IMG}/ps-board-browse-saved-tour.webp`,
                alt: "Board of app screens: a program list for Arts and Design, the Your feed sheet, saved programs with a side-by-side compare screen, and the Campus tour progress and map screens",
                width: 2400,
                height: 2967
            },
            {
                no: "03",
                name: "Course and apply",
                caption: "A program page, the requirements check, fees, a two-step application and the application pass.",
                src: `${IMG}/ps-board-course-apply.webp`,
                alt: "Course and apply board: the BSc Computer Science program page, the requirements check, the fees tab, apply step one with documents, apply step two with the fee note, and the application tracker",
                width: 2400,
                height: 2963
            },
            {
                no: "04",
                name: "Store artwork",
                caption: "One profile to find, apply to and get into university, at home or abroad.",
                src: `${IMG}/ps-board-store-banner.webp`,
                alt: "Store artwork: a student smiling at a laptop with application cards for an offer, an action needed and an in-review application, beside the headline Your next university is one tap away and the app on a phone",
                width: 2400,
                height: 1433
            }
        ]
    },

    walkthrough: {
        no: "09",
        label: "Walkthrough",
        title: "The seven flows, *as a film.*",
        body: "The same flows, recorded as a walkthrough with chapters. Jump to any one.",
        video: { src: `${VID}/ps-flows.mp4`, poster: `${IMG}/ps-flows-poster.webp`, alt: "Paramount Students walkthrough: sign up, sign in, browse programs, universities, chat, profile and virtual tour", width: 1280, height: 720, length: "0:49" },
        // Seconds into the film where each chapter starts.
        chapters: [
            { label: "Sign up", at: 2.5 },
            { label: "Sign in", at: 9.5 },
            { label: "Programs", at: 15.5 },
            { label: "Universities", at: 21.5 },
            { label: "Chat", at: 27.5 },
            { label: "Profile", at: 33.5 },
            { label: "Virtual tour", at: 39.5 }
        ]
    },

    closing: {
        title: "Building an app? *Let's design all of it.*",
        text: "From the first interview to the last empty state, we design and hand over the whole product.",
        links: [
            { label: "Mobile app design", href: "/services/mobile-app" },
            { label: "Product design", href: "/services/product-design" },
            { label: "Design subscription", href: "/design-subscription" }
        ]
    },

    og: { src: `${IMG}/ps-showreel-case-study-og.jpg`, width: 1200, height: 630 },
    hands: { src: `${IMG}/ps-hero-hands.webp`, alt: "Two hands holding phones that show the Paramount Students app, around the Paramount Students logo on a yellow ground", width: 1920, height: 1080 },
    window: { src: `${IMG}/ps-student-window.webp`, alt: "A student writing in a notebook beside a bright window", width: 789, height: 1080 }
} as const;

/** "One *phrase* here" → "One phrase here" (for metadata and schema). */
export const plain = (text: string) => text.replace(/\*/g, "");
