import Image from "next/image";
import Link from "next/link";
import PageHero from "@/app/Components/PageHero/PageHero";
import PageSchema from "@/app/Components/Seo/PageSchema";
import { CASE_STUDIES } from "@/app/data/caseStudies";
import { absoluteUrl } from "@/app/data/site";
import { pageMetadata } from "@/app/lib/seo";
import style from "./hub.module.scss";

// /portfolio: the crawlable index of the real case studies. Each card links to
// its study; the list comes from CASE_STUDIES (app/data/caseStudies.ts), so a
// study added there shows up here without another edit.

const PATH = "/portfolio";
const TITLE = "Case studies: apps, websites and stores";
const DESCRIPTION =
    "Six case studies from YourMomStudio: a university app, Shopify and e-commerce stores, an education website and a design system, with the process behind each.";
const CRUMBS = [{ name: "Case studies", path: PATH }];

export const metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function PortfolioPage() {
    return (
        <main id="main">
            <PageSchema
                path={PATH}
                title={TITLE}
                description={DESCRIPTION}
                crumbs={CRUMBS}
                extra={[
                    {
                        "@type": "ItemList",
                        "@id": `${absoluteUrl(PATH)}#studies`,
                        itemListElement: CASE_STUDIES.map((study, index) => ({
                            "@type": "ListItem",
                            position: index + 1,
                            url: absoluteUrl(study.path),
                            name: `${study.client}: ${study.category}`
                        }))
                    }
                ]}
            />
            <PageHero
                eyebrow="Case studies"
                title="Case studies: apps, websites and stores we built"
                lead="Real projects for real clients, from first sketch to launch. Open one to see the problem, the design decisions and the result."
                crumbs={CRUMBS}
                placement="portfolio-page"
                secondary={{ label: "See services", href: "/services" }}
            />
            <section className={style.grid}>
                <ul className={style.list}>
                    {CASE_STUDIES.map((study, index) => (
                        <li key={study.slug} className={style.item}>
                            <Link href={study.path} className={style.card}>
                                <Image
                                    src={study.image}
                                    alt={study.imageAlt}
                                    width={1600}
                                    height={1100}
                                    sizes="(max-width: 767px) 92vw, 46vw"
                                    priority={index < 2}
                                />
                                <span className={style.meta}>
                                    <span className={style.client}>{study.client}</span>
                                    <span className={style.cat}>
                                        {study.category} · {study.year}
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}
