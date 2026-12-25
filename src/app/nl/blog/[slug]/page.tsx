import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import BlogMarkdown from "@/components/BlogMarkdown";
import ShareButtons from "@/components/ShareButtons";
import { dutchBlogPosts } from "@/lib/dutchBlogPosts";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = dutchBlogPosts[slug];
    if (!post) return {};

    return {
        title: post.metaTitle,
        description: post.metaDescription,
        alternates: {
            canonical: `https://mamadd.com/nl/blog/${slug}`,
            languages: {
                en: `https://mamadd.com/blog/${post.englishSlug}`,
                nl: `https://mamadd.com/nl/blog/${slug}`,
                "x-default": `https://mamadd.com/blog/${post.englishSlug}`,
            },
        },
        openGraph: {
            title: post.metaTitle,
            description: post.metaDescription,
            type: "article",
            locale: "nl_NL",
            images: ["/og.jpg"],
            publishedTime: post.publishedAt,
            modifiedTime: post.updatedAt,
        },
    };
}

export default async function DutchBlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = dutchBlogPosts[slug];
    if (!post) notFound();

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
            "@type": "Organization",
            name: "Mama DD's African Kitchen",
        },
        publisher: {
            "@type": "Organization",
            name: "Mama DD's African Kitchen",
        },
        description: post.excerpt,
        inLanguage: "nl",
        image: "https://mamadd.com/og.jpg",
    };

    const postUrl = `https://mamadd.com/nl/blog/${slug}`;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <article className="max-w-3xl mx-auto px-6 py-12">
                {/* Back link */}
                <Link
                    href="/nl/blog"
                    className="inline-flex items-center gap-2 text-sm mb-8 hover:gap-3 transition-all"
                    style={{ color: "var(--color-primary)" }}
                >
                    <ArrowLeft size={16} />
                    Terug naar Blog
                </Link>

                {/* Title & Meta */}
                <header className="mb-8">
                    <h1
                        className="text-3xl md:text-4xl font-bold mb-4"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        {post.title}
                    </h1>
                    <div
                        className="flex items-center gap-4 text-sm"
                        style={{ color: "var(--color-text-muted)" }}
                    >
                        <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {new Date(post.publishedAt).toLocaleDateString("nl-NL", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock size={14} />
                            3 min leestijd
                        </span>
                    </div>
                </header>

                {/* Divider */}
                <div
                    className="h-px w-16 mb-8"
                    style={{ background: "var(--color-primary)" }}
                />

                {/* Content */}
                <div className="prose-mama"><BlogMarkdown content={post.content} /></div>

                {/* Share Buttons */}
                <div className="mt-8 mb-8">
                    <ShareButtons
                        url={postUrl}
                        title={post.title}
                        description={post.excerpt}
                    />
                </div>

                {/* Footer CTA */}
                <div
                    className="clay-card-warm p-8 text-center mt-12"
                    style={{ background: "var(--color-surface-warm)" }}
                >
                    <h3
                        className="text-xl font-bold mb-2"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Zin in een heerlijke maaltijd? 🍲
                    </h3>
                    <p
                        className="text-sm mb-4"
                        style={{ color: "var(--color-text-muted)" }}
                    >
                        Kies een gerecht van het menu en bestel via WhatsApp
                    </p>
                    <Link
                        href="/nl/menu"
                        className="clay-button clay-button-primary inline-flex items-center gap-2 text-sm"
                    >
                        Bekijk het menu
                    </Link>
                </div>
            </article>
        </>
    );
}
