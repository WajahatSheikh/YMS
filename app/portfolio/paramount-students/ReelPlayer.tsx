"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import s from "./ps.module.scss";

// Click-to-play film. Nothing is downloaded until the visitor presses play (the
// poster is the only request), then the full file streams with sound. Optional
// chapter pills seek the film. `id` ties the player to the hero's "Watch the
// showreel" link.

export default function ReelPlayer({
    id,
    src,
    poster,
    alt,
    width,
    height,
    length,
    label,
    chapters
}: {
    id?: string;
    src: string;
    poster: string;
    alt: string;
    width: number;
    height: number;
    length: string;
    label: string;
    chapters?: readonly { label: string; at: number }[];
}) {
    const video = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);
    const [active, setActive] = useState(0);

    const start = (at = 0) => {
        setPlaying(true);
        // The element mounts on the next frame; seek and play once it exists.
        requestAnimationFrame(() => {
            const v = video.current;
            if (!v) return;
            v.currentTime = at;
            v.play().catch(() => {});
        });
    };

    const seek = (at: number, n: number) => {
        setActive(n);
        if (!playing) return start(at);
        const v = video.current;
        if (v) {
            v.currentTime = at;
            v.play().catch(() => {});
        }
    };

    return (
        <div className={s.player} id={id}>
            <div className={s.playerFrame}>
                {playing ? (
                    <video
                        ref={video}
                        className={s.playerVideo}
                        src={src}
                        poster={poster}
                        controls
                        autoPlay
                        playsInline
                        preload="auto"
                        aria-label={alt}
                        onTimeUpdate={(e) => {
                            if (!chapters) return;
                            const t = e.currentTarget.currentTime;
                            let n = 0;
                            chapters.forEach((c, k) => t >= c.at && (n = k));
                            if (n !== active) setActive(n);
                        }}
                    />
                ) : (
                    <button type="button" className={s.playerPoster} onClick={() => start(0)} aria-label={`Play: ${label}, ${length}`}>
                        <Image src={poster} alt={alt} width={width} height={height} sizes="(max-width: 991px) 92vw, 1200px" />
                        <span className={s.playButton} aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                            </svg>
                        </span>
                        <span className={s.playLabel}>
                            {label} <b>{length}</b>
                        </span>
                    </button>
                )}
            </div>

            {chapters && (
                <ol className={s.chapters} aria-label="Chapters">
                    {chapters.map((c, n) => (
                        <li key={c.label}>
                            <button type="button" aria-current={n === active && playing ? "true" : undefined} onClick={() => seek(c.at, n)}>
                                <span>{String(n + 1).padStart(2, "0")}</span>
                                {c.label}
                            </button>
                        </li>
                    ))}
                </ol>
            )}
        </div>
    );
}
