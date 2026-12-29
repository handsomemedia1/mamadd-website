import Link from "next/link";
import { Calendar, Clock, RefreshCw, User } from "lucide-react";
import type { BlogPost } from "@/generated/prisma/client";
import { ArticleOffer, ReadNext } from "@/components/ArticleEnding";
import BlogMarkdown, { headingId } from "@/components/BlogMarkdown";
import ShareButtons from "@/components/ShareButtons";
import SmartImage from "@/components/SmartImage";
import { getRelatedCards, readMinutes } from "@/lib/blogPosts";
import {
    extractAllImageUrls,
    extractFaqItems,
    extractHowToSteps,
    findPublishingBlockers,
    getDefaultAuthorBio,
    getExtendedBlogMeta,
    stripMarkdownFormatting,
} from "@/lib/blogSeo";
import { shareImage } from "@/lib/images";

function extractFirstImageAlt(content: string): string | null {
    const match = content.match(/^!\[([^\]]*)\]\([^)]+\)/m);
    return match?.[1]?.trim() || null;
}

export default async function BlogArticle({ post }: { post: BlogPost }) {
    const { slug } = post;
    const related = await getRelatedCards(slug);
    const headings = [...post.content.matchAll(/^## (.+)$/gm)].map((m) => stripMarkdownFormatting(m[1])).filter((h) => !/^(Sources|More from)/.test(h));
    const extMeta = getExtendedBlogMeta(slug);
    const postUrl = `https://mamadd.com/blog/${slug}`;

    const heroMeta = extMeta?.images.find((img) =>
        img.placement.toLowerCase().includes("hero")
    );
    const heroAlt =
        heroMeta?.alt || post.coverImageAlt || extractFirstImageAlt(post.content) || post.title;
    const heroCaption = heroMeta?.caption;

    const allImageUrls = extractAllImageUrls(post.content, post.coverImage && shareImage(post.coverImage));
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
            url: "https://mamadd.com/about",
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
        articleSection: post.category || undefined,
        inLanguage: "en",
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

            <article className="max-w-3xl mx-auto px-6 pt-4 pb-12">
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

                {/* Hero Cover Image (eager load) */}
                {post.coverImage && (
                    <figure className="mb-8">
                        <div
                            className="w-full rounded-2xl overflow-hidden"
                            style={{
                                boxShadow:
                                    "0 8px 24px rgba(0,0,0,0.4)",
                            }}
                        >
                            <SmartImage
                                src={post.coverImage}
                                alt={heroAlt}
                                sizes="(max-width: 768px) 95vw, 720px"
                                className="w-full aspect-video object-cover"
                                priority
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
                            {extMeta?.readingTime || `${readMinutes(post.content)} min`} read
                        </span>
                    </div>
                </header>

                {/* Divider */}
                <div
                    className="h-px w-16 mb-8"
                    style={{ background: "var(--color-primary)" }}
                />

                {headings.length > 4 && (
                    <details className="clay-card px-5 py-4 mb-8">
                        <summary className="font-semibold cursor-pointer">In this article</summary>
                        <ul className="mt-3 space-y-2 text-sm">
                            {headings.map((heading) => (
                                <li key={heading}>
                                    <a href={`#${headingId(heading)}`} className="underline" style={{ color: "var(--color-text-light)" }}>{heading}</a>
                                </li>
                            ))}
                        </ul>
                    </details>
                )}

                {/* Content */}
                <div className="prose-mama">
                    <BlogMarkdown
                        content={post.content}
                        coverImage={post.coverImage}
                        imageMetas={extMeta?.images}
                    />
                </div>

                {post.category !== "Case Study" && <ArticleOffer goal={post.targetPage === "/contact" ? "catering" : "order"} />}

                {/* Author Box */}
                <aside
                    className="clay-card p-6 mt-10 flex items-start gap-4"
                    aria-label="About the author"
                >
                    <div
                        className="w-11 h-11 rounded-2xl flex-shrink-0 flex items-center justify-center"
                        style={{
                            background: "var(--color-accent-light)",
                            color: "#3A1D14",
                        }}
                    >
                        <User size={20} />
                    </div>
                    <div>
                        <p
                            className="font-bold text-sm mb-1"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            Written by <Link href="/about" className="underline">{authorName}</Link>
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

                <ReadNext posts={related} />
            </article>
        </>
    );
}
