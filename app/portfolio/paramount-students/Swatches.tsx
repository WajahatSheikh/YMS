"use client";

import { useRef, useState } from "react";
import s from "./ps.module.scss";

// The palette as buttons. Pressing a swatch copies its hex and tints the whole
// design-system band with it (--tint on the nearest [data-system]), so the page
// shows what the colour does rather than only naming it.

export interface Swatch {
    name: string;
    hex: string;
    role: string;
    big?: boolean;
}

export default function Swatches({ palette }: { palette: readonly Swatch[] }) {
    const list = useRef<HTMLUListElement>(null);
    const [picked, setPicked] = useState(palette[0].hex);
    const [copied, setCopied] = useState("");

    const pick = (hex: string) => {
        setPicked(hex);
        list.current?.closest<HTMLElement>("[data-system]")?.style.setProperty("--tint", hex);
        navigator.clipboard
            ?.writeText(hex)
            .then(() => {
                setCopied(hex);
                window.setTimeout(() => setCopied((c) => (c === hex ? "" : c)), 1400);
            })
            .catch(() => {});
    };

    return (
        <ul ref={list} className={s.palette}>
            {palette.map((c) => (
                <li key={c.name} className={c.big ? s.paletteBig : undefined}>
                    <button
                        type="button"
                        className={s.swatchBtn}
                        aria-pressed={picked === c.hex}
                        onClick={() => pick(c.hex)}
                    >
                        <i style={{ background: c.hex }} aria-hidden="true" />
                        <b>{c.name}</b>
                        <code>{copied === c.hex ? "Copied" : c.hex}</code>
                        <small>{c.role}</small>
                        <span className={s.srOnly}>Tint the page and copy the hex.</span>
                    </button>
                </li>
            ))}
        </ul>
    );
}
