import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock, RefreshCw, User } from "lucide-react";
import ShareButtons from "@/components/ShareButtons";
import BlogMarkdown from "@/components/BlogMarkdown";
import {
    extractAllImageUrls,
    extractFaqItems,
    extractHowToSteps,
    findPublishingBlockers,
    getDefaultAuthorBio,
    getExtendedBlogMeta,
    toAbsoluteUrl,
} from "@/lib/blogSeo";

type Props = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ preview?: string }>;
};

const dutchBlogMap: Record<string, string> = {
    "nigerian-food-in-enschede-where-to-start": "nigeriaans-eten-enschede",
    "nigerian-food-delivery-in-enschede-what-can-you-order": "afrikaans-eten-bestellen-enschede",
    "where-to-get-jollof-rice-in-enschede": "jollof-rijst-bestellen-enschede",
};

function canPreviewInEnv(hasSession: boolean, previewParam?: string): boolean {
    if (hasSession) return true;
    return process.env.VERCEL_ENV === "preview" && previewParam === "true";
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
    const { slug } = await params;
    const { preview } = await searchParams;
    const post = await prisma.blogPost.findUnique({ where: { slug } });
    const hasSession = Boolean(await getSession());

    if (!post) return {};
    if (!post.published && !canPreviewInEnv(hasSession, preview)) return {};

    const extMeta = getExtendedBlogMeta(slug);
    const isElitech = slug === "elitech-experience";
    const dutchSlug = dutchBlogMap[slug];
    const canonicalUrl = `https://mamadd.com/blog/${slug}`;

    const alternates: Metadata["alternates"] = {
        canonical: canonicalUrl,
    };

    if (dutchSlug) {
        alternates.languages = {
            en: canonicalUrl,
            nl: `https://mamadd.com/nl/blog/${dutchSlug}`,
            "x-default": canonicalUrl,
        };
    }

    const ogTitle = extMeta?.ogTitle || post.metaTitle || post.title;
    const ogDescription = extMeta?.ogDescription || post.metaDescription || post.excerpt || undefined;
    const ogImageRaw = extMeta?.ogImage || post.coverImage;
    const ogImages = ogImageRaw ? [toAbsoluteUrl(ogImageRaw)] : undefined;

    return {
        title: post.metaTitle || post.title,
        description: post.metaDescription || post.excerpt || undefined,
        robots: !post.published
            ? { index: false, follow: false }
            : isElitech
                ? { index: false, follow: true }
                : { index: true, follow: true },
        alternates,
        openGraph: {
            title: ogTitle,
            description: ogDescription,
            url: canonicalUrl,
            images: ogImages,
            type: "article",
            publishedTime: post.createdAt.toISOString(),
            modifiedTime: post.updatedAt.toISOString(),
        },
    };
}

function estimateReadTime(content: string): number {
    const words = content.split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 200));
}

function extractFirstImageAlt(content: string): string | null {
    const match = content.match(/^!\[([^\]]*)\]\([^)]+\)/m);
    return match?.[1]?.trim() || null;
}

