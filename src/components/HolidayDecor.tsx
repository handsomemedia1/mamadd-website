"use client";

import { useSyncExternalStore } from "react";
import { currentHoliday } from "@/lib/holidays";

const subscribe = () => () => {};
const bulbs = ["#FF4D4D", "#FFA63D", "#4FD17F", "#FFD84D"];

/** Lights under the top bar on every page, with snow (or confetti at New Year). Nothing here can be clicked. */
export default function HolidayDecor() {
    const holiday = useSyncExternalStore(subscribe, currentHoliday, () => null);
    if (!holiday) return null;

    const confetti = holiday === "new-year";
    return (
        <div aria-hidden="true">
            <div className="fixed inset-x-4 top-[138px] h-11 z-40 pointer-events-none overflow-hidden flex">
                {Array.from({ length: 16 }, (_, i) => (
                    <svg key={i} width="160" height="44" viewBox="0 0 160 44" className="flex-shrink-0">
                        <path d="M0 2Q80 34 160 2" fill="none" stroke="#1F6B45" strokeWidth="3" />
                        {bulbs.map((color, b) => (
                            <g key={color} transform={`translate(${20 + b * 40} ${b === 0 || b === 3 ? 10 : 17})`} className="holiday-bulb" style={{ color, animationDelay: `${((i * 4 + b) % 5) * 0.45}s` }}>
                                <rect x="-3" y="-3" width="6" height="6" fill="#1F6B45" />
                                <ellipse cy="9" rx="5.5" ry="8" fill={color} />
                            </g>
                        ))}
                    </svg>
                ))}
            </div>
            <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden holiday-fall">
                {Array.from({ length: 34 }, (_, i) => {
                    const size = 4 + ((i * 7) % 6);
                    return (
                        <span
                            key={i}
                            style={{
                                left: `${(i * 37) % 100}%`,
                                width: size,
                                height: size,
                                borderRadius: confetti ? 1 : "50%",
                                background: confetti ? bulbs[i % 4] : "#FFFFFF",
                                opacity: confetti ? 0.9 : 0.45 + (i % 4) * 0.13,
                                animationDuration: `${9 + (i % 7) * 1.6}s`,
                                animationDelay: `-${(i * 1.7) % 15}s`,
                            }}
                        />
                    );
                })}
            </div>
        </div>
    );
}
