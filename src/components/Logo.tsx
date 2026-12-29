import React from "react";
import SmartImage from "@/components/SmartImage";

interface LogoProps {
    className?: string;
    size?: "sm" | "md" | "lg";
    showText?: boolean;
}

export default function Logo({ className = "", size = "md", showText = false }: LogoProps) {
    const sizes = {
        sm: { width: 100, height: 100 },
        md: { width: 140, height: 140 },
        lg: { width: 200, height: 200 },
    };

    const { width } = sizes[size];

    return (
        <div className={`flex items-center ${className}`}>
            <SmartImage
                src="/new-logo.webp"
                alt="Mama DD's African Kitchen"
                priority
                sizes={`${width}px`}
                className={`object-contain ${size === "sm" ? "w-[100px]" : size === "md" ? "w-[140px]" : "w-[200px]"} h-auto`}
            />
        </div>
    );
}