export default async function BlogPostPage({ params, searchParams }: Props) {
    const { slug } = await params;
    const { preview } = await searchParams;
    const post = await prisma.blogPost.findUnique({ where: { slug } });
    const hasSession = Boolean(await getSession());

    if (!post || (!post.published && !canPreviewInEnv(hasSession, preview))) {
        notFound();
    }

    const extMeta = getExtendedBlogMeta(slug);
    const postUrl = `https://mamadd.com/blog/${slug}`;

    const heroMeta = extMeta?.images.find((img) =>
        img.placement.toLowerCase().includes("hero")
    );
    const heroAlt =
        heroMeta?.alt || post.coverImageAlt || extractFirstImageAlt(post.content) || post.title;
    const heroCaption = heroMeta?.caption;

    const allImageUrls = extractAllImageUrls(post.content, post.coverImage);
    const faqItems = extractFaqItems(post.content);
    const howToSteps = extMeta?.schemas.includes("HowTo")
        ? extractHowToSteps(post.content)
        : [];

    const authorName = extMeta?.author || "Mama DD";
    const authorBio = extMeta?.authorBio || getDefaultAuthorBio();
    const publishedDate = post.createdAt;
    const updatedDate = post.updatedAt;

    const blogPostingSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription || post.excerpt || undefined,
        image: allImageUrls.length > 0 ? allImageUrls : undefined,
        datePublished: publishedDate.toISOString(),
        dateModified: updatedDate.toISOString(),
        author: {
            "@type": "Person",
            name: authorName,
            description: authorBio,
        },
        publisher: {
            "@type": "Organization",
            name: "Mama DD's African Kitchen",
            url: "https://mamadd.com",
            logo: {
                "@type": "ImageObject",
                url: "https://mamadd.com/logo.png",
            },
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": postUrl,
        },
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://mamadd.com",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Blog",
                item: "https://mamadd.com/blog",
            },
            {
                "@type": "ListItem",
                position: 3,
                name: post.title,
                item: postUrl,
            },
        ],
    };

    const faqSchema =
        faqItems.length > 0
            ? {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqItems.map((item) => ({
                      "@type": "Question",
                      name: item.question,
                      acceptedAnswer: {
                          "@type": "Answer",
                          text: item.answer,
                      },
                  })),
              }
            : null;

    const howToSchema =
        howToSteps.length > 0
            ? {
                  "@context": "https://schema.org",
                  "@type": "HowTo",
                  name: post.title,
                  description: post.metaDescription || post.excerpt || undefined,
                  step: howToSteps.map((step, idx) => ({
                      "@type": "HowToStep",
                      position: idx + 1,
                      name: step.name,
                      text: step.text,
                  })),
              }
            : null;

    const blockers = !post.published
        ? findPublishingBlockers({
              slug: post.slug,
              title: post.title,
              excerpt: post.excerpt,
              content: post.content,
              metaTitle: post.metaTitle,
              metaDescription: post.metaDescription,
          })
        : null;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}
            {howToSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
                />
            )}

            <article className="max-w-3xl mx-auto px-6 py-12">
                {!post.published && (
                    <div
                        className="mb-6 p-4 rounded-2xl border text-sm"
                        style={{
                            background: "#fef3c7",
                            borderColor: "#f59e0b",
                            color: "#92400e",
                        }}
                    >
                        <p className="font-bold">UNPUBLISHED DRAFT PREVIEW (noindex)</p>
                        {blockers && !blockers.canPublish && (
                            <p className="text-xs mt-1">
                                Publishing blocked ({blockers.reasons.length} unresolved items):{" "}
                                {blockers.reasons[0]}
                            </p>
                        )}
                    </div>
                )}

                {/* Breadcrumb */}
                <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center gap-2 text-xs mb-4"
                    style={{ color: "var(--color-text-muted)" }}
                >
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/blog" className="hover:underline">
                        Blog
                    </Link>
                    <span>/</span>
                    <span className="truncate max-w-xs sm:max-w-md">{post.title}</span>
                </nav>

                {/* Back link */}
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm mb-8 hover:gap-3 transition-all"
                    style={{ color: "var(--color-primary)" }}
                >
                    <ArrowLeft size={16} />
                    Back to Blog
                </Link>

                {/* Hero Cover Image (eager load) */}
                {post.coverImage && (
                    <figure className="mb-8">
                        <div
                            className="w-full rounded-2xl overflow-hidden"
                            style={{
                                boxShadow:
                                    "8px 8px 16px rgba(45,27,14,0.08), -4px -4px 12px rgba(255,255,255,0.9)",
                            }}
                        >
                            <img
                                src={post.coverImage}
                                alt={heroAlt}
                                width={heroMeta?.width ?? 1600}
                                height={heroMeta?.height ?? 900}
                                className="w-full h-64 md:h-80 object-cover"
                            />
                        </div>
                        {heroCaption && (
                            <figcaption
                                className="text-xs italic mt-2 text-center"
                                style={{ color: "var(--color-text-muted)" }}
                            >
                                {heroCaption}
                            </figcaption>
                        )}
                    </figure>
                )}

                {/* Title & Meta */}
                <header className="mb-8">
                    <h1
                        className="text-3xl md:text-4xl font-bold mb-4"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        {post.title}
                    </h1>
                    <div
                        className="flex flex-wrap items-center gap-4 text-sm"
                        style={{ color: "var(--color-text-muted)" }}
                    >
                        <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {new Date(publishedDate).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </span>
                        <span className="flex items-center gap-1">
                            <RefreshCw size={14} />
                            Last updated:{" "}
                            {new Date(updatedDate).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {extMeta?.readingTime || `${estimateReadTime(post.content)} min`} read
                        </span>
                    </div>
                </header>

                {/* Divider */}
                <div
                    className="h-px w-16 mb-8"
                    style={{ background: "var(--color-primary)" }}
                />

                {/* Content */}
                <div className="prose-mama">
                    <BlogMarkdown
                        content={post.content}
                        coverImage={post.coverImage}
                        imageMetas={extMeta?.images}
                    />
                </div>

                {/* Author Box */}
                <aside
                    className="clay-card p-6 mt-10 flex items-start gap-4"
                    aria-label="About the author"
                >
                    <div
                        className="w-11 h-11 rounded-2xl flex-shrink-0 flex items-center justify-center"
                        style={{
                            background: "var(--color-accent-light)",
                            color: "var(--color-secondary)",
                        }}
                    >
                        <User size={20} />
                    </div>
                    <div>
                        <p
                            className="font-bold text-sm mb-1"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            Written by {authorName}
                        </p>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                            {authorBio}
                        </p>
                    </div>
                </aside>

                {/* Share Buttons */}
                <div className="mt-8 mb-8">
                    <ShareButtons
                        url={postUrl}
                        title={post.title}
                        description={post.excerpt || "Check out this post from Mama DD's African Kitchen!"}
                    />
                </div>

                {/* Related Articles Section */}
                <RelatedArticles currentPost={post} />

                {/* Footer CTA */}
                <div
                    className="clay-card-warm p-8 text-center mt-12"
                    style={{ background: "var(--color-surface-warm)" }}
                >
                    <h3
                        className="text-xl font-bold mb-2"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Hungry yet? 🍲
                    </h3>
                    <p
                        className="text-sm mb-4"
                        style={{ color: "var(--color-text-muted)" }}
                    >
                        Order your favourite African dishes via WhatsApp
                    </p>
                    <Link
                        href="/menu"
                        className="clay-button clay-button-primary inline-flex items-center gap-2 text-sm"
                    >
                        View Our Menu
                    </Link>
                </div>
            </article>
        </>
    );
}

