import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import NextCaseStudy from "@/app/Components/CaseStudy/NextCaseStudy";
import { relatedCaseStudies } from "@/app/data/caseStudies";
import PageSchema from "@/app/Components/Seo/PageSchema";
import { bookingLinkProps } from "@/app/lib/booking";
import { SITE, absoluteUrl } from "@/app/data/site";
import { PS } from "./content";
import { WALL } from "./wall";
import LiveStage from "./LiveStage";
import PsMotion from "./PsMotion";
import ReelPlayer from "./ReelPlayer";
import Swatches from "./Swatches";
import s from "./ps.module.scss";

// Paramount Students: an interactive showcase ("One profile. Every university.").
//
// Concept: ripples. The Paramount Students mark sits at the centre of rings, and
// the app is built the same way: one profile at the middle, every university
// reached from it. The page is that, played back. Tap the hero and a ring leaves
// your finger. Scroll, and the page runs the real app inside a phone (seven flows,
// 23 screens, every one an export from the design file). The profile ring in the
// corner is the app's own "profile 80% complete" ring: it fills as you read and
// reaches 100% at the end.
//
// Signature: the live stage (LiveStage.tsx). Reading progress is the app's input.
// On phones and under reduced motion it becomes a tap-and-swipe stage.
//
// The palette and type are the app's own (Paramount yellow, ink, Inter), so the
// page is an island: the same in the site's light and dark themes. Labels use the
// site's Geist Mono. Server component; without script every block is visible.

const inter = localFont({
    variable: "--font-ps-inter",
    display: "swap",
    src: [{ path: "../../fonts/Inter-Variable.woff2", weight: "400 800", style: "normal" }]
});

const TITLE = PS.seoTitle;
const DESCRIPTION = PS.seoDescription;
const SHARE = { url: PS.og.src, width: PS.og.width, height: PS.og.height, alt: `${PS.client} app design by ${SITE.name}` };

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PS.path },
    openGraph: {
        type: "article",
        url: PS.path,
        siteName: SITE.name,
        locale: SITE.locale,
        title: `${TITLE} | ${SITE.name}`,
        description: DESCRIPTION,
        publishedTime: PS.published,
        images: [SHARE]
    },
    twitter: { card: "summary_large_image", title: `${TITLE} | ${SITE.name}`, description: DESCRIPTION, images: [SHARE.url] }
};

const CRUMBS = [
    { name: "Work", path: "/portfolio" },
    { name: PS.client, path: PS.path }
];

const IMG = "/assets/images/work/paramount-students";

/** "One *phrase* here": the starred phrase is set in the accent colour. */
const accent = (text: string) => text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const Play = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
);

const ChapterHead = ({ no, label, title, body }: { no: string; label: string; title: string; body?: string }) => (
    <header className={s.chapterHead}>
        <div>
            <p className={s.chapterNo} data-rise>
                <span>{no}</span>
                <i aria-hidden="true" />
                {label}
            </p>
            <h2 className={s.chapterTitle} data-rise>
                {accent(title)}
            </h2>
        </div>
        {body && (
            <p className={s.chapterBody} data-rise>
                {body}
            </p>
        )}
    </header>
);

/** A phone with a real screen export in it. The top of a tall export shows. */
const Phone = ({ src, alt, width, height, className = "", priority = false }: { src: string; alt: string; width: number; height: number; className?: string; priority?: boolean }) => (
    <div className={`${s.device} ${className}`}>
        <div className={s.screen}>
            <Image className={s.shot} data-on="" src={src} alt={alt} width={width} height={height} sizes="(max-width: 991px) 44vw, 22vw" priority={priority} />
        </div>
        <i className={s.island} aria-hidden="true" />
    </div>
);

const STAGE_TONE: Record<string, string> = { blue: "#D6E6F5", green: "#D1FADF", orange: "#FEF0C7", yellow: "#F8D65A", red: "#FEE4E2", ink: "#191C1C" };

