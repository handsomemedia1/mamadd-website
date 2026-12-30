import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import BlogMarkdown from "@/components/BlogMarkdown";
import { ArticleOffer, ReadNext } from "@/components/ArticleEnding";
import SmartImage from "@/components/SmartImage";
import { shareImage } from "@/lib/images";
import ShareButtons from "@/components/ShareButtons";
import { dutchBlogCards, dutchBlogPosts } from "@/lib/dutchBlogPosts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return dutchBlogCards.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = dutchBlogPosts[slug];
    if (!post) return {};

    return {
        title: post.metaTitle,
        description: post.metaDescription,
        alternates: {
            canonical: `https://mamadd.com/nl/blog/${slug}`,
            languages: post.englishSlug ? {
                en: `https://mamadd.com/blog/${post.englishSlug}`,
                nl: `https://mamadd.com/nl/blog/${slug}`,
                "x-default": `https://mamadd.com/blog/${post.englishSlug}`,
            } : undefined,
        },
        openGraph: {
            title: post.metaTitle,
            description: post.metaDescription,
            type: "article",
            locale: "nl_NL",
            images: [shareImage(post.coverImage)],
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
        image: `https://mamadd.com${shareImage(post.coverImage)}`,
    };

    const postUrl = `https://mamadd.com/nl/blog/${slug}`;
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://mamadd.com/nl" },
            { "@type": "ListItem", position: 2, name: "Blog", item: "https://mamadd.com/nl/blog" },
            { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, breadcrumbSchema]) }}
            />
            <article className="max-w-3xl mx-auto px-6 pt-4 pb-12">
                {/* Back link */}
                <Link
                    href="/nl/blog"
                    className="inline-flex items-center gap-2 text-sm mb-8 hover:gap-3 transition-all"
                    style={{ color: "var(--color-primary-light)" }}
                >
                    <ArrowLeft size={16} />
                    Terug naar Blog
                </Link>

                <SmartImage src={post.coverImage} alt={post.title} sizes="(max-width: 768px) 95vw, 720px" className="w-full aspect-video object-cover rounded-2xl mb-8" priority />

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

                <ArticleOffer goal="order" language="nl" />
                <ReadNext posts={dutchBlogCards.filter((card) => card.slug !== slug)} language="nl" />
            </article>
        </>
    );
}
