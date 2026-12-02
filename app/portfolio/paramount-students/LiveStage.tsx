"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import s from "./ps.module.scss";

// The "run the app" stage: one phone, seven flows, every screen a real export.
//
// Two ways to drive it, same markup:
//   · scroll (desktop, motion allowed): the section is tall and the stage is
//     sticky; reading progress picks the screen and scrolls tall screens inside
//     the phone, so the page itself runs the app.
//   · tap (phones, reduced motion, no script): pick a flow, then a step, or
//     swipe the phone. Tall screens drift on their own (CSS) unless motion is
//     reduced.
// Only transform and opacity move. React state changes only when the screen
// changes; the in-phone scroll is written straight to the image's style.

export interface StageStep {
    src: string;
    width: number;
    height: number;
    alt: string;
    label: string;
}
export interface StageFlow {
    id: string;
    name: string;
    line: string;
    steps: readonly StageStep[];
}

const VIEW = 1385; // px height of one full phone screen at 640 wide

const smooth = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
};

export default function LiveStage({ flows, hint }: { flows: readonly StageFlow[]; hint: string }) {
    const root = useRef<HTMLElement>(null);
    const imgs = useRef<(HTMLImageElement | null)[]>([]);
    const current = useRef(0);
    const [i, setI] = useState(0);
    const [mode, setMode] = useState<"tap" | "scroll">("tap");

    // Flat list of every screen, with where each flow starts.
    const { all, starts } = useMemo(() => {
        const all: { flow: number; step: number; item: StageStep }[] = [];
        const starts: number[] = [];
        flows.forEach((f, fi) => {
            starts.push(all.length);
            f.steps.forEach((item, si) => all.push({ flow: fi, step: si, item }));
        });
        return { all, starts };
    }, [flows]);
    const total = all.length;
    const here = all[i];
    const flow = flows[here.flow];

    const go = useCallback((n: number) => {
        const next = Math.max(0, Math.min(total - 1, n));
        current.current = next;
        setI(next);
    }, [total]);

    // Choose the mode from the viewport and the motion preference.
    useEffect(() => {
        const q = window.matchMedia("(min-width: 992px) and (prefers-reduced-motion: no-preference)");
        const sync = () => setMode(q.matches ? "scroll" : "tap");
        sync();
        q.addEventListener("change", sync);
        return () => q.removeEventListener("change", sync);
    }, []);

    // Scroll mode: reading progress drives the screen and the in-phone scroll.
    useEffect(() => {
        const el = root.current;
        if (mode !== "scroll" || !el) return;
        let cancelled = false;
        let kill: (() => void) | undefined;

        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);
            const trigger = ScrollTrigger.create({
                trigger: el,
                start: "top top",
                end: "bottom bottom",
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    const t = Math.min(total - 0.001, self.progress * total);
                    const n = Math.floor(t);
                    const local = t - n;
                    if (n !== current.current) {
                        current.current = n;
                        setI(n);
                    }
                    const img = imgs.current[n];
                    const item = all[n].item;
                    if (img && item.height > VIEW) {
                        const shift = ((item.height - VIEW) / item.height) * 100;
                        img.style.transform = `translate3d(0, ${-shift * smooth(0.12, 0.88, local)}%, 0)`;
                    }
                }
            });
            kill = () => trigger.kill();
        });

        return () => {
            cancelled = true;
            kill?.();
            imgs.current.forEach((img) => img && (img.style.transform = ""));
        };
    }, [mode, total, all]);

    // Pick a flow or a step. In scroll mode this scrolls the page there.
    const jump = (n: number) => {
        const el = root.current;
        if (mode === "scroll" && el) {
            const top = el.getBoundingClientRect().top + window.scrollY;
            const room = el.offsetHeight - window.innerHeight;
            window.scrollTo({ top: top + ((n + 0.5) / total) * room, behavior: "smooth" });
        } else {
            go(n);
        }
    };

    // Swipe the phone (tap mode).
    const drag = useRef<number | null>(null);
    const onDown = (e: React.PointerEvent) => {
        if (mode === "tap") drag.current = e.clientX;
    };
    const onUp = (e: React.PointerEvent) => {
        if (drag.current === null) return;
        const dx = e.clientX - drag.current;
        drag.current = null;
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
    };

    return (
        <section ref={root} className={s.stage} data-stage data-mode={mode} style={{ "--steps": total } as React.CSSProperties}>
            <div className={s.stagePin}>
                <p className={s.stageGhost} key={flow.id} data-text={flow.name} style={{ "--chars": flow.name.length } as React.CSSProperties} aria-hidden="true" />

                <div className={s.stageGrid}>
                    <div className={s.stageTabs} role="group" aria-label="Flows">
                        {flows.map((f, fi) => (
                            <button
                                key={f.id}
                                type="button"
                                className={s.stageTab}
                                aria-pressed={fi === here.flow}
                                onClick={() => jump(starts[fi])}
                            >
                                <span>{String(fi + 1).padStart(2, "0")}</span>
                                {f.name}
                            </button>
                        ))}
                    </div>

                    <div className={s.stageDevice} onPointerDown={onDown} onPointerUp={onUp}>
                        <span className={s.ring} aria-hidden="true" />
                        <span className={s.ring} aria-hidden="true" />
                        <span className={`${s.pulse}`} key={i} aria-hidden="true" />
                        <div className={s.device}>
                            <div className={s.screen}>
                                {all.map(({ item }, n) => {
                                    const tall = item.height > VIEW;
                                    return (
                                        <img
                                            key={item.src}
                                            ref={(node) => {
                                                imgs.current[n] = node;
                                            }}
                                            className={s.shot}
                                            data-on={n === i ? "" : undefined}
                                            data-tall={tall ? "" : undefined}
                                            style={tall ? ({ "--shift": `${-((item.height - VIEW) / item.height) * 100}%` } as React.CSSProperties) : undefined}
                                            src={item.src}
                                            alt={item.alt}
                                            aria-hidden={n === i ? undefined : true}
                                            width={item.width}
                                            height={item.height}
                                            loading={n < 2 ? "eager" : "lazy"}
                                            decoding="async"
                                            draggable={false}
                                        />
                                    );
                                })}
                            </div>
                            <i className={s.island} aria-hidden="true" />
                        </div>
                    </div>

                    <div className={s.stageInfo}>
                        <p className={s.stageNo} key={`n-${flow.id}`}>
                            {String(here.flow + 1).padStart(2, "0")} / {String(flows.length).padStart(2, "0")}
                        </p>
                        <h3 className={s.stageName} key={`h-${flow.id}`}>
                            {flow.name}
                        </h3>
                        <p className={s.stageLine} key={`l-${flow.id}`}>
                            {flow.line}
                        </p>
                        <ol className={s.stageSteps}>
                            {flow.steps.map((step, si) => (
                                <li key={step.src}>
                                    <button type="button" aria-current={si === here.step ? "step" : undefined} onClick={() => jump(starts[here.flow] + si)}>
                                        <span>{si + 1}</span>
                                        {step.label}
                                    </button>
                                </li>
                            ))}
                        </ol>
                        <div className={s.stageNav}>
                            <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous screen">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button type="button" onClick={() => go(i + 1)} disabled={i === total - 1} aria-label="Next screen">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div className={s.stageBar} aria-hidden="true">
                    {all.map((_, n) => (
                        <i key={n} data-done={n < i ? "" : undefined} data-on={n === i ? "" : undefined} />
                    ))}
                </div>
                <p className={s.stageHint} aria-hidden="true">
                    {hint}
                </p>
                <p className={s.srOnly} aria-live="polite">
                    {flow.name}, step {here.step + 1} of {flow.steps.length}: {here.item.label}
                </p>
            </div>
        </section>
    );
}