export default function ParamountStudentsShowcase() {
    const { hero, stats, reel, flows, wall, process, structure, system, components, boards, walkthrough, closing } = PS;

    // Three rows of the wall, tiles dealt out in turn so neighbours differ.
    const rows = [0, 1, 2].map((r) => WALL.filter((_, i) => i % 3 === r));

    return (
        <main id="main" className={`${s.page} ${inter.variable}`} data-ps>
            <PageSchema
                path={PS.path}
                title={TITLE}
                description={DESCRIPTION}
                crumbs={CRUMBS}
                extra={[
                    {
                        "@type": "Article",
                        "@id": `${absoluteUrl(PS.path)}#article`,
                        headline: `${hero.title.join(" ")} ${hero.titleFor}`,
                        description: DESCRIPTION,
                        image: [absoluteUrl(PS.og.src), absoluteUrl(PS.hands.src)],
                        datePublished: PS.published,
                        dateModified: PS.published,
                        author: {
                            "@type": "Person",
                            name: hero.byline.name,
                            jobTitle: hero.byline.role,
                            url: absoluteUrl("/team"),
                            worksFor: { "@id": `${SITE.url}/#organization` }
                        },
                        publisher: { "@id": `${SITE.url}/#organization` },
                        about: { "@type": "Organization", name: PS.client },
                        mainEntityOfPage: { "@id": `${absoluteUrl(PS.path)}#webpage` },
                        inLanguage: "en"
                    },
                    {
                        "@type": "VideoObject",
                        "@id": `${absoluteUrl(PS.path)}#showreel`,
                        name: "Paramount Students app showreel",
                        description: "A one-minute film of the Paramount Students iOS and Android app: the problem, the six stages of the project and the screens.",
                        thumbnailUrl: absoluteUrl(reel.video.poster),
                        contentUrl: absoluteUrl(reel.video.src),
                        uploadDate: PS.published,
                        duration: "PT1M3S",
                        publisher: { "@id": `${SITE.url}/#organization` }
                    },
                    {
                        "@type": "VideoObject",
                        "@id": `${absoluteUrl(PS.path)}#walkthrough`,
                        name: "Paramount Students app walkthrough",
                        description: "Seven flows of the Paramount Students app as a walkthrough: sign up, sign in, browse programs, universities, chat, profile and virtual tour.",
                        thumbnailUrl: absoluteUrl(walkthrough.video.poster),
                        contentUrl: absoluteUrl(walkthrough.video.src),
                        uploadDate: PS.published,
                        duration: "PT49S",
                        publisher: { "@id": `${SITE.url}/#organization` }
                    }
                ]}
            />

            {/* ───────────── Cover ───────────── */}
            <section className={`${s.band} ${s.hero}`} data-ground="yellow" data-ripples>
                <div className={s.heroRings} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                </div>
                <div className={s.wrap}>
                    <div className={s.metaBar}>
                        <nav aria-label="Breadcrumb">
                            <ol className={s.crumbs}>
                                <li>
                                    <Link href="/#work">Work</Link>
                                </li>
                                <li aria-current="page">{PS.client}</li>
                            </ol>
                        </nav>
                        <p>{hero.meta[1]}</p>
                        <p>{hero.meta[2]}</p>
                    </div>

                    <div className={s.heroGrid}>
                        <div className={s.heroCopy}>
                            <h1 className={s.title}>
                                <span className={s.titleWords}>
                                    {hero.title.map((line, i) => (
                                        <span key={line} className={s.titleMask}>
                                            <span style={{ "--w": i } as React.CSSProperties}>{line}</span>
                                        </span>
                                    ))}
                                </span>{" "}
                                <span className={s.titleFor}>{hero.titleFor}</span>
                            </h1>
                            {/* No data-intro here: fading the LCP paragraph in made phone LCP report a second, later candidate (2.1 s became 3.6 s). */}
                            <p className={s.intro}>
                                {hero.intro}
                            </p>
                            <div className={s.heroActions} data-intro>
                                <a className={s.button} href="#showreel">
                                    <Play /> {hero.reel}
                                </a>
                                <p className={s.cue}>
                                    {hero.cue} <span aria-hidden="true">↓</span>
                                </p>
                            </div>
                            <p className={s.byline} data-intro>
                                Design and art direction by <Link href="/team">{hero.byline.name}</Link>, {hero.byline.role}.{" "}
                                <time dateTime={PS.published}>Published {hero.byline.date}</time>
                            </p>
                        </div>

                        <div className={s.heroStage}>
                            <span className={s.markTile} data-intro>
                                <Image src={hero.mark.src} alt={hero.mark.alt} width={96} height={96} priority unoptimized />
                            </span>
                            <div className={`${s.heroPhone} ${s.heroPhoneA}`} data-tilt="1">
                                <Phone {...hero.phones[0]} priority />
                            </div>
                            <div className={`${s.heroPhone} ${s.heroPhoneB}`} data-tilt="-1.3">
                                <Phone {...hero.phones[1]} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ───────────── By the numbers ───────────── */}
            <section className={s.band} data-ground="ink">
                <div className={s.wrap}>
                    <p className={s.eyebrow} data-rise>
                        {stats.label}
                    </p>
                    <h2 className={s.statTitle} data-rise>
                        {accent(stats.title)}
                    </h2>
                    <ul className={s.stats} data-rise-group>
                        {stats.items.map((st) => (
                            <li key={st.label} data-rise-item>
                                <b data-count={st.value}>{st.value}</b>
                                <span>{st.label}</span>
                            </li>
                        ))}
                    </ul>
                    <p className={s.statNote}>{stats.note}</p>
                </div>
            </section>

            {/* ───────────── 01 · Showreel ───────────── */}
            <section className={s.band} data-ground="cream">
                <div className={s.wrap}>
                    <ChapterHead no={reel.no} label={reel.label} title={reel.title} body={reel.body} />
                    <div data-rise>
                        <ReelPlayer id="showreel" {...reel.video} label="Paramount Students showreel" />
                    </div>
                </div>
            </section>

            {/* ───────────── 02 · Run the app ───────────── */}
            <section className={`${s.band} ${s.stageBand}`} data-ground="yellow100">
                <div className={s.wrap}>
                    <ChapterHead no={flows.no} label={flows.label} title={flows.title} body={flows.body} />
                </div>
                <LiveStage flows={flows.list} hint={flows.hint} />
            </section>

            {/* ───────────── 03 · Every state ───────────── */}
            <section className={`${s.band} ${s.wallBand}`} data-ground="ink">
                <div className={s.wrap}>
                    <ChapterHead no={wall.no} label={wall.label} title={wall.title} body={wall.body} />
                    <ul className={s.legend} data-rise>
                        {wall.legend.map((l) => (
                            <li key={l.kind} data-kind={l.kind}>
                                <i aria-hidden="true" />
                                <b>{l.label}</b>
                                <span>{l.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={s.wall}>
                    {rows.map((row, r) => (
                        <ul key={r} className={s.wallRow} data-row={r % 2 ? 1 : -1} aria-label={`Screens, row ${r + 1}`}>
                            {row.map((t) => (
                                <li key={t.file} className={s.tile} data-kind={t.kind}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={`${IMG}/${t.file}`} alt={`${t.code}: ${t.name}`} width={t.w} height={t.h} loading="lazy" decoding="async" />
                                    <span className={s.cap}>
                                        <b>{t.code}</b>
                                        {t.name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
                <p className={s.wallHint} aria-hidden="true">
                    {wall.hint}
                </p>
            </section>

            {/* ───────────── 04 · Process ───────────── */}
            <section className={s.band} data-ground="cream">
                <div className={s.wrap}>
                    <ChapterHead no={process.no} label={process.label} title={process.title} body={process.body} />
                    <ol className={s.stair} data-stair>
                        {process.stages.map((st, i) => (
                            <li key={st.no} className={s.stairStep} data-step style={{ "--i": i, "--tone": STAGE_TONE[st.tone] } as React.CSSProperties} data-dark={st.tone === "ink" ? "" : undefined}>
                                <span className={s.stairHead}>
                                    <small>{st.no}</small>
                                    <b>{st.name}</b>
                                    <span className={s.stairDots} aria-hidden="true">
                                        {Array.from({ length: i + 1 }).map((_, d) => (
                                            <i key={d} />
                                        ))}
                                    </span>
                                </span>
                                <ul>
                                    {st.items.map((it) => (
                                        <li key={it}>{it}</li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ───────────── 05 · Structure ───────────── */}
            <section className={s.band} data-ground="white">
                <div className={s.wrap}>
                    <ChapterHead no={structure.no} label={structure.label} title={structure.title} body={structure.body} />
                    <ul className={s.rooms} data-rise-group>
                        {structure.rooms.map((room, i) => (
                            <li key={room.name} data-rise-item>
                                <span className={s.roomNo}>{String(i + 1).padStart(2, "0")}</span>
                                <h3>{room.name}</h3>
                                <ul>
                                    {room.items.map((it) => (
                                        <li key={it}>{it}</li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ───────────── 06 · Design system ───────────── */}
            <section className={`${s.band} ${s.system}`} data-ground="cream" data-system>
                <div className={s.wrap}>
                    <ChapterHead no={system.no} label={system.label} title={system.title} body={system.body} />
                    <Swatches palette={system.palette} />
                    <div className={s.typeGrid}>
                        <div className={s.fontCard} data-rise>
                            <span className={s.pill}>{system.typeLabel}</span>
                            <p className={s.fontName} aria-hidden="true">
                                {system.family}
                            </p>
                            <p className={s.glyphs} aria-hidden="true">
                                Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0 1 2 3 4 5 6 7 8 9
                            </p>
                        </div>
                        <div className={s.scaleCard} data-rise>
                            <span className={s.pill}>{system.scaleLabel}</span>
                            <ul>
                                {system.scale.map((t) => (
                                    <li key={t.name}>
                                        <span className={s.scaleSample} style={{ fontSize: `${t.size}px`, fontWeight: t.weight }}>
                                            {t.sample}
                                        </span>
                                        <span className={s.scaleSpec}>
                                            <b>{t.name}</b>
                                            {t.spec}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ───────────── 07 · Components ───────────── */}
            <section className={s.band} data-ground="white">
                <div className={s.wrap}>
                    <ChapterHead no={components.no} label={components.label} title={components.title} body={components.body} />
                    <div className={s.boardStage} data-rise>
                        <div className={s.board} data-board>
                            <Image src={components.board.src} alt={components.board.alt} width={components.board.width} height={components.board.height} sizes="(max-width: 991px) 92vw, 1200px" />
                        </div>
                        <p className={s.boardCaption}>{components.caption}</p>
                    </div>
                </div>
            </section>

            {/* ───────────── 08 · The screens (full-size boards) ───────────── */}
            <section className={s.band} data-ground="cream">
                <div className={s.wrap}>
                    <ChapterHead no={boards.no} label={boards.label} title={boards.title} body={boards.body} />
                    <ol className={s.boards}>
                        {boards.items.map((b) => (
                            <li key={b.src} data-rise>
                                <figure className={s.boardFig}>
                                    <div className={s.boardFrame}>
                                        <Image src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(max-width: 991px) 92vw, 1500px" quality={90} />
                                    </div>
                                    <figcaption>
                                        <span>{b.no}</span>
                                        <b>{b.name}</b>
                                        {b.caption}
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ───────────── 09 · Walkthrough ───────────── */}
            <section className={s.band} data-ground="ink">
                <div className={s.wrap}>
                    <ChapterHead no={walkthrough.no} label={walkthrough.label} title={walkthrough.title} body={walkthrough.body} />
                    <div data-rise>
                        <ReelPlayer {...walkthrough.video} label="Paramount Students walkthrough" chapters={walkthrough.chapters} />
                    </div>
                </div>
            </section>

            {/* ───────────── Closing ───────────── */}
            <section className={`${s.band} ${s.closing}`} data-ground="yellow">
                <div className={s.heroRings} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                </div>
                <div className={s.wrap}>
                    <h2 className={s.closingTitle} data-rise>
                        {accent(closing.title)}
                    </h2>
                    <p className={s.closingText} data-rise>
                        {closing.text}
                    </p>
                    <div className={s.closingActions} data-rise>
                        <a className={s.button} {...bookingLinkProps("case-study-paramount-students")}>
                            Book a call <Arrow />
                        </a>
                        <ul className={s.chips} aria-label="Related services">
                            {closing.links.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ───────────── Next case study ───────────── */}
            <section className={`${s.band} ${s.next}`} data-ground="night">
                <div className={s.wrap}>
                    <NextCaseStudy related={relatedCaseStudies(PS.slug)} classes={{ link: s.nextLink, label: s.nextLabel, title: s.nextTitle, meta: s.nextMeta, tags: s.nextTags, tag: s.nextTag, thumb: s.nextThumb, icon: s.nextIcon }} />
                </div>
            </section>

            {/* The app's own profile ring, filled by reading. Last in <main> so it
                paints over every band. Decorative; the page has a scrollbar. */}
            <div className={s.profile} data-ring aria-hidden="true">
                <svg viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="23" />
                    <circle className={s.profileFill} cx="28" cy="28" r="23" pathLength="1" />
                </svg>
                <span>
                    <b data-ring-value>0</b>%
                </span>
                <small>Profile complete</small>
            </div>

            <PsMotion />
        </main>
    );
}
