import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { dutchBlogPosts } from "@/lib/dutchBlogPosts";

export const metadata: Metadata = pageMetadata(
    "/nl/blog",
    "Nigeriaans eten uitgelegd | Blog van Mama DD's Enschede",
    "Nieuw met Nigeriaans eten? Lees wat jollof, fufu en egusi zijn, hoe het smaakt en hoe je het in Enschede bestelt."
);

export default function DutchBlogPage() {
    const posts = Object.values(dutchBlogPosts);

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            {/* Header */}
            <div className="text-center mb-12 animate-fade-in-up">
                <div
                    className="clay-badge inline-flex items-center gap-2 mb-4 px-4 py-2"
                    style={{
                        background: "var(--color-accent-light)",
                        color: "var(--color-secondary)",
                    }}
                >
                    📖 Ons Blog
                </div>
                <h1
                    className="text-4xl md:text-5xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                >
                    Verhalen & Recepten
                </h1>
                <p
                    className="max-w-md mx-auto"
                    style={{ color: "var(--color-text-muted)" }}
                >
                    Vanuit onze keuken naar uw tafel — ontdek de smaken en tradities achter onze West-Afrikaanse gerechten in Enschede
                </p>
            </div>

            {/* Posts */}
            <div className="space-y-6">
                {posts.map((post, idx) => (
                    <Link
                        key={post.slug}
                        href={`/nl/blog/${post.slug}`}
                        className={`clay-card p-6 flex flex-col md:flex-row gap-5 group animate-fade-in-up stagger-${Math.min(
                            idx + 1,
                            6
                        )}`}
                    >
                        <div
                            className="w-full md:w-48 h-40 md:h-auto rounded-2xl flex-shrink-0 flex items-center justify-center text-5xl"
                            style={{
                                background:
                                    "linear-gradient(135deg, var(--color-accent-light), var(--color-cream))",
                                boxShadow:
                                    "inset 2px 2px 4px rgba(0,0,0,0.06), 3px 3px 6px rgba(0,0,0,0.06)",
                            }}
                        >
                            🍲
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <h2
                                className="text-xl font-bold mb-2 group-hover:text-[var(--color-primary)] transition-colors"
                                style={{ fontFamily: "var(--font-heading)" }}
                            >
                                {post.title}
                            </h2>
                            <p
                                className="text-sm leading-relaxed line-clamp-3 mb-3"
                                style={{ color: "var(--color-text-muted)" }}
                            >
                                {post.excerpt}
                            </p>
                            <div
                                className="flex items-center gap-4 text-xs"
                                style={{ color: "var(--color-text-muted)" }}
                            >
                                <span className="flex items-center gap-1">
                                    <Calendar size={12} />
                                    {new Date(post.publishedAt).toLocaleDateString("nl-NL", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock size={12} />
                                    3 min leestijd
                                </span>
                            </div>
                        </div>

                        {/* Arrow */}
                        <div className="hidden md:flex items-center">
                            <ArrowRight
                                size={20}
                                className="opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                                style={{ color: "var(--color-primary)" }}
                            />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
