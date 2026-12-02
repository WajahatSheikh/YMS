"use client";

import { useState } from "react";
import { bookingLinkProps } from "@/app/lib/booking";
import style from "./calc.module.scss";

// The MVP cost calculator: only YourMomStudio's real prices, nothing estimated.
//   · Subscription: months of the full team x the monthly price.
//   · Fixed scope: "from" price; the final figure depends on the deliverables,
//     so it is agreed on the free call, not guessed here.
// A "month" is shown as about 4 weekly sprints (a month is 4.33 weeks), because
// the work runs in weekly sprints with a live demo every Friday.

const WEEKS_PER_MONTH = 4.33;

export default function Calculator({ monthly, fixedFrom }: { monthly: number; fixedFrom: number }) {
    const [mode, setMode] = useState<"subscription" | "fixed">("subscription");
    const [months, setMonths] = useState(3);
    const money = (n: number) => `$${n.toLocaleString("en-US")}`;
    const sprints = Math.round(months * WEEKS_PER_MONTH);

    return (
        <section className={style.block} aria-labelledby="calc-title">
            <div className={style.card}>
                <h2 id="calc-title" className={style.title}>
                    Plan your MVP budget
                </h2>

                <div className={style.modes} role="group" aria-label="How do you want to pay?">
                    <button type="button" aria-pressed={mode === "subscription"} onClick={() => setMode("subscription")}>
                        Monthly subscription
                    </button>
                    <button type="button" aria-pressed={mode === "fixed"} onClick={() => setMode("fixed")}>
                        Fixed scope
                    </button>
                </div>

                {mode === "subscription" ? (
                    <div className={style.panel}>
                        <label className={style.label} htmlFor="months">
                            How many months do you want the team?
                        </label>
                        <input
                            id="months"
                            className={style.range}
                            type="range"
                            min={1}
                            max={6}
                            step={1}
                            value={months}
                            onChange={(e) => setMonths(Number(e.target.value))}
                            aria-valuetext={`${months} ${months === 1 ? "month" : "months"}`}
                        />
                        <div className={style.ticks} aria-hidden="true">
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                                <span key={n} data-on={n === months ? "" : undefined}>
                                    {n}
                                </span>
                            ))}
                        </div>

                        <p className={style.result} aria-live="polite">
                            <span className={style.figure}>{money(months * monthly)}</span>
                            <span className={style.unit}>
                                for {months} {months === 1 ? "month" : "months"} · {money(monthly)} a month
                            </span>
                        </p>
                        <ul className={style.facts}>
                            <li>About {sprints} weekly sprints, each ending in a live demo on Friday.</li>
                            <li>Working design in week one, and something clickable on staging by the end of week two.</li>
                            <li>The same price whether it is web, iOS, Android or all three. Scope sets how long it takes, not the monthly price.</li>
                            <li>Pause or cancel any time, without a call. You own every file and repository.</li>
                        </ul>
                    </div>
                ) : (
                    <div className={style.panel}>
                        <p className={style.result}>
                            <span className={style.figure}>From {money(fixedFrom)}</span>
                            <span className={style.unit}>fixed scope, depends on the deliverables</span>
                        </p>
                        <ul className={style.facts}>
                            <li>For a defined build, such as a website, with agreed deliverables.</li>
                            <li>Same team and same process as the subscription.</li>
                            <li>The final figure is agreed on a free 30-minute call, once we have seen the scope.</li>
                            <li>You own all code and design.</li>
                        </ul>
                    </div>
                )}

                <a className={style.cta} {...bookingLinkProps("mvp-calculator")}>
                    Book a free 30-minute call
                </a>
                <p className={style.note}>These are our real prices. A launch date is agreed with you on the first call, not promised here.</p>
            </div>
        </section>
    );
}