async function RelatedArticles({ currentPost }: { currentPost: { id: string; slug: string; relatedArticles: string | null; cluster: string | null } }) {
    let explicitSlugs: string[] = [];
    if (currentPost.relatedArticles) {
        explicitSlugs = currentPost.relatedArticles.split(",").map((s) => s.trim()).filter(Boolean);
    }

    let related = await prisma.blogPost.findMany({
        where: {
            slug: { in: explicitSlugs, not: currentPost.slug },
            published: true,
        },
        take: 3,
    });

    if (related.length < 3 && currentPost.cluster) {
        const clusterRelated = await prisma.blogPost.findMany({
            where: {
                cluster: currentPost.cluster,
                slug: { notIn: [currentPost.slug, ...related.map((r) => r.slug)] },
                published: true,
            },
            take: 3 - related.length,
        });
        related = [...related, ...clusterRelated];
    }

    if (related.length < 3) {
        const fallback = await prisma.blogPost.findMany({
            where: {
                slug: { notIn: [currentPost.slug, ...related.map((r) => r.slug)] },
                published: true,
            },
            take: 3 - related.length,
            orderBy: { createdAt: "desc" },
        });
        related = [...related, ...fallback];
    }

    if (related.length === 0) return null;

    return (
        <div className="mt-16 mb-8 pt-8 border-t" style={{ borderColor: "var(--color-border)" }}>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Continue Exploring Nigerian Food
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {related.map((article) => (
                    <Link
                        href={`/blog/${article.slug}`}
                        key={article.id}
                        className="clay-card block overflow-hidden group hover:-translate-y-1 transition-all duration-300"
                    >
                        <div className="h-40 w-full overflow-hidden bg-zinc-900 relative">
                            {article.coverImage ? (
                                <img
                                    src={article.coverImage}
                                    alt={article.coverImageAlt || article.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-600">
                                    No Image
                                </div>
                            )}
                        </div>
                        <div className="p-5">
                            <h3 className="font-bold text-lg mb-2 line-clamp-2" style={{ fontFamily: "var(--font-heading)" }}>
                                {article.title}
                            </h3>
                            {article.excerpt && (
                                <p className="text-sm line-clamp-2" style={{ color: "var(--color-text-muted)" }}>
                                    {article.excerpt}
                                </p>
                            )}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
