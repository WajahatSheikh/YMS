import PageHero from "@/app/Components/PageHero/PageHero";
import { ChecklistBlock, LinkGrid, WeekBlock } from "@/app/Components/PageBlocks/PageBlocks";
import FAQSection from "@/app/Components/FAQ/FAQSection";
import PageSchema from "@/app/Components/Seo/PageSchema";
import { FAQS as ALL_FAQS } from "@/app/data/faq";
import { proofLinks } from "@/app/data/caseStudies";
import { INCLUDES, FIXED_SCOPE_FROM } from "@/app/data/subscription";
import { PRICE_LABEL } from "@/app/data/site";
import { pageMetadata } from "@/app/lib/seo";
import Calculator from "./Calculator";

// /tools/mvp-cost-calculator: "how much does an MVP cost?" answered with our
// real prices and nothing else. The searches for this question are dominated by
// long cost guides; a working calculator is the page type nobody else offers,
// and it uses only numbers YourMomStudio actually charges (see FAQ and Pricing):
// the monthly subscription, and fixed-scope projects from the "from" price.

const PATH = "/tools/mvp-cost-calculator";
const MONTHLY = Number(PRICE_LABEL.replace(/[^0-9]/g, ""));
const FIXED = `$${FIXED_SCOPE_FROM.toLocaleString("en-US")}`;
const TITLE = "MVP cost calculator: what does an MVP cost?";
const DESCRIPTION = `MVP cost and pricing with real numbers: ${PRICE_LABEL}/month for a full product team, or fixed-scope projects from ${FIXED}. Estimate your MVP budget.`;
const CRUMBS = [{ name: "MVP cost calculator", path: PATH }];

const WANTED = [
    "How much does an MVP cost?",
    "How much should I spend on an MVP?",
    "What is MVP estimation?",
    "How long does it take to build an MVP?",
    "How much does a design subscription cost?",
    "What if I need a one-off project instead?",
    "Can I pause or cancel?"
];
const FAQS = WANTED.map((q) => ALL_FAQS.find((f) => f.question === q)).filter((f): f is (typeof ALL_FAQS)[number] => !!f);

export const metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function MvpCostCalculatorPage() {
    return (
        <main id="main">
            <PageSchema
                path={PATH}
                title={TITLE}
                description={DESCRIPTION}
                crumbs={CRUMBS}
                faqs={FAQS}
                offer={{ name: "Product team subscription", description: "A full product team (design, frontend, backend, QA and a technical PM) on a monthly subscription. Pause or cancel anytime.", price: MONTHLY, perMonth: true }}
            />
            <PageHero
                eyebrow="MVP cost calculator"
                title="How much does an MVP cost?"
                lead={`There are two ways to pay for an MVP with us. A subscription is ${PRICE_LABEL} a month for a full product team working on your product every week. A fixed-scope project, such as a website, starts from ${FIXED} and depends on the deliverables. Use the calculator to see both, with no invented ranges.`}
                crumbs={CRUMBS}
                placement="mvp-cost-calculator"
                secondary={{ label: "See pricing", href: "/pricing" }}
            />
            <Calculator monthly={MONTHLY} fixedFrom={FIXED_SCOPE_FROM} />
            <ChecklistBlock
                eyebrow="What you get"
                title={`What is included in ${PRICE_LABEL} a month`}
                intro="The whole team you would otherwise hire one role at a time, so an MVP does not wait on recruiting."
                items={INCLUDES}
            />
            <ChecklistBlock
                eyebrow="What changes the cost"
                title="What changes the cost of an MVP"
                intro="The monthly price stays the same. These decide how many months the team is needed, and whether a fixed scope fits better."
                items={[
                    "How many screens and flows the first version needs",
                    "Whether it is web, iOS, Android or all three",
                    "Third-party integrations such as payments or sign-in",
                    "An admin system for your own team, if the product needs one",
                    "How much is already designed, and how much is still an idea"
                ]}
            />
            <WeekBlock
                eyebrow="What you see first"
                title="Working design in week one. Something clickable by week two."
                intro="After that there is a live demo every Friday, so you can check the build against your budget as it grows."
            />
            <LinkGrid eyebrow="Recent work" title="Products we have designed" links={proofLinks()} />
            <FAQSection faqs={FAQS} title="Questions about MVP cost" />
            <LinkGrid
                eyebrow="Keep exploring"
                title="Where to go next"
                links={[
                    { title: "Pricing", text: "Both plans side by side, with everything included.", href: "/pricing" },
                    { title: "Design subscription", text: "How the subscription works compared with hiring or freelancers.", href: "/design-subscription" },
                    { title: "Mobile app design", text: "iOS and Android apps designed and built by one team.", href: "/services/mobile-app" },
                    { title: "SaaS product design", text: "Dashboards, onboarding and the front end of a SaaS product.", href: "/services/saas-products" },
                    { title: "Process", text: "The first eight weeks, and how every sprint runs.", href: "/process" }
                ]}
            />
        </main>
    );
}
