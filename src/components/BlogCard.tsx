import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import type { BlogCardData } from "@/lib/blogPosts";

interface Props {
    post: BlogCardData;
    language?: "en" | "nl";
    /** The large card at the start of the list. */
    lead?: boolean;
    /** Loads the picture first: only for cards visible without scrolling. */
    priority?: boolean;
    heading?: "h2" | "h3";
}

/** A row with a small picture on phones, a card with the picture on top on wider screens. */
export default function BlogCard({ post, language = "en", lead = false, priority = false, heading: Heading = "h2" }: Props) {
    const date = new Date(post.date).toLocaleDateString(language === "nl" ? "nl-NL" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
    return (
        <Link
            href={post.href}
            className={`clay-card group overflow-hidden flex h-full ${lead ? "flex-col sm:col-span-2 lg:row-span-2" : "flex-row sm:flex-col"}`}
        >
            <div className={`overflow-hidden flex-shrink-0 bg-[#262626] ${lead ? "w-full aspect-video lg:aspect-auto lg:flex-1 lg:min-h-0" : "w-32 sm:w-full sm:aspect-video"}`}>
                {post.image && (
                    <SmartImage
                        src={post.image}
                        alt=""
                        sizes={lead ? "(max-width: 1024px) 95vw, 600px" : "(max-width: 640px) 128px, (max-width: 1024px) 45vw, 300px"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        priority={priority}
                    />
                )}
            </div>
            <div className={`min-w-0 ${lead ? "p-5 md:p-6" : "p-4 flex-1"}`}>
                <Heading
                    className={`font-bold leading-snug group-hover:text-[var(--color-primary-light)] transition-colors ${lead ? "text-xl md:text-2xl" : "text-base line-clamp-3"}`}
                    style={{ fontFamily: "var(--font-heading)" }}
                >
                    {post.title}
                </Heading>
                {post.excerpt && (
                    <p className={`text-sm leading-relaxed mt-2 line-clamp-2 ${lead ? "" : "hidden sm:[display:-webkit-box]"}`} style={{ color: "var(--color-text-muted)" }}>
                        {post.excerpt}
                    </p>
                )}
                <p className="text-xs mt-2" style={{ color: "var(--color-text-muted)" }}>
                    {date} · {post.minutes} min
                </p>
            </div>
        </Link>
    );
}
