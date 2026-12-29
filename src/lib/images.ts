import sizes from "./imageSizes.json";

const known = sizes as unknown as Record<string, [number, number]>;
const WIDTHS = [320, 640, 960];
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/.+)$/;

export interface ImageSource {
    src: string;
    srcSet?: string;
    width?: number;
    height?: number;
}

/**
 * Finds the light WebP versions of a picture, ready to send without waiting for the server to resize it.
 * The site's own pictures come from scripts/make-webp.mjs, uploads from Cloudinary. Anything else is used as it is.
 */
export function imageSource(src: string): ImageSource {
    const base = src.replace(/\.(png|jpe?g|webp)$/i, "");
    const size = known[base];
    if (size) {
        const [width, height] = size;
        const small = WIDTHS.filter((w) => w < width).map((w) => `${base}-${w}.webp ${w}w`);
        return { src: `${base}.webp`, srcSet: [...small, `${base}.webp ${width}w`].join(", "), width, height };
    }
    const cloud = src.match(CLOUDINARY);
    if (cloud) {
        const at = (w: number) => `${cloud[1]}f_auto,q_auto,c_limit,w_${w}/${cloud[2]}`;
        return { src: at(1200), srcSet: [...WIDTHS, 1200].map((w) => `${at(w)} ${w}w`).join(", ") };
    }
    return { src };
}

/** Picture for link previews (WhatsApp, Facebook) and Google Discover: a JPEG where there is one. */
export function shareImage(src: string): string {
    const cloud = src.match(CLOUDINARY);
    if (cloud) return `${cloud[1]}f_jpg,q_auto,c_limit,w_1200/${cloud[2]}`;
    if (/^\/blog\/.+\.jpg$/.test(src)) return src;
    return imageSource(src).src;
}
