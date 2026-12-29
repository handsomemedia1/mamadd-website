"use client";

import { useState } from "react";
import SmartImage from "@/components/SmartImage";
import { BUSINESS } from "@/lib/business";
import { useTranslation } from "@/lib/i18n/useTranslation";

const address = encodeURIComponent(`${BUSINESS.name}, ${BUSINESS.street}, ${BUSINESS.postalCode} ${BUSINESS.city}`);

/**
 * Shows a real map straight away and swaps in the live Google map on request.
 * Google Maps sets its own cookies, so it may only load after the visitor chooses it.
 */
export default function MapEmbed({ area = false, minHeight = 320 }: { area?: boolean; minHeight?: number }) {
    const { t } = useTranslation();
    const [live, setLive] = useState(false);

    if (live) {
        return (
            <iframe
                src={`https://www.google.com/maps?q=${address}&z=${area ? 11 : 16}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight, display: "block" }}
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title={t(area ? "map.altArea" : "map.altAddress")}
            />
        );
    }
    return (
        <div className="relative w-full h-full overflow-hidden" style={{ minHeight }}>
            <SmartImage
                src={area ? "/map-delivery.webp" : "/map-address.webp"}
                alt={t(area ? "map.altArea" : "map.altAddress")}
                sizes="(max-width: 768px) 100vw, 560px"
                className="absolute inset-0 w-full h-full object-cover"
            />
            <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded"
                style={{ background: "rgba(255,255,255,0.85)", color: "#333" }}
            >
                © OpenStreetMap
            </a>
            <div className="absolute inset-x-0 bottom-0 p-4 flex flex-wrap items-center justify-center gap-2">
                <button type="button" onClick={() => setLive(true)} title={t("map.notice")} className="clay-button clay-button-primary text-sm px-5 py-2">
                    {t("map.show")}
                </button>
                <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-button text-sm px-5 py-2"
                    style={{ background: "white", color: "#3A1D14" }}
                >
                    {t("map.route")}
                </a>
            </div>
        </div>
    );
}
