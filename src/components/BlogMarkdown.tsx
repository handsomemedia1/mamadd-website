import React from "react";
import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { stripMarkdownFormatting, type BlogImageMeta } from "@/lib/blogSeo";

/** Address of a heading inside the article, for the "In this article" list. */
export function headingId(text: string): string {
    return stripMarkdownFormatting(text).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}

interface BlogMarkdownProps {
    content: string;
    coverImage?: string | null;
    imageMetas?: BlogImageMeta[];
}

function isExternalHref(href: string): boolean {
    if (!/^https?:\/\//i.test(href)) return false;
    return !href.startsWith("https://mamadd.com") && !href.startsWith("https://www.mamadd.com");
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
    const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((match = tokenRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push(text.slice(lastIndex, match.index));
        }

        const token = match[0];
        const key = `${keyPrefix}-${tokenIdx++}`;

        if (token.startsWith("[")) {
            const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
            if (linkMatch) {
                const [, label, href] = linkMatch;
                if (isExternalHref(href)) {
                    parts.push(
                        <a
                            key={key}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline font-medium hover:opacity-80"
                            style={{ color: "var(--color-primary-light)" }}
                        >
                            {label}
                        </a>
                    );
                } else {
                    const localHref = href.replace(/^https?:\/\/(www\.)?mamadd\.com/i, "") || "/";
                    parts.push(
                        <Link
                            key={key}
                            href={localHref}
                            className="underline font-medium hover:opacity-80"
                            style={{ color: "var(--color-primary-light)" }}
                        >
                            {label}
                        </Link>
                    );
                }
            } else {
                parts.push(token);
            }
        } else if (token.startsWith("**")) {
            parts.push(
                <strong key={key} className="font-semibold" style={{ color: "var(--color-text)" }}>
                    {renderInline(token.slice(2, -2), `${key}-b`)}
                </strong>
            );
        } else if (token.startsWith("*")) {
            parts.push(
                <em key={key} className="italic">
                    {renderInline(token.slice(1, -1), `${key}-i`)}
                </em>
            );
        } else if (token.startsWith("`")) {
            parts.push(
                <code
                    key={key}
                    className="px-1.5 py-0.5 rounded text-sm"
                    style={{ background: "var(--color-cream)" }}
                >
                    {token.slice(1, -1)}
                </code>
            );
        }

        lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }

    return parts;
}

function findImageMeta(src: string, imageMetas?: BlogImageMeta[]): BlogImageMeta | undefined {
    if (!imageMetas?.length) return undefined;
    return imageMetas.find((img) => {
        if (img.url && src === img.url) return true;
        const base = img.file.replace(/\.[^.]+$/, "");
        return src.includes(base);
    });
}

function isTableBlock(block: string): boolean {
    const lines = block.split(/\r?\n/).map((l) => l.trim());
    return lines.length >= 2 && lines[0].startsWith("|") && /^\|[\s:|-]+\|?$/.test(lines[1]);
}

function splitTableRow(line: string): string[] {
    return line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim());
}

