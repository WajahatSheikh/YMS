import PageHero from "@/app/Components/PageHero/PageHero";
import { LinkGrid, PlanCards } from "@/app/Components/PageBlocks/PageBlocks";
import { proofLinks } from "@/app/data/caseStudies";
import Package from "@/app/Components/Package/Package";
import FAQSection from "@/app/Components/FAQ/FAQSection";
import PageSchema from "@/app/Components/Seo/PageSchema";
import { faqsByTopic } from "@/app/data/faq";
import { FIXED_SCOPE_FROM } from "@/app/data/subscription";
import { PRICE_LABEL } from "@/app/data/site";
import { pageMetadata } from "@/app/lib/seo";

// /pricing — the receipt from the home page, the two ways to work with us side
// by side, and the pricing and ownership questions.

const PATH = "/pricing";
const FIXED_LABEL = `$${FIXED_SCOPE_FROM.toLocaleString("en-US")}`;
const TITLE = `Pricing: design & dev team from ${PRICE_LABEL}/month`;
const DESCRIPTION = `A full product team for ${PRICE_LABEL}/month: design, frontend, backend, QA and a technical PM. Pause or cancel anytime. Fixed-scope projects from ${FIXED_LABEL}.`;
const CRUMBS = [{ name: "Pricing", path: PATH }];
const FAQS = faqsByTopic("Pricing", "Ownership");
const PRICE = Number(PRICE_LABEL.replace(/[^0-9]/g, ""));

export const metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function PricingPage() {
    return (
        <main id="main">
            <PageSchema
                path={PATH}
                title={TITLE}
                description={DESCRIPTION}
                crumbs={CRUMBS}
                faqs={FAQS}
                offer={{ name: "Product team subscription", description: "A full product team (design, frontend, backend, QA and a technical PM) on a monthly subscription. Pause or cancel anytime.", price: PRICE, perMonth: true }}
            />
            <PageHero
                eyebrow="Pricing"
                title="One flat monthly price for your whole product team"
                lead={`Design, frontend, backend, QA and a technical PM, working on your product every week for ${PRICE_LABEL} a month. No contracts: pause or cancel anytime. Prefer defined deliverables? Fixed-scope projects start at ${FIXED_LABEL}.`}
                crumbs={CRUMBS}
                placement="pricing-page"
                secondary={{ label: "How the subscription works", href: "/design-subscription" }}
            />
            <Package />
            <PlanCards
                eyebrow="Two ways to work with us"
                title="Subscription or fixed scope"
                intro="Subscription makes sense when the work keeps coming; fixed scope when it doesn’t. Same team and the same process either way."
                plans={[
                    {
                        name: "Product subscription",
                        price: PRICE_LABEL,
                        unit: "/ month",
                        text: "A full product team on a sprint cadence. Not hours in a bucket: an actual team, every week.",
                        points: [
                            "Design, frontend, backend, QA and a technical PM",
                            "A live demo every Friday",
                            "Pause or cancel anytime, without a call",
                            "You own all code and design"
                        ],
                        featured: true
                    },
                    {
                        name: "Fixed-scope project",
                        price: `From ${FIXED_LABEL}`,
                        text: "For a one-off build with defined deliverables.",
                        points: ["Same team, same process", "Defined deliverables", "You own all code and design"]
                    }
                ]}
            />
            <LinkGrid
                eyebrow="Before you decide"
                title="See what we design and build"
                links={[
                    {
                        title: "All services",
                        label: "8 services",
                        text: "Product design, websites, mobile apps, SaaS, web systems, 2D game design, brand identity and video editing, each on its own page.",
                        href: "/services"
                    },
                    {
                        title: "MVP cost calculator",
                        text: "Estimate an MVP with our real prices: months of the team, or a fixed scope from the price above.",
                        href: "/tools/mvp-cost-calculator"
                    }
                ]}
            />
            <LinkGrid eyebrow="Recent work" title="What a subscription has produced" links={proofLinks()} />
            <FAQSection faqs={FAQS} title="Pricing questions, answered straight." />
        </main>
    );
}
