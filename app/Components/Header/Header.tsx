"use client";
import style from "./index.module.scss";
import Link from "next/link";
import Image from "next/image";
import { ctaGlow } from "@/app/lib/ctaGlow";
import { bookingLinkProps } from "@/app/lib/booking";
import HeaderList from "./HeaderList/HeaderList";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "@/app/contexts/LenisContext";
import { usePageTransition } from "@/app/contexts/PageTransitionContext";
import { NAVBAR_HEIGHT, scrollToSection as scrollTo } from "@/app/lib/scrollToSection";

// Order and labels come from the Figma nav (node 107:1388).
//
// On the home page every entry scrolls to the section with its id, so each id
// must exist there. On inner pages the entries are links: to the section's own
// page where there is one (`href`), otherwise back to the home section.
const NAV_ITEMS = [
    { text: "Services", id: "services", href: "/services" },
    { text: "Work", id: "work", href: "/#work" },
    { text: "Testimonials", id: "testimonials", href: "/#testimonials" },
    { text: "Process", id: "process", href: "/process" },
    { text: "Pricing", id: "pricing", href: "/pricing" },
    { text: "Team", id: "team", href: "/team" },
    { text: "FAQ", id: "faq", href: "/faq" }
] as const;

const isCurrentPage = (pathname: string | null, href: string) =>
    !href.includes("#") && !!pathname && (pathname === href || pathname.startsWith(`${href}/`));

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const CallIcon = () => (
    <svg className={style.callIcon} viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
            d="M17.01 12.38C15.78 12.38 14.59 12.18 13.48 11.82C13.13 11.7 12.74 11.79 12.47 12.06L10.9 14.03C8.07 12.68 5.42 10.13 4.01 7.2L5.96 5.54C6.23 5.26 6.31 4.87 6.2 4.52C5.83 3.41 5.64 2.22 5.64 0.99C5.64 0.45 5.19 0 4.65 0H1.19C0.65 0 0 0.24 0 0.99C0 10.28 7.73 18 17.01 18C17.72 18 18 17.37 18 16.82V13.37C18 12.83 17.55 12.38 17.01 12.38Z"
            fill="currentColor"
        />
    </svg>
);

export const BookACall = ({ className, placement }: { className?: string; placement: string }) => (
    <a className={`${style.cta} ${className ?? ""}`} {...bookingLinkProps(placement)} {...ctaGlow}>
        <CallIcon />
        <span>Book a call</span>
    </a>
);

// Logo — Figma component 391:1627. Default is the orange mark; on hover or
// focus the box widens and the full white mark + wordmark fades in (inverted
// to black on the light theme via --logo-filter). On the home page it scrolls
// back to the top instead of reloading the page.
const Logo = ({ onHome }: { onHome?: () => void }) => (
    <Link
        href="/"
        className={style.logo}
        aria-label="YourMomStudio home"
        onClick={(event) => {
            if (!onHome) return;
            event.preventDefault();
            onHome();
        }}
    >
        <Image
            className={style.logoMark}
            src="/assets/images/logo/yms-mark.svg"
            alt=""
            width={64}
            height={52}
            priority
            unoptimized
        />
        <Image
            className={style.logoFull}
            src="/assets/images/logo/yms-logo-full.svg"
            alt=""
            width={247}
            height={52}
            unoptimized
        />
    </Link>
);