export default function BlogMarkdown({ content, coverImage, imageMetas }: BlogMarkdownProps) {
    // A heading always stands alone, also when the text starts on the very next line.
    const blocks = content.replace(/^(#{1,3} .+)\r?\n(?!\r?\n)/gm, "$1\n\n").split(/\r?\n\r?\n+/);
    let hasSkippedLeadingTitleH1 = false;
    let hasSkippedLeadingHeroImage = false;

    return (
        <>
            {blocks.map((rawBlock, i) => {
                const trimmed = rawBlock.trim();
                if (!trimmed) return null;

                // Remove only the first markdown "# " heading that repeats the page H1 title
                if (!hasSkippedLeadingTitleH1 && trimmed.startsWith("# ")) {
                    hasSkippedLeadingTitleH1 = true;
                    return null;
                }

                // Standalone image block: ![alt](url)
                const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
                if (imgMatch) {
                    const [, mdAlt, src] = imgMatch;
                    const meta = findImageMeta(src, imageMetas);
                    const isHeroMatch =
                        !hasSkippedLeadingHeroImage &&
                        ((coverImage && src === coverImage) ||
                            meta?.placement.toLowerCase().includes("hero") ||
                            i === 0);

                    if (isHeroMatch && coverImage) {
                        hasSkippedLeadingHeroImage = true;
                        return null;
                    }

                    const width = meta?.width ?? 1200;
                    const height = meta?.height ?? 900;
                    const alt = mdAlt || meta?.alt || "";
                    const caption = meta?.caption;

                    return (
                        <figure key={i} className="my-8">
                            <div
                                className="rounded-2xl overflow-hidden"
                                style={{
                                    boxShadow:
                                        "0 8px 24px rgba(0,0,0,0.4)",
                                }}
                            >
                                <SmartImage
                                    src={src}
                                    alt={alt}
                                    width={width}
                                    height={height}
                                    sizes="(max-width: 768px) 95vw, 720px"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                            {caption && (
                                <figcaption
                                    className="text-xs italic mt-2 text-center"
                                    style={{ color: "var(--color-text-muted)" }}
                                >
                                    {caption}
                                </figcaption>
                            )}
                        </figure>
                    );
                }

                // Headings (never emit a second H1)
                if (trimmed.startsWith("# ")) {
                    return (
                        <h2
                            key={i}
                            className="text-2xl font-bold mt-10 mb-4 scroll-mt-44"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            {renderInline(trimmed.slice(2), `h2-${i}`)}
                        </h2>
                    );
                }
                if (trimmed.startsWith("### ")) {
                    return (
                        <h3
                            key={i}
                            className="text-xl font-bold mt-8 mb-3"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            {renderInline(trimmed.slice(4), `h3-${i}`)}
                        </h3>
                    );
                }
                if (trimmed.startsWith("## ")) {
                    return (
                        <h2
                            key={i}
                            id={headingId(trimmed.slice(3))}
                            className="text-2xl font-bold mt-10 mb-4 scroll-mt-44"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            {renderInline(trimmed.slice(3), `h2-${i}`)}
                        </h2>
                    );
                }

                // Table
                if (isTableBlock(trimmed)) {
                    const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
                    const headers = splitTableRow(lines[0]);
                    const rows = lines.slice(2).map(splitTableRow);

                    return (
                        <div key={i} className="my-6 overflow-x-auto rounded-2xl clay-card p-1">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                                        {headers.map((header, hIdx) => (
                                            <th
                                                key={hIdx}
                                                className="py-3 px-4 font-semibold"
                                                style={{ color: "var(--color-text)" }}
                                            >
                                                {renderInline(header, `th-${i}-${hIdx}`)}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.map((row, rIdx) => (
                                        <tr
                                            key={rIdx}
                                            style={{
                                                borderBottom:
                                                    rIdx < rows.length - 1
                                                        ? "1px solid var(--color-border)"
                                                        : undefined,
                                            }}
                                        >
                                            {row.map((cell, cIdx) => (
                                                <td
                                                    key={cIdx}
                                                    className="py-3 px-4 align-top"
                                                    style={{ color: "var(--color-text-light)" }}
                                                >
                                                    {renderInline(cell, `td-${i}-${rIdx}-${cIdx}`)}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    );
                }

                // Unordered list
                const lines = trimmed.split(/\r?\n/);
                if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
                    return (
                        <ul
                            key={i}
                            className="list-disc pl-6 space-y-2 my-4"
                            style={{ color: "var(--color-text-light)" }}
                        >
                            {lines.map((line, j) => (
                                <li key={j} className="leading-relaxed">
                                    {renderInline(line.trim().replace(/^[-*]\s+/, ""), `ul-${i}-${j}`)}
                                </li>
                            ))}
                        </ul>
                    );
                }

                // Ordered list
                if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
                    return (
                        <ol
                            key={i}
                            className="list-decimal pl-6 space-y-2 my-4"
                            style={{ color: "var(--color-text-light)" }}
                        >
                            {lines.map((line, j) => (
                                <li key={j} className="leading-relaxed">
                                    {renderInline(line.trim().replace(/^\d+\.\s+/, ""), `ol-${i}-${j}`)}
                                </li>
                            ))}
                        </ol>
                    );
                }

                // Paragraph (preserving soft line breaks, e.g., bold FAQ question + answer)
                return (
                    <p
                        key={i}
                        className="leading-relaxed my-4"
                        style={{ color: "var(--color-text-light)" }}
                    >
                        {lines.map((line, lineIdx) => (
                            <React.Fragment key={lineIdx}>
                                {lineIdx > 0 && <br />}
                                {renderInline(line, `p-${i}-${lineIdx}`)}
                            </React.Fragment>
                        ))}
                    </p>
                );
            })}
        </>
    );
}
