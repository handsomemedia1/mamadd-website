"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";

/** Google Maps sets its own cookies, so it only loads after the visitor asks for it. */
export default function MapEmbed({ src }: { src: string }) {
    const { t } = useTranslation();
    const [show, setShow] = useState(false);

    if (show) {
        return (
            <iframe
                src={src}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "var(--radius-clay)", minHeight: "320px" }}
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Mama DD's Location"
            />
        );
    }
    return (
        <div className="h-full flex flex-col items-center justify-center text-center gap-4 p-8" style={{ minHeight: "320px" }}>
            <MapPin size={32} style={{ color: "var(--color-primary-light)" }} />
            <p className="text-sm max-w-xs" style={{ color: "var(--color-text-light)" }}>{t("map.notice")}</p>
            <button type="button" onClick={() => setShow(true)} className="clay-button clay-button-primary text-sm px-5 py-2">
                {t("map.show")}
            </button>
        </div>
    );
}
