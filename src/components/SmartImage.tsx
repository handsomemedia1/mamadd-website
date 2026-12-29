import { imageSource } from "@/lib/images";

interface Props {
    src: string;
    alt: string;
    /** Only used when the real size isn't known; keeps the space free while loading. */
    width?: number;
    height?: number;
    sizes: string;
    className?: string;
    /** For the picture at the top of a page: load it first instead of when it scrolls into view. */
    priority?: boolean;
}

/** Sends each screen the smallest WebP that still looks sharp. */
export default function SmartImage({ src, alt, width = 1200, height = 675, sizes, className, priority = false }: Props) {
    const image = imageSource(src);
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.srcSet ? sizes : undefined}
            alt={alt}
            width={image.width ?? width}
            height={image.height ?? height}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className={className}
        />
    );
}
