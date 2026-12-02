"use client";

import { useEffect } from "react";
import s from "./ps.module.scss";

// Page motion for the Paramount Students showcase, attached to <main data-ps>
// by data attributes. The live stage has its own component (LiveStage).
//
//   · profile ring  [data-ring]: the app's own "profile 80% complete" ring, but
//                   it fills as you read; 100% at the end of the page
//   · ripples       [data-ripples]: tap or click the hero and a ring leaves the
//                   pointer, like the rings round the logo
//   · tilt          [data-tilt="n"]: hero phones lean toward the pointer
//   · wall          [data-row="±1"]: the three rows of screens slide with scroll
//   · reveals       [data-rise], [data-rise-group] > [data-rise-item]
//   · numbers       [data-count]
//   · steps         [data-stair]: the six process stages climb in
//   · board         [data-board]: the component board leans with the pointer
//
// GSAP loads on demand. Only transform and opacity animate. Under reduced
// motion the ring still tracks progress (it is a progress marker, like a
// scrollbar) and everything else is in its final state.

export default function PsMotion() {
    useEffect(() => {
        const main = document.querySelector<HTMLElement>("[data-ps]");
        if (!main) return;
        let cancelled = false;
        let cleanup: (() => void) | undefined;

        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);

            // Lower bands use content-visibility: auto, so the real page height
            // arrives as they render; re-measure when it does.
            let refreshTimer = 0;
            const resizeWatch = new ResizeObserver(() => {
                window.clearTimeout(refreshTimer);
                refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
            });
            resizeWatch.observe(main);

            // ── the profile ring ─────────────────────────────────────────────
            const ring = main.querySelector<HTMLElement>("[data-ring]");
            const readout = ring?.querySelector<HTMLElement>("[data-ring-value]");
            let shown = -1;
            const progress = ScrollTrigger.create({
                trigger: main,
                start: "top top",
                end: "bottom bottom",
                // The ring belongs to this page: it leaves when the footer arrives.
                onLeave: () => ring?.setAttribute("data-away", ""),
                onEnterBack: () => ring?.removeAttribute("data-away"),
                onUpdate: (self) => {
                    if (!ring) return;
                    ring.style.setProperty("--p", String(self.progress));
                    const pct = Math.round(self.progress * 100);
                    if (pct !== shown) {
                        shown = pct;
                        if (readout) readout.textContent = String(pct);
                        ring.toggleAttribute("data-done", pct >= 99);
                    }
                }
            });

            const mm = gsap.matchMedia(main);
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                main.setAttribute("data-motion", "");

                // ── hero intro ───────────────────────────────────────────────
                gsap.from(main.querySelectorAll("[data-intro]"), { y: 48, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.15 });

                // ── reveals ──────────────────────────────────────────────────
                gsap.utils.toArray<HTMLElement>("[data-rise]", main).forEach((el) =>
                    gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } })
                );
                gsap.utils.toArray<HTMLElement>("[data-rise-group]", main).forEach((group) =>
                    gsap.from(group.querySelectorAll("[data-rise-item]"), { y: 26, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: group, start: "top 86%", once: true } })
                );

                // ── numbers ──────────────────────────────────────────────────
                gsap.utils.toArray<HTMLElement>("[data-count]", main).forEach((el) => {
                    const to = Number(el.dataset.count);
                    const n = { v: 0 };
                    gsap.to(n, { v: to, duration: 1.6, ease: "power2.out", snap: { v: 1 }, onUpdate: () => { el.textContent = String(n.v); }, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
                });

                // ── process stairs climb ─────────────────────────────────────
                gsap.utils.toArray<HTMLElement>("[data-stair]", main).forEach((stair) => {
                    const steps = stair.querySelectorAll("[data-step]");
                    gsap.from(steps, { yPercent: 40, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: stair, start: "top 82%", once: true } });
                });

                // ── the wall slides with scroll, rows in opposite directions ─
                gsap.utils.toArray<HTMLElement>("[data-row]", main).forEach((row) => {
                    const dir = Number(row.dataset.row);
                    gsap.fromTo(row, { xPercent: dir > 0 ? -14 : 0 }, { xPercent: dir > 0 ? 0 : -14, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true } });
                });

                // ── hero: phones lean toward the pointer, and rings on tap ──
                const hero = main.querySelector<HTMLElement>("[data-ripples]");
                const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
                const offHero: (() => void)[] = [];
                if (hero) {
                    const tilts = gsap.utils.toArray<HTMLElement>("[data-tilt]", hero).map((el) => ({
                        k: Number(el.dataset.tilt),
                        x: gsap.quickTo(el, "rotateY", { duration: 0.9, ease: "power3.out" }),
                        y: gsap.quickTo(el, "rotateX", { duration: 0.9, ease: "power3.out" }),
                        tx: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" })
                    }));
                    const move = (e: PointerEvent) => {
                        const r = hero.getBoundingClientRect();
                        const nx = (e.clientX - r.left) / r.width - 0.5;
                        const ny = (e.clientY - r.top) / r.height - 0.5;
                        tilts.forEach((t) => {
                            t.x(nx * 14 * t.k);
                            t.y(-ny * 10 * t.k);
                            t.tx(nx * 26 * t.k);
                        });
                    };
                    if (fine) {
                        hero.addEventListener("pointermove", move);
                        offHero.push(() => hero.removeEventListener("pointermove", move));
                    }

                    let live = 0;
                    const tap = (e: PointerEvent) => {
                        if ((e.target as HTMLElement).closest("a, button") || live > 7) return;
                        const r = hero.getBoundingClientRect();
                        const ring = document.createElement("i");
                        ring.className = s.tapRing;
                        ring.style.left = `${e.clientX - r.left}px`;
                        ring.style.top = `${e.clientY - r.top}px`;
                        ring.setAttribute("aria-hidden", "true");
                        hero.appendChild(ring);
                        live += 1;
                        const a = ring.animate(
                            [
                                { transform: "translate(-50%, -50%) scale(0.05)", opacity: 0.9 },
                                { transform: "translate(-50%, -50%) scale(1)", opacity: 0 }
                            ],
                            { duration: 1500, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
                        );
                        a.onfinish = () => {
                            ring.remove();
                            live -= 1;
                        };
                    };
                    hero.addEventListener("pointerdown", tap);
                    offHero.push(() => hero.removeEventListener("pointerdown", tap));
                }

                // ── component board leans with the pointer ───────────────────
                const board = main.querySelector<HTMLElement>("[data-board]");
                if (board && fine) {
                    const rx = gsap.quickTo(board, "rotateX", { duration: 0.8, ease: "power3.out" });
                    const ry = gsap.quickTo(board, "rotateY", { duration: 0.8, ease: "power3.out" });
                    const lean = (e: PointerEvent) => {
                        const r = board.getBoundingClientRect();
                        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
                        rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
                    };
                    const flat = () => {
                        rx(0);
                        ry(0);
                    };
                    board.addEventListener("pointermove", lean);
                    board.addEventListener("pointerleave", flat);
                    offHero.push(() => {
                        board.removeEventListener("pointermove", lean);
                        board.removeEventListener("pointerleave", flat);
                    });
                }

                return () => {
                    offHero.forEach((off) => off());
                    main.removeAttribute("data-motion");
                };
            });

            cleanup = () => {
                resizeWatch.disconnect();
                window.clearTimeout(refreshTimer);
                mm.revert();
                progress.kill();
            };
        });

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }, []);

    return null;
}
