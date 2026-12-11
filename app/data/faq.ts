// FAQ content. Rendered by the FAQ section and mirrored, word for word, into
// the FAQPage structured data — Google requires the schema to match what is
// visible on the page, so edit answers here and both stay in sync.

export type FaqTopic = "Pricing" | "Process" | "Team" | "Ownership";

export interface Faq {
    question: string;
    answer: string;
    /** Groups the question for the topic filter in the FAQ section. */
    topic: FaqTopic;
}

export const FAQS: Faq[] = [
    {
        question: "What's included for $3,999 a month?",
        topic: "Pricing",
        answer:
            "A full product team — design, frontend, backend, QA and a technical PM — working on your product every week. Not hours in a bucket: an actual team on a sprint cadence."
    },
    {
        question: "How quickly will I see something real?",
        topic: "Process",
        answer:
            "Working design in week one, and something clickable on staging by the end of week two. After that there's a live demo every Friday."
    },
    {
        question: "Can I pause or cancel?",
        topic: "Pricing",
        answer:
            "Any time, from your side, without a call. Pause between funding rounds and pick up where you left off — no renegotiation, no ramp-up fee."
    },
    {
        question: "Who owns the code and the designs?",
        topic: "Ownership",
        answer:
            "You do. Every file and every repository, from day one. No licence, no escrow, and nothing to buy out if you leave."
    },
    {
        question: "What if I need a one-off project instead?",
        topic: "Pricing",
        answer:
            "We do fixed-scope builds from $1,299 — same team, same process, defined deliverables. Subscription makes sense when the work keeps coming; fixed scope when it doesn't."
    },
    {
        question: "Who will I actually be working with?",
        topic: "Team",
        answer:
            "The same five people every week, in a shared Slack channel. There's no account manager sitting between you and the people building your product."
    },
    {
        question: "What if you don't do what I need?",
        topic: "Team",
        answer:
            "We'll say so. 2D game design is done in-house; for 3D or advanced motion work we bring in specialists we've worked with before. If it's outside what we do well, we'll point you somewhere better rather than learn on your budget."
    },
    {
        question: "How does a week actually run?",
        topic: "Process",
        answer:
            "Monday you set the agenda. We design and build Tuesday to Thursday, shipping to staging as work lands. Friday you see it live and shape the next sprint."
    },
    {
        question: "How much does an MVP cost?",
        topic: "Pricing",
        answer:
            "Two ways to pay. A subscription is $3,999 a month for a full team working on your product every week. A fixed-scope project, such as a website, starts from $1,299 and depends on the deliverables. Book a free 30-minute call and we'll tell you which one fits your scope."
    },
    {
        question: "How long does it take to build an MVP?",
        topic: "Process",
        answer:
            "You see working design in week one and something clickable on staging by the end of week two. After that there is a live demo every Friday. Launch date depends on scope, so we agree it with you on the first call and check it against the demo each week."
    },
    {
        question: "What is a design subscription?",
        topic: "Pricing",
        answer:
            "One fixed monthly price for a product team instead of a project quote. You send requests, we design and build them in weekly sprints, and you can pause or cancel any time. It suits products where the work keeps coming, like an MVP that turns into a live product."
    },
    {
        question: "Is a subscription better than hiring a designer or a freelancer?",
        topic: "Pricing",
        answer:
            "A hire is one salary and one skill set, and a freelancer is one person's availability. A subscription gives you a team of design, frontend, backend, QA and a technical PM for one monthly price, with no hiring or notice period. A single in-house designer is the better fit once you have steady work for them every day."
    },
    {
        question: "Do you build the product too, or only design it?",
        topic: "Team",
        answer:
            "Both. The same team designs and builds, so what you approve in Figma is what ships: websites, iOS and Android apps, SaaS products and custom admin systems, all delivered dev-ready and then built."
    },
    {
        question: "Do you build design systems for startups?",
        topic: "Process",
        answer:
            "Yes. A design system is part of product design here: components, tokens and usage rules, built in Figma and handed over dev-ready, so your team can add screens without redesigning the basics."
    },
    {
        question: "Is a design subscription the same as unlimited design?",
        topic: "Pricing",
        answer:
            "No. A YourMomStudio subscription is a product team, not a request queue: design, frontend, backend, QA and a technical PM work on your product every week on a sprint cadence. You set the agenda each Monday and see it live every Friday. It suits products where the work keeps coming."
    },
    {
        question: "How much does a design subscription cost?",
        topic: "Pricing",
        answer:
            "Our subscription is $3,999 a month for a full product team: design, frontend, backend, QA and a technical PM. It can be paused or cancelled any time. If you need defined deliverables instead, fixed-scope projects start from $1,299. Book a free 30-minute call and we will say which fits."
    },
    {
        question: "How is a design subscription different from a retainer?",
        topic: "Pricing",
        answer:
            "A subscription is one flat monthly price for a team, with no scoped quote per project. You can pause between funding rounds or cancel any time from your side, with no renegotiation or ramp-up fee. You own every file and repository from day one."
    },
    {
        question: "Can I hire a whole product team by the month?",
        topic: "Team",
        answer:
            "Yes. For $3,999 a month you get design, frontend, backend, QA and a technical PM working on your product every week, with a live demo every Friday. There is no hiring or notice period, and you can pause or cancel any time. You work with the same five people in a shared Slack channel."
    },
    {
        question: "Can I get website design on a subscription?",
        topic: "Pricing",
        answer:
            "Yes. Websites are part of the $3,999 monthly subscription, designed and built by the same team, on Webflow, Framer or custom code. If you only need one site with fixed deliverables, a fixed-scope website project starts from $1,299. You own the design and code either way."
    },
    {
        question: "How much should I spend on an MVP?",
        topic: "Pricing",
        answer:
            "Spend enough to get a working first version in front of real users, then learn from it. With us that is $3,999 for each month the team works on it, so your budget is months multiplied by $3,999. Projects with defined deliverables start from $1,299. We agree scope and a launch date on a free call."
    },
    {
        question: "What is MVP estimation?",
        topic: "Process",
        answer:
            "MVP estimation is working out the scope, time and cost of a first version before you build it. What moves the number is how many screens and flows you need, whether it is web, iOS or Android, integrations such as payments or sign-in, and any admin system. We settle these and a launch date with you on the first call."
    },
    {
        question: "What is the difference between design as a service and a product team subscription?",
        topic: "Team",
        answer:
            "Design as a service usually means ongoing design work for a monthly fee. Our subscription goes further: the same team that designs also builds, with frontend, backend, QA and a technical PM, so what you approve in Figma is what ships. You own everything we make."
    }
];

/** The FAQs on the given topics, in their usual order — for the inner pages. */
export const faqsByTopic = (...topics: FaqTopic[]) => FAQS.filter((f) => topics.includes(f.topic));