// True once the page has scrolled past `offset` px. The header then gets a
// canvas-tinted, blurred background so it never sits on top of content.
const useScrolledPast = (offset: number) => {
    const [past, setPast] = useState(false);
    useEffect(() => {
        const onScroll = () => setPast(window.scrollY > offset);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, [offset]);
    return past;
};

// True while the reader scrolls down (past the header's own height), false as
// soon as they scroll up: the header steps aside and comes back.
const useHiddenOnScrollDown = () => {
    const [hidden, setHidden] = useState(false);
    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            if (y < NAVBAR_HEIGHT) setHidden(false);
            else if (y > last + 10) setHidden(true);
            else if (y < last - 5) setHidden(false);
            last = y;
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return hidden;
};

// Case studies with their own art direction (their grounds change down the
// page). Their header floats: no band, light pills that read on any ground,
// and it steps aside on scroll down.
const FLOATING_CASE_STUDIES = ["/portfolio/tuit-luxury-candle", "/portfolio/naturally-white", "/portfolio/mdrn-blk", "/portfolio/global-minds-education", "/portfolio/squat-smart", "/portfolio/paramount-students"];

// ── Portfolio header — back arrow + Book a Call ───────────────────────────────
// Dark island, like the placeholder case-study pages under it — or, with
// `floating`, pills over an art-directed case study.
const PortfolioHeader = ({ floating = false }: { floating?: boolean }) => {
    const { navigateTo } = usePageTransition();
    const scrolled = useScrolledPast(24);
    const hidden = useHiddenOnScrollDown();

    if (floating) {
        return (
            <header className={`${style.header} ${hidden ? style.navHidden : ""}`} data-theme="light">
                <div className={style.inner}>
                    <button className={style.backButton} onClick={() => navigateTo("/#work", "Work")} aria-label="Back to all work">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                            <path d="M15 9H3M3 9L8 4M3 9L8 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>Work</span>
                    </button>
                    <div className={style.right}>
                        <BookACall placement="header-case-study" />
                    </div>
                </div>
            </header>
        );
    }

    return (
        <header className={`${style.header} ${style.solid} ${scrolled ? style.scrolled : ""}`} data-theme="dark">
            <div className={style.inner}>
                <button className={style.backButton} onClick={() => navigateTo("/", "Home")} aria-label="Back to home">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path
                            d="M15 9H3M3 9L8 4M3 9L8 14"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>Back</span>
                </button>
                <div className={style.right}>
                    <ThemeToggle />
                    <BookACall placement="header-case-study" />
                </div>
            </div>
        </header>
    );
};

// ── Main header ───────────────────────────────────────────────────────────────
const Header = () => {
    const pathname = usePathname();
    const isPortfolio = pathname?.startsWith("/portfolio");
    const isHome = pathname === "/";

    const [menuOpen, setMenuOpen] = useState(false);

    // A page link in the mobile sheet navigates; close the sheet when it does.
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);
    const [activeSection, setActiveSection] = useState<string>(NAV_ITEMS[0].id);
    const [navHidden, setNavHidden] = useState(false);
    const lastScrollY = useRef(0);
    const menuOpenRef = useRef(false);
    const lenis = useLenis();
    const scrolled = useScrolledPast(24);

    useEffect(() => {
        menuOpenRef.current = menuOpen;
    }, [menuOpen]);

    // Lock body scroll while the mobile sheet is open.
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    useEffect(() => {
        if (isPortfolio) return;

        const handleScroll = () => {
            const scrollY = window.scrollY;

            if (!menuOpenRef.current) {
                if (scrollY < NAVBAR_HEIGHT) {
                    setNavHidden(false);
                } else if (scrollY > lastScrollY.current + 10) {
                    setNavHidden(true);
                } else if (scrollY < lastScrollY.current - 5) {
                    setNavHidden(false);
                }
            }
            lastScrollY.current = scrollY;

            let current = SECTION_IDS[0];
            for (const id of SECTION_IDS) {
                const el = document.getElementById(id);
                if (!el) continue;
                if (el.getBoundingClientRect().top <= NAVBAR_HEIGHT + 20) {
                    current = id;
                }
            }
            setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isPortfolio]);

    if (isPortfolio) return <PortfolioHeader floating={FLOATING_CASE_STUDIES.includes(pathname ?? "")} />;

    const scrollToSection = (id: string) => {
        setMenuOpen(false);
        scrollTo(id, lenis);
    };

    const navItems = NAV_ITEMS.map((item) =>
        isHome ? (
            <HeaderList
                key={item.id}
                text={item.text}
                link={`#${item.id}`}
                isActive={activeSection === item.id}
                onClick={() => scrollToSection(item.id)}
            />
        ) : (
            <HeaderList key={item.id} text={item.text} link={item.href} isActive={isCurrentPage(pathname, item.href)} />
        )
    );

    return (
        <header className={`${style.header} ${navHidden ? style.navHidden : ""} ${scrolled ? style.scrolled : ""}`}>
            <div className={style.inner}>
                <Logo
                    onHome={
                        isHome
                            ? () => {
                                  setMenuOpen(false);
                                  if (lenis) lenis.scrollTo(0);
                                  else window.scrollTo({ top: 0, behavior: "smooth" });
                              }
                            : undefined
                    }
                />

                {/* Segmented nav pill — Figma "Status Toggle" */}
                <nav className={style.pill} aria-label="Primary">
                    <ul>{navItems}</ul>
                </nav>

                <div className={style.right}>
                    <ThemeToggle />
                    <BookACall className={style.ctaDesktop} placement="header" />
                    <button
                        className={style.hamburger}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                    >
                        <span className={`${style.bar} ${menuOpen ? style.barTop : ""}`} />
                        <span className={`${style.bar} ${menuOpen ? style.barMid : ""}`} />
                        <span className={`${style.bar} ${menuOpen ? style.barBot : ""}`} />
                    </button>
                </div>
            </div>

            {/* Mobile sheet */}
            <div className={`${style.mobileMenu} ${menuOpen ? style.open : ""}`}>
                <ul>{navItems}</ul>
                <BookACall className={style.ctaMobile} placement="header-mobile" />
            </div>
        </header>
    );
};

export default Header;
