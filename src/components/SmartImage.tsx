import Image from "next/image";

const OPTIMISED_HOSTS = ["res.cloudinary.com", "images.unsplash.com"];

interface Props {
    src: string;
    alt: string;
    width: number;
    height: number;
    sizes: string;
    className?: string;
}

/** Serves resized, compressed images; falls back to a plain <img> for hosts Next.js may not fetch from. */
export default function SmartImage({ src, alt, width, height, sizes, className }: Props) {
    let optimise = src.startsWith("/") && !src.startsWith("/uploads/");
    if (/^https?:\/\//.test(src)) {
        try {
            optimise = OPTIMISED_HOSTS.includes(new URL(src).hostname);
        } catch {
            optimise = false;
        }
    }
    if (!optimise) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={src} alt={alt} width={width} height={height} loading="lazy" className={className} />;
    }
    return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={className} />;
}
